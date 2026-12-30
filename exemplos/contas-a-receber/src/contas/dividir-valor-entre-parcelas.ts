export type ParcelaEmAberto = { id: number; saldoEmCentavos: number };
export type ParteDaParcela = { parcelaId: number; valorEmCentavos: number };

/** Quita na ordem recebida. O que não couber volta em `sobraEmCentavos`. */
export function dividirValorEntreParcelas(valorEmCentavos: number, parcelas: ParcelaEmAberto[]) {
  const partes: ParteDaParcela[] = [];
  let sobraEmCentavos = valorEmCentavos;
  for (const parcela of parcelas) {
    const parte = Math.min(sobraEmCentavos, parcela.saldoEmCentavos);
    if (parte <= 0) continue;
    partes.push({ parcelaId: parcela.id, valorEmCentavos: parte });
    sobraEmCentavos -= parte;
  }
  return { partes, sobraEmCentavos };
}
