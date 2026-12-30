import type { Conexao } from '../compartilhado/banco.ts';
import type { ParcelaEmAberto, ParteDaParcela } from './dividir-valor-entre-parcelas.ts';

export type Recebimento = {
  id: number;
  clienteId: number;
  valorEmCentavos: number;
  parcelasPedidas: number[];
  estornaRecebimentoId: number | null;
};

type NovoRecebimento = Omit<Recebimento, 'id'> & { lojaId: number; chaveDaAcao: string; feitoPor: string };

const COLUNAS_DO_RECEBIMENTO = `id, cliente_id as "clienteId", valor_em_centavos as "valorEmCentavos",
  parcelas_pedidas as "parcelasPedidas", estorna_recebimento_id as "estornaRecebimentoId"`;

const SALDO = `(p.valor_em_centavos - coalesce((
  select sum(r.valor_em_centavos) from recebimento_por_parcela r
  where r.loja_id = p.loja_id and r.parcela_id = p.id), 0))::bigint`;

export async function buscarCliente(conexao: Conexao, clienteId: number) {
  const { rows } = await conexao.query('select id, nome from clientes where id = $1', [clienteId]);
  return rows[0] as { id: number; nome: string } | undefined;
}

export async function listarParcelas(
  conexao: Conexao,
  filtro: { clienteId: number; depoisDe: { venceEm: string; id: number } | null; limite: number },
) {
  const { rows } = await conexao.query(
    `select p.id, p.descricao, p.vence_em as "venceEm", p.valor_em_centavos as "valorEmCentavos",
            ${SALDO} as "saldoEmCentavos"
     from parcelas p
     where p.cliente_id = $1 and ($2::date is null or (p.vence_em, p.id) > ($2::date, $3::bigint))
     order by p.vence_em, p.id limit $4`,
    [filtro.clienteId, filtro.depoisDe?.venceEm ?? null, filtro.depoisDe?.id ?? null, filtro.limite],
  );
  return rows as { id: number; descricao: string; venceEm: string; valorEmCentavos: number; saldoEmCentavos: number }[];
}

/**
 * Trava as parcelas para ninguém receber a mesma ao mesmo tempo, e só depois lê o saldo.
 * Sempre na mesma ordem, para duas travas não esperarem uma pela outra.
 */
export async function travarParcelas(conexao: Conexao, clienteId: number, parcelasIds: number[]) {
  await conexao.query('select id from parcelas where cliente_id = $1 and id = any($2) order by id for update', [
    clienteId,
    parcelasIds,
  ]);
  const { rows } = await conexao.query(
    `select p.id, ${SALDO} as "saldoEmCentavos" from parcelas p
     where p.cliente_id = $1 and p.id = any($2) order by p.vence_em, p.id`,
    [clienteId, parcelasIds],
  );
  return rows as ParcelaEmAberto[];
}

/** Devolve `undefined` quando a chave já foi usada. */
export async function gravarRecebimento(conexao: Conexao, novo: NovoRecebimento) {
  const { rows } = await conexao.query(
    `insert into recebimentos (loja_id, cliente_id, chave_da_acao, valor_em_centavos, parcelas_pedidas,
                               estorna_recebimento_id, feito_por)
     values ($1, $2, $3, $4, $5, $6, $7)
     on conflict (loja_id, chave_da_acao) do nothing returning ${COLUNAS_DO_RECEBIMENTO}`,
    [novo.lojaId, novo.clienteId, novo.chaveDaAcao, novo.valorEmCentavos, novo.parcelasPedidas,
      novo.estornaRecebimentoId, novo.feitoPor],
  );
  return rows[0] as Recebimento | undefined;
}

export async function gravarPartes(conexao: Conexao, lojaId: number, recebimentoId: number, partes: ParteDaParcela[]) {
  await conexao.query(
    `insert into recebimento_por_parcela (loja_id, recebimento_id, parcela_id, valor_em_centavos)
     select $1, $2, parcela_id, valor from unnest($3::bigint[], $4::bigint[]) as parte (parcela_id, valor)`,
    [lojaId, recebimentoId, partes.map((p) => p.parcelaId), partes.map((p) => p.valorEmCentavos)],
  );
}

export async function buscarRecebimentoPelaChave(conexao: Conexao, chaveDaAcao: string) {
  const { rows } = await conexao.query(
    `select ${COLUNAS_DO_RECEBIMENTO} from recebimentos where chave_da_acao = $1`, [chaveDaAcao]);
  return rows[0] as Recebimento | undefined;
}

export async function buscarRecebimento(conexao: Conexao, recebimentoId: number) {
  const { rows } = await conexao.query(
    `select ${COLUNAS_DO_RECEBIMENTO} from recebimentos where id = $1`, [recebimentoId]);
  return rows[0] as Recebimento | undefined;
}

export async function buscarPartes(conexao: Conexao, recebimentoId: number) {
  const { rows } = await conexao.query(
    `select parcela_id as "parcelaId", valor_em_centavos as "valorEmCentavos"
     from recebimento_por_parcela where recebimento_id = $1 order by parcela_id`, [recebimentoId]);
  return rows as ParteDaParcela[];
}
