# Contas a receber

Exemplo pequeno, feito seguindo a [backend-completo](../../skills/backend-completo/SKILL.md): receber tudo ou uma parte, estornar e listar as parcelas de um cliente. Dados e lojas são fictícios.

## Rodar

Precisa do Node.js 22.18 ou mais novo e de um Postgres **vazio, só para testes**.

```bash
npm install
```

Copie `.env.example` para `.env`, troque as senhas e rode:

```bash
npm run testar
```

Os testes criam um banco próprio e o apagam no fim. Eles também criam o usuário `sistema`, se ainda não existir.

Para abrir o servidor, use `npm run preparar` e depois `npm run iniciar`. As contas de acesso ficam de fora: o exemplo só confere uma sessão já criada.

## O que olhar

| Regra | Onde está |
| --- | --- |
| A conta, sem banco nem internet | `src/contas/dividir-valor-entre-parcelas.ts` |
| O passo a passo de receber | `src/contas/receber-pagamento.ts` |
| Dois recebendo a mesma parcela | `travarParcelas`, em `src/contas/contas.repositorio.ts` |
| Uma loja não ver a outra | `banco/001-inicial.sql` |
| Desfazer sem apagar o histórico | `src/contas/estornar-recebimento.ts` |

É um exemplo para estudo. Antes de usar de verdade, faltam login, limite de pedidos por minuto, HTTPS, avisos e backup.
