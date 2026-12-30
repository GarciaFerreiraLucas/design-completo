import { randomUUID } from 'node:crypto';
import { createServer, type IncomingMessage } from 'node:http';
import { rotasDeContas } from './contas/contas.rotas.ts';
import type { Banco } from './compartilhado/banco.ts';
import { ErroParaPessoa, naoEncontrado } from './compartilhado/erros.ts';
import { descobrirUsuarioAtual } from './compartilhado/usuario-atual.ts';

const MAIOR_CORPO_EM_BYTES = 100_000;
const rotas = [...rotasDeContas];

/** Entra um pedido, sai uma resposta. Nenhuma rota responde sem saber quem está pedindo. */
export function criarAplicacao(banco: Banco, registrar: (linha: object) => void) {
  return createServer(async (pedido, resposta) => {
    const numeroDoPedido = randomUUID();
    const inicio = performance.now();
    const endereco = new URL(pedido.url ?? '/', 'http://interno');
    let situacao = 200;
    let corpo: unknown;
    let usuario: string | undefined;

    try {
      const quemPediu = await descobrirUsuarioAtual(banco, pedido.headers.authorization);
      usuario = quemPediu.usuario;
      const rota = rotas.find((r) => r.metodo === pedido.method && r.caminho.test(endereco.pathname));
      if (!rota) throw naoEncontrado('Endereço');
      const resultado = await rota.responder({
        banco,
        usuario: quemPediu,
        partesDoCaminho: endereco.pathname.match(rota.caminho)!.slice(1),
        busca: endereco.searchParams,
        corpo: pedido.method === 'POST' ? await lerCorpo(pedido) : undefined,
      });
      situacao = resultado.situacao ?? 200;
      corpo = resultado.corpo;
    } catch (erro) {
      const esperado = erro instanceof ErroParaPessoa;
      situacao = esperado ? erro.situacao : 500;
      corpo = {
        codigo: esperado ? erro.codigo : 'falha_nossa',
        mensagem: esperado ? erro.message : 'Algo falhou aqui. Nada foi gravado. Tente de novo.',
        campo: esperado ? erro.campo : undefined,
        numeroDoPedido,
      };
      if (!esperado) registrar({ evento: 'falha', numeroDoPedido, erro: String((erro as Error).stack ?? erro) });
    }

    resposta.writeHead(situacao, {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
      ...(situacao === 413 && { connection: 'close' }),
    });
    resposta.end(JSON.stringify(corpo));
    registrar({
      evento: 'pedido', numeroDoPedido, metodo: pedido.method, caminho: endereco.pathname, situacao, usuario,
      duracaoEmMs: Math.round(performance.now() - inicio),
    });
  });
}

async function lerCorpo(pedido: IncomingMessage): Promise<unknown> {
  const pedacos: Buffer[] = [];
  let tamanho = 0;
  // Recusar no meio não pode derrubar a conexão: a resposta ainda precisa chegar.
  for await (const pedaco of pedido.iterator({ destroyOnReturn: false })) {
    tamanho += pedaco.length;
    if (tamanho > MAIOR_CORPO_EM_BYTES) throw new ErroParaPessoa(413, 'muito_grande', 'O envio é grande demais.');
    pedacos.push(pedaco);
  }
  if (tamanho === 0) return undefined;
  try {
    return JSON.parse(Buffer.concat(pedacos).toString('utf8'));
  } catch {
    throw new ErroParaPessoa(400, 'formato_invalido', 'O envio não está em um formato válido.');
  }
}
