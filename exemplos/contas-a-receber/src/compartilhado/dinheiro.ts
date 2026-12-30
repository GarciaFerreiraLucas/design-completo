import { dadoInvalido } from './erros.ts';

const MAIOR_VALOR_EM_CENTAVOS = 1_000_000_000;

export function conferirValorEmCentavos(valor: unknown, campo: string): number {
  const ehValorAceito =
    typeof valor === 'number' && Number.isInteger(valor) && valor > 0 && valor <= MAIOR_VALOR_EM_CENTAVOS;
  if (!ehValorAceito) throw dadoInvalido(campo, 'Informe um valor maior que zero, em centavos.');
  return valor;
}
