import { criarAplicacao } from './aplicacao.ts';
import { abrirBanco } from './compartilhado/banco.ts';

const enderecoDoBanco = process.env.BANCO_DO_SISTEMA;
if (!enderecoDoBanco) throw new Error('Defina BANCO_DO_SISTEMA. Veja .env.example.');

const banco = abrirBanco(enderecoDoBanco);
const aplicacao = criarAplicacao(banco, (linha) => console.log(JSON.stringify(linha)));
aplicacao.listen(Number(process.env.PORTA ?? 3000));

// Termina os pedidos em andamento antes de parar.
process.once('SIGTERM', () => aplicacao.close(() => banco.end()));
