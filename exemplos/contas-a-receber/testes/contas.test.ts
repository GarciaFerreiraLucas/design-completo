import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import type { AddressInfo } from 'node:net';
import { after, before, beforeEach, test } from 'node:test';
import pg from 'pg';
import { criarAplicacao } from '../src/aplicacao.ts';
import { abrirBanco } from '../src/compartilhado/banco.ts';
import { calcularHashDoCodigo } from '../src/compartilhado/usuario-atual.ts';
import { prepararBanco } from '../src/preparar-banco.ts';

// Usa um banco próprio, criado e apagado aqui. Nunca toca no banco do endereço informado.
const { BANCO_DO_ADMINISTRADOR, BANCO_DO_SISTEMA } = process.env;
if (!BANCO_DO_ADMINISTRADOR || !BANCO_DO_SISTEMA) throw new Error('Defina os endereços do banco. Veja .env.example.');
const nomeDoBancoDeTeste = `teste_${randomUUID().replaceAll('-', '')}`;
const noBancoDeTeste = (endereco: string) => Object.assign(new URL(endereco), { pathname: nomeDoBancoDeTeste }).href;

const geral = new pg.Client({ connectionString: BANCO_DO_ADMINISTRADOR });
let administrador: pg.Client;
let banco: ReturnType<typeof abrirBanco>;
let aplicacao: ReturnType<typeof criarAplicacao>;
let endereco: string;
const registros: Record<string, unknown>[] = [];
let ids: { clienteA: number; clienteB: number; atrasada: number; futura: number; daLojaB: number };

before(async () => {
  await geral.connect();
  await geral.query(`create database ${nomeDoBancoDeTeste}`);
  await prepararBanco(noBancoDeTeste(BANCO_DO_ADMINISTRADOR), noBancoDeTeste(BANCO_DO_SISTEMA));
  administrador = new pg.Client({ connectionString: noBancoDeTeste(BANCO_DO_ADMINISTRADOR) });
  await administrador.connect();
  banco = abrirBanco(noBancoDeTeste(BANCO_DO_SISTEMA));
  aplicacao = criarAplicacao(banco, (linha) => registros.push(linha as Record<string, unknown>));
  await new Promise<void>((pronto) => aplicacao.listen(0, '127.0.0.1', pronto));
  endereco = `http://127.0.0.1:${(aplicacao.address() as AddressInfo).port}`;
});

after(async () => {
  aplicacao?.closeAllConnections();
  aplicacao?.close();
  await banco?.end();
  await administrador?.end();
  await geral.query(`drop database if exists ${nomeDoBancoDeTeste} with (force)`);
  await geral.end();
});

beforeEach(async () => {
  registros.length = 0;
  await administrador.query('truncate lojas restart identity cascade');
  const inserir = async (sql: string, valores: unknown[]) => Number((await administrador.query(sql, valores)).rows[0].id);
  const lojaA = await inserir("insert into lojas (nome) values ('A') returning id", []);
  const lojaB = await inserir("insert into lojas (nome) values ('B') returning id", []);
  const sessao = (codigo: string, loja: number, perfil: string, prazo: string) => administrador.query(
    'insert into sessoes values ($1, $2, $3, $4, now() + $5::interval)', [calcularHashDoCodigo(codigo), loja, codigo, perfil, prazo]);
  await sessao('dono-a', lojaA, 'dono', '1 hour');
  await sessao('func-a', lojaA, 'funcionario', '1 hour');
  await sessao('dono-b', lojaB, 'dono', '1 hour');
  await sessao('vencido', lojaA, 'dono', '-1 hour');
  const cliente = (loja: number) => inserir("insert into clientes (loja_id, nome) values ($1, 'Cliente') returning id", [loja]);
  const parcela = (loja: number, dono: number, vence: string, valor: number) => inserir(
    "insert into parcelas (loja_id, cliente_id, descricao, vence_em, valor_em_centavos) values ($1, $2, 'Parcela', $3, $4) returning id",
    [loja, dono, vence, valor]);
  const clienteA = await cliente(lojaA);
  const clienteB = await cliente(lojaB);
  ids = {
    clienteA, clienteB,
    atrasada: await parcela(lojaA, clienteA, '2026-01-10', 10_000),
    futura: await parcela(lojaA, clienteA, '2027-01-10', 5_000),
    daLojaB: await parcela(lojaB, clienteB, '2026-01-10', 7_000),
  };
});

