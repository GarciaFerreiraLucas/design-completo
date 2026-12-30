import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dividirValorEntreParcelas } from './dividir-valor-entre-parcelas.ts';

const parcelas = [{ id: 1, saldoEmCentavos: 10_000 }, { id: 2, saldoEmCentavos: 5_000 }];
const casos = [
  { nome: 'valor exato quita todas', valor: 15_000, partes: [[1, 10_000], [2, 5_000]], sobra: 0 },
  { nome: 'parte quita a primeira e começa a segunda', valor: 10_001, partes: [[1, 10_000], [2, 1]], sobra: 0 },
  { nome: 'um centavo fica na primeira', valor: 1, partes: [[1, 1]], sobra: 0 },
  { nome: 'um centavo a mais sobra', valor: 15_001, partes: [[1, 10_000], [2, 5_000]], sobra: 1 },
];

for (const caso of casos) {
  test(caso.nome, () => {
    const resultado = dividirValorEntreParcelas(caso.valor, parcelas);
    assert.deepEqual(resultado.partes.map((p) => [p.parcelaId, p.valorEmCentavos]), caso.partes);
    assert.equal(resultado.sobraEmCentavos, caso.sobra);
  });
}

test('pula parcela já paga', () => {
  const { partes } = dividirValorEntreParcelas(100, [{ id: 1, saldoEmCentavos: 0 }, { id: 2, saldoEmCentavos: 100 }]);
  assert.deepEqual(partes, [{ parcelaId: 2, valorEmCentavos: 100 }]);
});
