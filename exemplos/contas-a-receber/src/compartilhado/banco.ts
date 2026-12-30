import pg from 'pg';

// O Postgres entrega bigint como texto. Aqui todo valor cabe com folga em um número inteiro exato.
pg.types.setTypeParser(pg.types.builtins.INT8, Number);
pg.types.setTypeParser(pg.types.builtins.DATE, (texto) => texto);

export type Conexao = pg.PoolClient;
export type Banco = pg.Pool;

export const abrirBanco = (endereco: string): Banco => {
  const banco = new pg.Pool({
    connectionString: endereco,
    max: 10,
    connectionTimeoutMillis: 3_000,
    statement_timeout: 5_000,
  });
  // Conexão parada que cai não pode derrubar o sistema; o próximo pedido abre outra.
  banco.on('error', (erro) => console.error(JSON.stringify({ evento: 'conexao_perdida', motivo: erro.message })));
  return banco;
};

/** Tudo ou nada, enxergando só os dados de uma loja. */
export async function naLoja<T>(banco: Banco, lojaId: number, acao: (conexao: Conexao) => Promise<T>): Promise<T> {
  const conexao = await banco.connect();
  let conexaoQuebrada = false;
  try {
    await conexao.query('begin');
    await conexao.query("select set_config('app.loja_id', $1, true)", [String(lojaId)]);
    const resultado = await acao(conexao);
    await conexao.query('commit');
    return resultado;
  } catch (erro) {
    await conexao.query('rollback').catch(() => { conexaoQuebrada = true; });
    throw erro;
  } finally {
    conexao.release(conexaoQuebrada);
  }
}
