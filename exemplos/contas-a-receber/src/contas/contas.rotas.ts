import { naLoja } from '../compartilhado/banco.ts';
import { conferirValorEmCentavos } from '../compartilhado/dinheiro.ts';
import { dadoInvalido, naoEncontrado } from '../compartilhado/erros.ts';
import type { Rota } from '../compartilhado/rota.ts';
import { buscarCliente, listarParcelas } from './contas.repositorio.ts';
import { estornarRecebimento } from './estornar-recebimento.ts';
import { receberPagamento, type PedidoDeRecebimento } from './receber-pagamento.ts';

const PARCELAS_POR_PAGINA = 50;
const MAXIMO_DE_PARCELAS_POR_RECEBIMENTO = 100;
const CAMPOS_ACEITOS = ['chaveDaAcao', 'clienteId', 'parcelasIds', 'valorEmCentavos'];

export const rotasDeContas: Rota[] = [
  {
    metodo: 'GET',
    caminho: /^\/clientes\/(\d{1,15})\/parcelas$/,
    responder: ({ banco, usuario, partesDoCaminho, busca }) =>
      naLoja(banco, usuario.lojaId, async (conexao) => {
        const clienteId = Number(partesDoCaminho[0]);
        if (!(await buscarCliente(conexao, clienteId))) throw naoEncontrado('Cliente');
        const encontradas = await listarParcelas(conexao, {
          clienteId,
          depoisDe: lerMarcador(busca.get('depoisDe')),
          limite: PARCELAS_POR_PAGINA + 1,
        });
        const parcelas = encontradas.slice(0, PARCELAS_POR_PAGINA);
        const ultima = parcelas.at(-1);
        const temMais = encontradas.length > PARCELAS_POR_PAGINA;
        return { corpo: { parcelas, proxima: temMais && ultima ? `${ultima.venceEm}_${ultima.id}` : null } };
      }),
  },
  {
    metodo: 'POST',
    caminho: /^\/recebimentos$/,
    responder: async ({ banco, usuario, corpo }) => ({
      situacao: 201,
      corpo: await receberPagamento(banco, usuario, conferirPedido(corpo)),
    }),
  },
  {
    metodo: 'POST',
    caminho: /^\/recebimentos\/(\d{1,15})\/estorno$/,
    responder: async ({ banco, usuario, partesDoCaminho }) => ({
      situacao: 201,
      corpo: await estornarRecebimento(banco, usuario, Number(partesDoCaminho[0])),
    }),
  },
];

function lerMarcador(marcador: string | null) {
  if (marcador === null) return null;
  const partes = marcador.match(/^(\d{4}-\d{2}-\d{2})_(\d{1,15})$/);
  if (!partes || Number.isNaN(Date.parse(partes[1]!))) throw dadoInvalido('depoisDe', 'Página inválida.');
  return { venceEm: partes[1]!, id: Number(partes[2]) };
}

function conferirPedido(corpo: unknown): PedidoDeRecebimento {
  if (typeof corpo !== 'object' || corpo === null || Array.isArray(corpo)) {
    throw dadoInvalido('corpo', 'Envie os dados do recebimento.');
  }
  const pedido = corpo as Record<string, unknown>;
  const campoEstranho = Object.keys(pedido).find((campo) => !CAMPOS_ACEITOS.includes(campo));
  if (campoEstranho) throw dadoInvalido(campoEstranho, 'Este campo não é aceito.');

  const { chaveDaAcao, clienteId, parcelasIds } = pedido;
  if (typeof chaveDaAcao !== 'string' || !/^[0-9a-f-]{36}$/.test(chaveDaAcao)) {
    throw dadoInvalido('chaveDaAcao', 'Falta a chave desta ação.');
  }
  if (!ehIdentificador(clienteId)) throw dadoInvalido('clienteId', 'Escolha o cliente.');
  if (
    !Array.isArray(parcelasIds) || parcelasIds.length === 0 ||
    parcelasIds.length > MAXIMO_DE_PARCELAS_POR_RECEBIMENTO || !parcelasIds.every(ehIdentificador)
  ) {
    throw dadoInvalido('parcelasIds', 'Escolha pelo menos uma parcela.');
  }
  return {
    chaveDaAcao,
    clienteId,
    parcelasIds: [...new Set(parcelasIds)].sort((a, b) => a - b),
    valorEmCentavos: conferirValorEmCentavos(pedido.valorEmCentavos, 'valorEmCentavos'),
  };
}

const ehIdentificador = (valor: unknown): valor is number => Number.isSafeInteger(valor) && (valor as number) > 0;
