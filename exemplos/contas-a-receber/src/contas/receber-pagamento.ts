import { naLoja, type Banco } from '../compartilhado/banco.ts';
import { ErroParaPessoa, naoEncontrado } from '../compartilhado/erros.ts';
import type { Usuario } from '../compartilhado/usuario-atual.ts';
import { dividirValorEntreParcelas } from './dividir-valor-entre-parcelas.ts';
import * as contas from './contas.repositorio.ts';

export type PedidoDeRecebimento = {
  chaveDaAcao: string;
  clienteId: number;
  parcelasIds: number[];
  valorEmCentavos: number;
};

/** Recebe tudo ou uma parte das parcelas escolhidas. O mesmo pedido, repetido, não recebe duas vezes. */
export function receberPagamento(banco: Banco, usuario: Usuario, pedido: PedidoDeRecebimento) {
  return naLoja(banco, usuario.lojaId, async (conexao) => {
    if (!(await contas.buscarCliente(conexao, pedido.clienteId))) throw naoEncontrado('Cliente');

    const recebimento = await contas.gravarRecebimento(conexao, {
      lojaId: usuario.lojaId,
      clienteId: pedido.clienteId,
      chaveDaAcao: pedido.chaveDaAcao,
      valorEmCentavos: pedido.valorEmCentavos,
      parcelasPedidas: pedido.parcelasIds,
      estornaRecebimentoId: null,
      feitoPor: usuario.usuario,
    });
    if (!recebimento) return repetirResultado(conexao, pedido);

    const parcelas = await contas.travarParcelas(conexao, pedido.clienteId, pedido.parcelasIds);
    if (parcelas.length !== pedido.parcelasIds.length) throw naoEncontrado('Parcela');

    const { partes, sobraEmCentavos } = dividirValorEntreParcelas(pedido.valorEmCentavos, parcelas);
    if (sobraEmCentavos > 0) {
      throw new ErroParaPessoa(409, 'maior_que_o_saldo', 'O valor é maior que o que falta pagar.', 'valorEmCentavos');
    }
    await contas.gravarPartes(conexao, usuario.lojaId, recebimento.id, partes);
    return { id: recebimento.id, valorEmCentavos: recebimento.valorEmCentavos, partes };
  });
}

async function repetirResultado(conexao: Parameters<typeof contas.buscarPartes>[0], pedido: PedidoDeRecebimento) {
  const anterior = await contas.buscarRecebimentoPelaChave(conexao, pedido.chaveDaAcao);
  const ehOMesmoPedido =
    anterior !== undefined &&
    anterior.clienteId === pedido.clienteId &&
    anterior.valorEmCentavos === pedido.valorEmCentavos &&
    anterior.parcelasPedidas.join() === pedido.parcelasIds.join();
  if (!ehOMesmoPedido) {
    throw new ErroParaPessoa(409, 'chave_ja_usada', 'Este pedido já foi usado para outro recebimento.');
  }
  const partes = await contas.buscarPartes(conexao, anterior.id);
  return { id: anterior.id, valorEmCentavos: anterior.valorEmCentavos, partes };
}
