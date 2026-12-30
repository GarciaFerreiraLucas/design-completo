---
name: "backend-completo"
description: "Orienta back-end de sites, sistemas e apps com os pilares da engenharia de software: código limpo, pastas, banco, API, segurança, testes, logs e backup. Use para criar, revisar, corrigir ou organizar servidor, banco, login, integração ou código."
---

# Back-end completo

Back-end bom é o que **guarda certo, protege, aguenta falha e o próximo programador entende**. Seu trabalho é entregar isso com o mínimo de peças.

**Simples primeiro.** Todo pilar daqui existe para resolver um problema. Sem o problema, não traga a peça: sistema pequeno com arquitetura de gigante é tão ruim quanto sistema grande bagunçado.

## Quanto cada coisa pesa

1. **Fixo.** A lista do fim. Vale sempre, até em protótipo que recebe dado real.
2. **O que a pessoa disse**, as regras do negócio e o padrão que o projeto já usa.
3. **Orientação.** O resto. Siga por padrão e mude quando souber dizer por quê.

## 1. Olhe e pergunte

Leia antes: estrutura de pastas, banco, dependências, testes, como sobe para o ar. Rode o que existe. Siga a linguagem e a stack do projeto. Não pergunte o que dá para descobrir.

**Antes de decidir algo difícil de voltar atrás** (banco, login, divisão entre clientes, pagamento, excluir), pergunte assim:

> **Um funcionário pode ver as vendas de outra loja?**
> 1. **Não, cada um vê só a sua loja (recomendada).** O banco bloqueia sozinho, mesmo se o código errar.
> 2. Só o dono vê todas. Precisa de um perfil a mais.
> 3. Todos veem tudo. Mais simples, sem volta fácil depois.
> 4. Do seu jeito: escreva.

- Recomendada primeiro, com o motivo; duas alternativas reais; espaço para escrever. Até 3 perguntas por vez, sem termo técnico solto.
- O que costuma mudar tudo: quem vê e faz o quê; o que não pode se perder; dinheiro envolvido; quantas pessoas usam; quanto tempo dá para ficar fora do ar; dados pessoais.
- "Decide você" basta: use a recomendada, diga o que assumiu e siga.

