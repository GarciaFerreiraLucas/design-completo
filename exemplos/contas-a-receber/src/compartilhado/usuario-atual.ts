import { createHash } from 'node:crypto';
import type { Banco } from './banco.ts';
import { ErroParaPessoa } from './erros.ts';

export type Usuario = { usuario: string; lojaId: number; perfil: 'dono' | 'funcionario' };

export const calcularHashDoCodigo = (codigo: string) => createHash('sha256').update(codigo).digest('hex');

/** A loja e o perfil vêm da sessão guardada, nunca do que o navegador manda. */
export async function descobrirUsuarioAtual(banco: Banco, cabecalho: string | undefined): Promise<Usuario> {
  const codigo = cabecalho?.match(/^Bearer (.+)$/)?.[1];
  if (codigo) {
    const { rows } = await banco.query(
      'select usuario, loja_id as "lojaId", perfil from sessoes where hash_do_codigo = $1 and vence_em > now()',
      [calcularHashDoCodigo(codigo)],
    );
    if (rows[0]) return rows[0];
  }
  throw new ErroParaPessoa(401, 'precisa_entrar', 'Entre de novo para continuar.');
}

export function exigirDono(usuario: Usuario): void {
  if (usuario.perfil !== 'dono') throw new ErroParaPessoa(403, 'so_o_dono', 'Só o dono pode fazer isso.');
}
