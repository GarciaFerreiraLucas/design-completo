/** Erro que a pessoa pode entender e resolver. Qualquer outro vira "falha nossa". */
export class ErroParaPessoa extends Error {
  readonly situacao: number;
  readonly codigo: string;
  readonly campo?: string;

  constructor(situacao: number, codigo: string, mensagem: string, campo?: string) {
    super(mensagem);
    this.situacao = situacao;
    this.codigo = codigo;
    this.campo = campo;
  }
}

export const naoEncontrado = (oQue: string) =>
  new ErroParaPessoa(404, 'nao_encontrado', `${oQue} não foi encontrado.`);

export const dadoInvalido = (campo: string, mensagem: string) =>
  new ErroParaPessoa(422, 'dado_invalido', mensagem, campo);
