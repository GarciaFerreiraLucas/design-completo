import { naLoja, type Banco } from '../compartilhado/banco.ts';
import { ErroParaPessoa, naoEncontrado } from '../compartilhado/erros.ts';
import { exigirDono, type Usuario } from '../compartilhado/usuario-atual.ts';
import * as contas from './contas.repositorio.ts';

/** Desfaz com um lançamento contrário. O recebimento original continua no histórico. */
export function estornarRecebimento(banco: Banco, usuario: Usuario, recebimentoId: number) {
  exigirDono(usuario);
  return naLoja(banco, usuario.lojaId, async (conexao) => {
    const original = await contas.buscarRecebimento(conexao, recebimentoId);
    if (!original) throw naoEncontrado('Recebimento');
    if (original.estornaRecebimentoId !== null) {
      throw new ErroParaPessoa(409, 'ja_e_estorno', 'Um estorno não pode ser estornado.');
    }

    const chaveDaAcao = `estorno-${original.id}`;
    const estorno = await contas.gravarRecebimento(conexao, {
      lojaId: usuario.lojaId,
      clienteId: original.clienteId,
      chaveDaAcao,
      valorEmCentavos: -original.valorEmCentavos,
      parcelasPedidas: original.parcelasPedidas,
      estornaRecebimentoId: original.id,
      feitoPor: usuario.usuario,
    });
    if (!estorno) return { id: (await contas.buscarRecebimentoPelaChave(conexao, chaveDaAcao))!.id };

    const partes = await contas.buscarPartes(conexao, original.id);
    await contas.gravarPartes(conexao, usuario.lojaId, estorno.id,
      partes.map((parte) => ({ ...parte, valorEmCentavos: -parte.valorEmCentavos })));
    return { id: estorno.id };
  });
}