async function chamar(metodo: string, caminho: string, quem?: string, corpo?: unknown) {
  const resposta = await fetch(endereco + caminho, {
    method: metodo,
    headers: quem ? { authorization: `Bearer ${quem}` } : {},
    body: corpo === undefined ? undefined : typeof corpo === 'string' ? corpo : JSON.stringify(corpo),
  });
  return { situacao: resposta.status, corpo: (await resposta.json()) as any };
}
const pedidoValido = (mudancas: object = {}) => ({
  chaveDaAcao: randomUUID(), clienteId: ids.clienteA, parcelasIds: [ids.atrasada], valorEmCentavos: 10_000, ...mudancas,
});
const receber = (mudancas?: object, quem = 'func-a') => chamar('POST', '/recebimentos', quem, pedidoValido(mudancas));
const saldos = async () => (await chamar('GET', `/clientes/${ids.clienteA}/parcelas`, 'dono-a')).corpo.parcelas
  .map((p: { saldoEmCentavos: number }) => p.saldoEmCentavos);
const quantosRecebimentos = async () => Number((await administrador.query('select count(*) from recebimentos')).rows[0].count);

test('sem sessão ou com sessão vencida, não entra', async () => {
  for (const quem of [undefined, 'inventado', 'vencido']) {
    assert.equal((await chamar('GET', `/clientes/${ids.clienteA}/parcelas`, quem)).situacao, 401);
  }
});

test('recebe só o atrasado', async () => {
  assert.equal((await receber()).situacao, 201);
  assert.deepEqual(await saldos(), [0, 5_000]);
});

test('recebe uma parte, atravessando duas parcelas', async () => {
  const { corpo } = await receber({ parcelasIds: [ids.futura, ids.atrasada], valorEmCentavos: 12_000 });
  assert.deepEqual(corpo.partes.map((p: { valorEmCentavos: number }) => p.valorEmCentavos), [10_000, 2_000]);
  assert.deepEqual(await saldos(), [0, 3_000]);
});

test('uma loja não lê, não recebe e não estorna o que é da outra', async () => {
  const { corpo } = await receber();
  assert.equal((await chamar('GET', `/clientes/${ids.clienteA}/parcelas`, 'dono-b')).situacao, 404);
  assert.equal((await receber({}, 'dono-b')).situacao, 404);
  assert.equal((await receber({ parcelasIds: [ids.daLojaB], valorEmCentavos: 7_000 })).situacao, 404);
  assert.equal((await chamar('POST', `/recebimentos/${corpo.id}/estorno`, 'dono-b')).situacao, 404);
  assert.equal(await quantosRecebimentos(), 1);
});

test('vinte cliques no mesmo botão recebem uma vez', async () => {
  const pedido = pedidoValido();
  const respostas = await Promise.all(Array.from({ length: 20 }, () => chamar('POST', '/recebimentos', 'func-a', pedido)));
  assert.deepEqual([...new Set(respostas.map((r) => r.situacao))], [201]);
  assert.equal(new Set(respostas.map((r) => JSON.stringify(r.corpo))).size, 1);
  assert.equal(await quantosRecebimentos(), 1);
});

test('a mesma chave com outro valor é recusada', async () => {
  const pedido = pedidoValido({ valorEmCentavos: 100 });
  await chamar('POST', '/recebimentos', 'func-a', pedido);
  const { situacao, corpo } = await chamar('POST', '/recebimentos', 'func-a', { ...pedido, valorEmCentavos: 200 });
  assert.deepEqual([situacao, corpo.codigo], [409, 'chave_ja_usada']);
});