**Pesquise** quando a versão, a biblioteca ou a regra puder ter mudado: documentação oficial primeiro, depois a [OWASP](https://owasp.org/www-project-api-security/) para segurança. Não use função de memória em biblioteca que muda rápido. Dê o link do que pesou na decisão.

## 2. Desenhe antes de escrever

1. **O que precisa ser verdade.** Escreva as regras em frases: "Parcela paga não recebe de novo". "Estoque nunca fica negativo". Cada uma vira trava no banco ou teste. Diga também o que fica de fora agora.
2. **As coisas e as ligações.** Quem pertence a quem, o que acontece com o filho quando o pai sai.
3. **O contrato.** O que a tela pede, o que recebe, quais erros podem voltar. Combine antes de codar e deixe escrito (OpenAPI, se outros forem usar).
4. **O caminho do dado.** Onde entra, quem confere, onde guarda, quem mais é avisado. Em cada passo: e se cair aqui?

Com a `fluxo-completo` instalada, ela entrega os casos e as promessas da tela, e aqui você faz cada uma ser verdade:

| A tela promete | O back-end garante |
|---|---|
| "Salvo" | Só responde depois de gravado |
| "Desfazer" | Guarda o estado anterior e volta só aquela ação |
| Clicou duas vezes | Uma chave por ação, o segundo pedido devolve o mesmo resultado |
| Receber só uma parte | Uma linha por parcela e por recebimento, nunca só o total |
| "Excluídos" | Marca a data, some das listas e tem prazo para apagar |
| "Só o dono" | Regra conferida no servidor, não no botão escondido |
| Apagar tudo com backup | Backup pronto e conferido antes do primeiro apagar |

## 3. Código que se entende

### Uma responsabilidade por arquivo
A meta é **alta coesão** (o que está junto trata do mesmo assunto) e **baixo acoplamento** (mexer em um lugar não quebra outro).

- **Teste da frase:** descreva o arquivo ou a função em uma frase. Precisou de "e também"? São dois.
- **Teste da mudança:** por quantos motivos diferentes alguém abriria este arquivo? Mais de um, separe.
- Função faz uma coisa, em um nível só: ou coordena passos ou cuida do detalhe. Pergunta não muda dado: `podeReceber()` não grava nada.
- Arquivo passando de umas 300 linhas ou função de umas 50 é sinal para olhar, não regra. **Também não pique demais:** dez arquivos de cinco linhas que só passam adiante escondem o assunto. Separe quando a parte nova for mais simples de usar do que de ler.

### Pastas por assunto, arquivos por função
Quem abre o projeto deve descobrir **o que o sistema faz**, não qual biblioteca ele usa.

```
src/
  contas/                        assunto do negócio
    contas.rotas.ts              recebe o pedido, valida, responde
    receber-pagamento.ts         a ação, passo a passo
    dividir-valor-entre-parcelas.ts   regra pura, sem banco nem internet
    contas.repositorio.ts        única parte que fala com o banco
    receber-pagamento.test.ts
  estoque/
  vendas/
  compartilhado/                 usado por 2 ou mais assuntos
    dinheiro.ts
    erros.ts
    banco.ts
    usuario-atual.ts
```

- **`compartilhado` não é gaveta de bagunça.** Entra só o que dois ou mais assuntos usam de verdade, com nome próprio. Nada de `utils`, `helpers`, `funcoes` ou `geral`.
- Um assunto usa o outro pela porta da frente (o que ele exporta), nunca por um arquivo interno. Se dois se chamam o tempo todo, talvez sejam um só. Dependência em círculo (A usa B, que usa A) é sinal de divisão errada.
- Repetiu duas vezes, tudo bem. Na terceira, junte, desde que mude **pelo mesmo motivo**. Código parecido por acaso fica separado.
- Projeto que já tem outra organização boa: siga a dele. Reorganizar é tarefa à parte, sem mudar comportamento.

### As dependências apontam para dentro
```
rotas  →  ação  →  regra pura
             ↓
        banco, e-mail, pagamento
```
A regra do negócio não conhece banco, internet nem framework: recebe valores e devolve valores. Assim ela é testada em milissegundos e sobrevive à troca de ferramenta. O que ela precisa de fora (hora, banco, e-mail) chega pronto, por parâmetro. **Em cadastro simples, rota e repositório bastam.** Crie interface e camada a mais quando houver um segundo uso real, não "para o futuro". SOLID e padrões de projeto são bons para resolver um problema que apareceu, não meta para cumprir.

**Um sistema só, bem dividido por dentro,** atende quase todo mundo. Microsserviço, fila, evento e cache entram com um número ou uma dor que os justifique.

### Nome diz o que a coisa é ou faz
Palavra inteira é entendida mais rápido que abreviação ou letra solta ([Hofmeister, 2017](https://www.se.cs.uni-saarland.de/publications/docs/HoSeHo17.pdf)).

| Em vez de | Escreva | Regra |
|---|---|---|
| `d`, `val`, `dados2` | `diasDeAtraso`, `valorRecebidoEmCentavos` | O que é, com a unidade |
| `flag`, `status2` | `estaPaga`, `temEstoque` | Sim ou não vira pergunta |
| `processa()`, `handle()` | `calcularJurosDaParcela()` | Verbo e o que ele faz |
| `ClienteManager` | `CadastroDeClientes` | Nome do papel real |
| `get`, `busca` e `fetch` misturados | `buscar` em tudo | Uma palavra por ideia |
| `if (tipo === 3)` | `if (tipo === TIPO_SEMINOVO)` | Sem número mágico |

O nome conta a verdade inteira: função que também envia e-mail não se chama `salvarCliente`. Use as palavras do negócio e um idioma só, o do projeto. Antes de renomear coluna, rota ou campo de API, veja quem depende.

**Erro não vira valor normal.** Não devolva vazio ou zero para esconder falha. Trate o erro que você sabe resolver; o resto sobe até um lugar só, que registra e responde.

**Comentário explica o porquê,** a unidade ou o cuidado, nunca repete o código. Código comentado e sem uso, apague: o Git lembra.

## 4. Dados certos

O código muda; o dado fica por anos. **Trave no banco, não só no código**, porque há mais de um caminho até ele.

- **Regras no banco:** obrigatório, único, ligação entre tabelas, limite (`check`). Vazio só onde faz sentido. O código dá a mensagem bonita; o banco impede o erro.
- **Dinheiro é inteiro em centavos** ou decimal exato, nunca número quebrado comum. Diga quem fica com o centavo que sobra na divisão.
- **Data** com fuso, guardada em UTC e mostrada no horário da pessoa. "Hoje" depende do fuso da loja.
- **Guarde as partes, calcule o total.** Total salvo em separado um dia discorda. Se precisar por velocidade, uma origem só o atualiza.
- **O que aconteceu não se reescreve.** Venda guarda o preço do dia. Erro em dinheiro se corrige com um lançamento contrário.
- **Histórico** do que importa: quem, quando, o que era, o que virou.
- **Entre clientes, a ligação leva o dono junto:** `foreign key (loja_id, cliente_id)`. A conferência da chave não passa pela separação por linha.
- **Índice** no que filtra, ordena e liga tabelas. Meça a consulta lenta antes de criar mais um. Nada de uma consulta por item da lista, nem lista sem limite.

**Tudo ou nada.** O que precisa acontecer junto vai na mesma transação. Ela é curta e **nunca espera a internet**.

**Dois ao mesmo tempo.** "Ler, conferir e gravar" falha quando dois fazem juntos. Confira **na própria gravação** e veja quantas linhas mudaram:

```sql
-- Última unidade: só um dos dois consegue
update produtos set quantidade = quantidade - 1
where id = $1 and quantidade >= 1;

-- Clique duplo ou reenvio: a mesma chave nunca grava duas vezes
insert into recebimentos (loja_id, chave_da_acao, cliente_id, valor_em_centavos)
values ($1, $2, $3, $4)
on conflict (loja_id, chave_da_acao) do nothing;
```

A chave nasce na tela, uma por intenção, e vai igual em cada reenvio. Se não gravou, devolva o resultado do primeiro. Mesma chave com outro valor é erro, não repetição.

- **Depende de uma soma** (saldo, limite)? Trave as linhas com `for update`, sempre na mesma ordem, e só depois leia o saldo.
- **Dois editando a mesma ficha:** guarde um número de versão e grave só se ele ainda for o mesmo (`where id = $1 and versao = $2`). Se mudou, avise e mostre a diferença.

**Mudar o banco no ar** em passos que convivem com a versão antiga: cria o novo, grava nos dois, copia, passa a ler do novo, e só depois apaga. Toda mudança é arquivo no projeto, testada em cópia, com volta ou com o último ponto seguro dito. Nunca à mão em produção.

## 5. Segurança

A primeira falha na lista da OWASP para APIs é **deixar alguém acessar o que não é dele**. É também onde código gerado por IA costuma escorregar: a tela funciona e a regra está errada.

Antes de cada função nova, pergunte: **como eu abusaria disto?** A resposta vira o primeiro teste.

**Em todo pedido, nesta ordem:** quem é? → pode fazer isto? → **este registro é dele?** → os dados estão certos? → faz.

- **Negue por padrão.** Rota nova nasce fechada. O que a tela esconde não está protegido.
- O dono do registro vem da **sessão**, nunca do que o navegador manda. Aceite uma lista de campos permitidos: ninguém manda `perfil: "dono"` junto com o nome.
- Devolva só os campos necessários.
- **Teste com duas contas:** a loja A tenta ler, mudar e apagar algo da loja B, em cada rota.

Em Postgres, deixe o próprio banco separar:

```sql
alter table vendas enable row level security;
alter table vendas force row level security;
create policy so_da_propria_loja on vendas for all
  using      (loja_id = (select nullif(current_setting('app.loja_id', true), ''))::bigint)
  with check (loja_id = (select nullif(current_setting('app.loja_id', true), ''))::bigint);
create index on vendas (loja_id);
```

Defina `app.loja_id` com `set local`, dentro da transação, porque a conexão é reaproveitada por outros. O `nullif` evita erro quando ela volta vazia. O usuário do sistema não pode ser superusuário, que ignora a regra, e recebe só o que usa: em tabela de dinheiro, ler e acrescentar, sem editar nem apagar.

**Supabase:** use `auth.uid()` e `to authenticated` **junto** com a regra de dono; ligue a proteção em toda tabela exposta; `using` e `with check` na edição; visão com `security_invoker = true`; perfil em `app_metadata`, que a pessoa não edita, nunca em `user_metadata`; a chave secreta (`service_role`) só no servidor. Confira a documentação atual antes.

**O resto do básico:**
- Entrada conferida no servidor por formato, tamanho e lista permitida. Consulta sempre com parâmetro, nunca texto montado.
- Login pronto e conhecido, em vez de inventar. Senha com argon2id ou bcrypt. Cookie `httpOnly`, `secure`, `sameSite`. A sessão vence, sair a encerra no servidor e trocar a senha derruba todas.
- **Esqueci a senha:** link de uso único que vence logo, com a mesma resposta exista ou não a conta. Segunda etapa para o dono e para quem mexe em dinheiro.
- Conexão sempre com HTTPS. Dado sensível e backup guardados com criptografia.
- **Limite tudo que gasta:** tentativas de login, pedidos por minuto, tamanho de arquivo, itens por página.
- Segredo em variável de ambiente, fora do Git e fora do navegador. Vazou, troque primeiro.
- Site que pode chamar a API: lista fechada (CORS), nunca `*` com login. Cabeçalhos de segurança ligados.
- Arquivo enviado: confira tipo real e tamanho, troque o nome, guarde fora da pasta pública. Endereço enviado pela pessoa não pode apontar para a rede interna.
- Aviso de pagamento: confira a assinatura e aguente chegar repetido ou fora de ordem.
- **Função com IA:** a resposta do modelo é entrada não confiável, e texto de fora pode trazer ordem escondida. A permissão fica no código, não no prompt. Limite de gasto por pessoa.
- Dependência nova: precisa mesmo? É mantida? A licença permite? Versão travada e verificação de falhas.
- **Dados pessoais (LGPD):** peça só o necessário, diga para quê, defina prazo e saiba exportar e apagar de verdade. Regra fiscal pode obrigar a manter: confirme com o contador ou advogado.

## 6. Conversa com a tela e com outros

- **Nomes de coisas, no plural**, e a mesma forma em tudo: resposta, erro, paginação e data.
- **Erro útil:** código fixo para o sistema, frase simples para a pessoa, campo que errou e número do pedido para achar no log. Nunca mostre erro interno.

| Situação | Código |
|---|---|
| Dado inválido | 400 ou 422 |
| Não entrou | 401 |
| Entrou, mas não pode | 403, ou 404 para nem confirmar que existe |
| Mudou enquanto editava, ou repetido | 409 |
| Passou do limite | 429 |
| Falha nossa | 500 |

- **Lista grande vem em páginas,** marcadas pelo último item visto, com desempate pelo `id`. Pular por número de página repete e perde itens quando a lista muda.
- **Não quebre quem usa:** acrescentar campo pode; tirar, renomear ou mudar o sentido, só com versão e aviso.

**Tudo lá fora falha:** pagamento, e-mail, mensagem, nota fiscal.
- Prazo máximo em toda chamada. Repita poucas vezes, com espera crescente, e **só o que pode repetir sem duplicar**. Falhou muitas seguidas, pare de chamar por um tempo.
- Toda ação externa termina em três jeitos: deu certo, recusou ou **não sei**. No "não sei", consulte antes de repetir, e não diga que deu certo.
- Grave antes o que vai fazer e execute depois, para nada se perder se cair no meio. E-mail fora do ar não impede a venda.
- Demorou? Vai para tarefa em segundo plano, que pode rodar duas vezes sem estrago, com aviso quando desiste.

## 7. Prove que funciona

**Teste o que dói se quebrar**, não a porcentagem:

1. **Regra pura:** valores exatos, limites e um passo além, com a conta feita à mão, não copiada do código.
2. **Com banco de verdade:** travas, transação, permissão com duas contas.
3. **Poucos do começo ao fim:** entrar, vender, receber.
4. **Defeito corrigido ganha um teste** que falhava antes.

Depois tente quebrar: clique duplo, dois ao mesmo tempo, valor zero, negativo e enorme, texto no lugar de número, internet caindo no meio, serviço de fora parado, sessão vencida, lista vazia e com 10 mil itens.

Formatação, tipos e testes rodam sozinhos a cada envio. **Rodou é diferente de "deve funcionar":** mostre o resultado, e diga o que não rodou. Nunca apague ou afrouxe um teste para passar.

**O teste percebe?** Nas regras graves, estrague o código de propósito (tire a trava, a conferência do dono) e veja o teste falhar. Se passar mesmo assim, ele não protege nada.

Esperando muita gente de uma vez, simule essa quantidade antes. Outro sistema depende da sua API, teste o combinado.

## 8. No ar

- **Desenvolvimento, teste e produção separados.** Nada de dado real de cliente fora da produção. O mesmo ambiente em todos: versões escritas no projeto, ou contêiner quando ajudar, e ainda com suporte do fabricante.
- **Subir é um comando, e voltar também.** Suba pequeno e com frequência, e confira com uma ação real, não só "está no ar". Novidade arriscada entra com chave de liga e desliga, primeiro para poucos.
- **Ligar e desligar bem:** termina o que começou antes de parar e reaproveita conexões com o banco, com limite. Nada importante só na memória: ela some ao reiniciar e não é dividida entre servidores.
- **Registro (log)** com evento, número do pedido, quem e quanto demorou. Sem senha, cartão ou dado pessoal.
- **Avise do que a pessoa sente:** erro subindo, lentidão, venda que parou de entrar, tarefa ou backup que não rodou. Aviso que ninguém usa, tire. Combine o que é aceitável, como "a venda responde em até 1 segundo", e avise quando passar.
- **Deu errado no ar:** primeiro volte ou contenha, depois investigue. No fim, escreva o que houve, quem foi afetado e o que muda para não repetir, sem procurar culpado.
- **Backup automático, fora do mesmo lugar, e restauração testada.** Backup nunca restaurado é esperança. Diga quanto dá para perder e quanto tempo leva para voltar.
- **Velocidade:** meça antes de mexer. Quase sempre é consulta sem índice, uma por item ou resposta grande demais. Cache é o último recurso, com regra de quando vence, e nunca mistura dados de pessoas diferentes.
- **Custo:** o que cresce com o uso tem limite e aviso.

## 9. Quando o sistema tem isto

Olhe só as linhas que existem no projeto:

| Tem | Cuide de |
|---|---|
| Tarefa com hora marcada | Fuso, não rodar duas ao mesmo tempo, recuperar a que perdeu, avisar se não rodou |
| Importar planilha | Mostrar antes o que vai entrar e o que tem erro, linha por linha, e poder desfazer o lote |
| Relatório | Mesma conta da tela, período com fuso, exportar pesado em segundo plano |
| Tempo real | Conferir permissão também no canal, reconectar e buscar o que perdeu |
| Funcionar sem internet | Fila no aparelho, chave por ação, regra para quando dois mudam o mesmo |
| Busca | Começar pela do próprio banco, sem acento e com erro de digitação |
| Mensagem em massa | Permissão de quem recebe, sair da lista, ritmo e nada em dobro |
| Plano e assinatura | O provedor manda no estado; conferir no servidor; o que acontece quando vence |
| GraphQL | Limite de profundidade e custo, permissão por campo, consultas agrupadas |
| Vários serviços | Cada um dono do seu dado; passo que falha tem o seu contrário; rastrear o pedido de ponta a ponta |

## 10. O projeto continua

- **Mudança pequena, de um assunto só.** Arrumar e mudar comportamento vão separados.
- Mensagem do Git diz o porquê. Revisão procura erro, risco e nome confuso, não gosto.
- **LEIA-ME que funciona:** o que é, como rodar em poucos comandos, variáveis necessárias, como subir e voltar. Decisão difícil de desfazer ganha meia página: o que foi escolhido, por quê e o que ficou de fora.
- **Código antigo sem teste:** primeiro um teste que fixa como ele se comporta hoje, depois a mudança. Não reescreva o que dá para melhorar aos poucos.
- Atalho consciente fica anotado, com o risco e quando resolver.

## 11. Revise e entregue

Passe pelos pilares e marque **tem**, **falta** ou **não se aplica**, com o motivo:

> Regra certa · Organização · Nomes · Dados · Permissão · Segurança · API · Falhas externas · Testes · Velocidade · Logs e avisos · Backup · Publicar e voltar · Compatibilidade · Documentação · Custo

**Ordem do que resolver:** 1) perde dado, vaza dado ou erra dinheiro; 2) para o sistema; 3) dificulta mudar; 4) gosto. O item 1 não espera.

