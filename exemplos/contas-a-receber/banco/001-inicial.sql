-- Toda ligação leva a loja junto: a conferência de chave estrangeira
-- não passa pela separação por linha, então ela precisa garantir isso sozinha.
create table lojas (
  id bigint generated always as identity primary key,
  nome text not null
);

create table sessoes (
  hash_do_codigo text primary key,
  loja_id bigint not null references lojas (id),
  usuario text not null,
  perfil text not null check (perfil in ('dono', 'funcionario')),
  vence_em timestamptz not null
);

create table clientes (
  id bigint generated always as identity primary key,
  loja_id bigint not null references lojas (id),
  nome text not null check (nome <> ''),
  unique (loja_id, id)
);

create table parcelas (
  id bigint generated always as identity primary key,
  loja_id bigint not null,
  cliente_id bigint not null,
  descricao text not null,
  vence_em date not null,
  valor_em_centavos bigint not null check (valor_em_centavos > 0),
  unique (loja_id, id),
  foreign key (loja_id, cliente_id) references clientes (loja_id, id)
);
create index on parcelas (loja_id, cliente_id, vence_em, id);

-- Recebimento não é editado nem apagado. Errou, entra um estorno.
create table recebimentos (
  id bigint generated always as identity primary key,
  loja_id bigint not null,
  cliente_id bigint not null,
  chave_da_acao text not null,
  valor_em_centavos bigint not null check (valor_em_centavos <> 0),
  parcelas_pedidas bigint[] not null default '{}',
  estorna_recebimento_id bigint,
  feito_por text not null,
  feito_em timestamptz not null default now(),
  unique (loja_id, id),
  unique (loja_id, chave_da_acao),
  unique (loja_id, estorna_recebimento_id),
  foreign key (loja_id, cliente_id) references clientes (loja_id, id),
  foreign key (loja_id, estorna_recebimento_id) references recebimentos (loja_id, id),
  check ((valor_em_centavos < 0) = (estorna_recebimento_id is not null))
);

create table recebimento_por_parcela (
  loja_id bigint not null,
  recebimento_id bigint not null,
  parcela_id bigint not null,
  valor_em_centavos bigint not null check (valor_em_centavos <> 0),
  primary key (loja_id, recebimento_id, parcela_id),
  foreign key (loja_id, recebimento_id) references recebimentos (loja_id, id),
  foreign key (loja_id, parcela_id) references parcelas (loja_id, id)
);
create index on recebimento_por_parcela (loja_id, parcela_id);

do $$
declare tabela text;
begin
  foreach tabela in array array['clientes', 'parcelas', 'recebimentos', 'recebimento_por_parcela'] loop
    execute format('alter table %I enable row level security', tabela);
    execute format('alter table %I force row level security', tabela);
    execute format($regra$
      create policy so_da_propria_loja on %I for all
      using      (loja_id = (select nullif(current_setting('app.loja_id', true), ''))::bigint)
      with check (loja_id = (select nullif(current_setting('app.loja_id', true), ''))::bigint)
    $regra$, tabela);
  end loop;
end $$;

-- O sistema lê e acrescenta. Não edita nem apaga dinheiro.
grant select on sessoes, clientes, parcelas, recebimentos, recebimento_por_parcela to sistema;
grant insert on recebimentos, recebimento_por_parcela to sistema;
-- Travar a parcela durante o recebimento exige permissão de update em uma coluna.
grant update (descricao) on parcelas to sistema;