test('dez pessoas recebendo a mesma parcela: só uma consegue', async () => {
  const respostas = await Promise.all(Array.from({ length: 10 }, () => receber()));
  assert.equal(respostas.filter((r) => r.situacao === 201).length, 1);
  assert.equal(respostas.filter((r) => r.corpo.codigo === 'maior_que_o_saldo').length, 9);
  assert.deepEqual(await saldos(), [0, 5_000]);
});

test('valor errado é recusado e nada é gravado', async () => {
  for (const valorEmCentavos of [0, -1, 10.5, '10000', null, 1e15, undefined]) {
    assert.equal((await receber({ valorEmCentavos })).situacao, 422, String(valorEmCentavos));
  }
  assert.equal((await receber({ valorEmCentavos: 10_001 })).situacao, 409);
  assert.equal((await receber({ loja_id: 2 })).corpo.campo, 'loja_id');
  assert.equal((await receber({ parcelasIds: [] })).situacao, 422);
  assert.equal((await chamar('POST', '/recebimentos', 'func-a', '{quebrado')).situacao, 400);
  assert.equal((await chamar('POST', '/recebimentos', 'func-a', 'x'.repeat(200_000))).situacao, 413);
  assert.equal((await chamar('GET', `/clientes/${ids.clienteA}/parcelas`, 'func-a')).situacao, 200);
  assert.equal(await quantosRecebimentos(), 0);
});

test('só o dono estorna, uma vez, e o histórico continua', async () => {
  const { corpo } = await receber();
  const estornar = (quem: string) => chamar('POST', `/recebimentos/${corpo.id}/estorno`, quem);
  assert.equal((await estornar('func-a')).situacao, 403);
  const respostas = await Promise.all(Array.from({ length: 5 }, () => estornar('dono-a')));
  assert.equal(new Set(respostas.map((r) => r.corpo.id)).size, 1);
  assert.deepEqual(await saldos(), [10_000, 5_000]);
  assert.equal(await quantosRecebimentos(), 2);
  assert.equal((await chamar('POST', `/recebimentos/${respostas[0]!.corpo.id}/estorno`, 'dono-a')).situacao, 409);
});

test('lista grande vem em páginas, sem repetir nem pular', async () => {
  await administrador.query(
    `insert into parcelas (loja_id, cliente_id, descricao, vence_em, valor_em_centavos)
     select 1, $1, 'Lote', date '2028-01-01' + (n % 7), 100 from generate_series(1, 238) n`, [ids.clienteA]);
  const vistos: number[] = [];
  let proxima: string | null = '';
  while (proxima !== null) {
    const { corpo } = await chamar('GET', `/clientes/${ids.clienteA}/parcelas${proxima && `?depoisDe=${proxima}`}`, 'dono-a');
    assert.ok(corpo.parcelas.length <= 50);
    vistos.push(...corpo.parcelas.map((p: { id: number }) => p.id));
    proxima = corpo.proxima;
  }
  assert.equal(vistos.length, 240);
  assert.equal(new Set(vistos).size, 240);
});

test('o usuário do sistema não consegue editar nem apagar dinheiro', async () => {
  await receber();
  await assert.rejects(banco.query('delete from recebimentos'), /permission denied/);
  await assert.rejects(banco.query('update recebimentos set valor_em_centavos = 1'), /permission denied/);
});

test('falha interna não mostra detalhe, e o número do pedido leva ao registro', async () => {
  await administrador.query('alter table parcelas rename to parcelas_fora');
  try {
    const { situacao, corpo } = await receber();
    assert.equal(situacao, 500);
    assert.doesNotMatch(JSON.stringify(corpo), /parcelas_fora|relation|select/);
    assert.ok(registros.some((r) => r.evento === 'falha' && r.numeroDoPedido === corpo.numeroDoPedido));
    assert.doesNotMatch(JSON.stringify(registros), /Bearer/);
    assert.equal(await quantosRecebimentos(), 0);
  } finally {
    await administrador.query('alter table parcelas_fora rename to parcelas');
  }
});