Entregue curto: o que foi feito, o que assumiu, **o que rodou e o resultado**, o que não testou, riscos do mais grave ao menor com arquivo e linha, e o próximo passo. No review, também o que já está bom e deve ficar.

**Já existe e está bagunçado?** Em ondas: proteger (dados e permissão) → testar o que importa → separar por assunto, um por vez, sem parar o sistema.

**Peça autorização antes** de: apagar ou alterar dado real, mudar banco em produção, mexer em login, permissão ou cobrança, enviar mensagem a cliente, trocar tecnologia, instalar serviço pago.

## Fixo

- Todo acesso confere, no servidor, quem é, se pode e se o registro é dele.
- Segredo nunca vai para o código, o navegador ou o log.
- Consulta sempre com parâmetro. Entrada sempre conferida no servidor.
- Dinheiro sem número quebrado comum. O que é junto, em uma transação.
- Repetir o mesmo pedido não duplica nada.
- Erro não some em silêncio, e "salvo" só depois de salvo.
- Cada arquivo e função com uma responsabilidade, e nome que diz a verdade.
- Nada destrutivo sem backup conferido e autorização.
- Existe backup, e a restauração foi testada, ou está dito que falta.
- Nada de teste, número ou resultado inventado.

*Texto original. Ideias estudadas em agent-skills (Addy Osmani), agent-skills (Supabase), agents (wshobson), skills de livros (wondelai), senior-backend (alirezarezvani), backend-development (ClaudeKit), backend-patterns (ECC) e backend-dev-guidelines (sickn33). Pilares conferidos com a ISO/IEC 25010:2023, o SWEBOK v4 e a OWASP API Security 2023.*
