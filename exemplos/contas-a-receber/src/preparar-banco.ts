import { readFile } from 'node:fs/promises';
import pg from 'pg';

/** Cria o usuário do sistema e as tabelas em um banco vazio. */
export async function prepararBanco(enderecoDoAdministrador: string, enderecoDoSistema: string): Promise<void> {
  const { username, password } = new URL(enderecoDoSistema);
  if (username !== 'sistema') throw new Error('O usuário de BANCO_DO_SISTEMA precisa se chamar "sistema".');
  const conexao = new pg.Client({ connectionString: enderecoDoAdministrador });
  await conexao.connect();
  try {
    const { rowCount } = await conexao.query("select 1 from pg_roles where rolname = 'sistema'");
    if (!rowCount) {
      await conexao.query(`create role sistema login password ${conexao.escapeLiteral(decodeURIComponent(password))}`);
    }
    await conexao.query(await readFile(new URL('../banco/001-inicial.sql', import.meta.url), 'utf8'));
  } finally {
    await conexao.end();
  }
}

if (import.meta.main) {
  const { BANCO_DO_ADMINISTRADOR, BANCO_DO_SISTEMA } = process.env;
  if (!BANCO_DO_ADMINISTRADOR || !BANCO_DO_SISTEMA) throw new Error('Defina os endereços do banco. Veja .env.example.');
  await prepararBanco(BANCO_DO_ADMINISTRADOR, BANCO_DO_SISTEMA);
}
