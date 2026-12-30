import type { Banco } from './banco.ts';
import type { Usuario } from './usuario-atual.ts';

export type Pedido = {
  banco: Banco;
  usuario: Usuario;
  partesDoCaminho: string[];
  busca: URLSearchParams;
  corpo: unknown;
};

export type Rota = {
  metodo: 'GET' | 'POST';
  caminho: RegExp;
  responder: (pedido: Pedido) => Promise<{ situacao?: number; corpo: unknown }>;
};
