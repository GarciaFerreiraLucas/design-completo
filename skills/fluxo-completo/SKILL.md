---
name: "fluxo-completo"
description: "Encurta fluxos de sites, sistemas e apps atendendo todos os casos reais: criar, ver, editar, excluir, pagar uma parte, desfazer. Use para criar, testar, revisar ou simplificar cadastro, estoque, venda, contas, painel, ajustes ou jornada."
---

# Fluxo completo

Fluxo é o caminho da pessoa até conseguir o que veio fazer. Seu trabalho é deixar esse caminho **curto para quem usa e completo para quem precisa**.

**Diminua passos, nunca possibilidades.** Tela simples porque falta função não é minimalista, é incompleta. Tela completa com tudo à mostra não é completa, é confusa. O certo é: o comum na frente, o resto a um toque, com nome claro, e nada sem saída.

## Quanto cada coisa pesa

1. **Fixo.** A lista do fim. Vale sempre.
2. **O que a pessoa disse** e as regras do negócio. Vencem as orientações daqui.
3. **Orientação.** O resto. Siga por padrão e mude quando souber dizer por quê.

## 1. Olhe e pergunte

Leia antes o que existe: telas, código, dados, conversa. Se o sistema abre, use. Não pergunte o que dá para descobrir.

**Sistema grande?** Liste as coisas dele e comece por uma: a mais usada ou a que mais dá problema. Termine essa antes da próxima.

**Sempre pergunte antes de definir ou mudar um fluxo**, neste formato:

> **Quando alguém exclui um cliente, o que acontece?**
> 1. **Vai para Excluídos e dá para recuperar (recomendada).** Protege de engano e não perde o histórico.
> 2. Some na hora, com "Desfazer" por alguns segundos. Mais simples, sem volta depois.
> 3. Só fica inativo. Bom se ele já tem vendas no histórico.
> 4. Do seu jeito: escreva.

- A recomendada vem primeiro, com o motivo. As outras duas são caminhos reais, com o que se ganha e o que se perde, nunca opções ruins para enfeitar.
- Com ferramenta de perguntas, envie as 3; o campo livre dela já é a quarta.
- Até 3 perguntas por vez, em palavras do dia a dia. Só o que muda o resultado: quem usa e com que pressa, o que ela mais faz, o que não pode dar errado, quem pode fazer o quê, o que acontece ao excluir.
- Resposta curta ("a 1", "tanto faz", "decide você") basta: use a recomendada, diga o que assumiu e siga. Não repita pergunta já respondida.

### Pesquise antes de recomendar
Alguém já resolveu esse problema a fundo. **Pesquise em todo fluxo novo ou mudança importante**, antes de montar as três opções, para a recomendada ter base. De 2 a 5 buscas costumam bastar; ajuste pequeno usa o que já está aqui.

1. **Estudos:** revisões e meta-análises primeiro, depois experimentos. Busque em inglês o comportamento, não a tela ("warning habituation study", "form abandonment experiment").
2. **Quem testa muito:** NN/g, Baymard e guias públicos como Apple, Material, Carbon (IBM), Primer (GitHub), Polaris (Shopify), GOV.UK.
3. **Quem é do ramo:** como os 2 ou 3 sistemas mais usados daquele negócio fazem, e do que os usuários reclamam.

- Abra a fonte e dê o link. Diga o que é: **estudo**, **prática de empresa** ou **opinião**. Empresa grande fazer não prova que funciona para este caso.
- Procure também quem discorda. Regra famosa pode estar errada ou valer só em certas condições.
- Traduza em decisão: "Por isso, aqui...". Achado que não muda nada fica de fora.
- Inspire-se na solução, não copie tela, texto nem marca. Sem internet, diga que não pesquisou.

## 2. Mapa de possibilidades

Liste as **coisas** do sistema (cliente, produto, venda, ordem, usuário, a própria conta). Para cada uma, passe por todas as linhas:

| Possibilidade | Pergunta |
|---|---|
| **Criar** | Dá para criar? E a partir de uma parecida? |
| **Ver** | Tudo o que foi digitado aparece em algum lugar? |
| **Achar** | Dá para buscar ou filtrar quando houver 500? |
| **Editar** | Dá para corrigir cada campo depois de salvo? |
| **Mudar a situação** | Avança? E **volta**, se alguém clicou errado? |
| **Concluir** | O que está pronto sai da frente sem sumir? |
| **Excluir** | Dá para tirar? Se a lei ou o histórico impede, existe cancelar ou arquivar? |
| **Recuperar** | Errou, tem volta? |
| **Levar para fora** | Imprimir, enviar, copiar, exportar? |
| **Vários de uma vez** | Vale a pena quando são muitos? |
| **Saber o que houve** | Dá para ver o que está parado, quando mudou e quem mudou? |
| **Quem pode** | Cada perfil vê e faz só o que deve? |

Conta de usuário tem mais estas: entrar, sair, recuperar acesso, trocar e-mail e senha, apagar a conta.

Marque cada linha: **tem**, **falta** ou **não se aplica**, com o motivo. **100% é toda linha com um caminho ou com um motivo.** Não invente função para encher a tabela: "vários de uma vez" em uma lista de 5 itens não se aplica. Na dúvida sobre uma regra do negócio, pergunte.

A tabela é geral. Complete com o que é próprio do negócio:

- **Outros finais.** Além do final feliz, como isso termina? O cliente desistiu, não teve conserto, devolveu, pagou só uma parte, nunca voltou. Cada final real precisa de um caminho, senão a pessoa exclui ou mente para o sistema.
- **Ligações.** Se isto mudar ou sair, o que acontece com o que depende dele? (Excluir um cliente que tem vendas.)
- **Promessa quebrada.** Texto que parece ação e não é botão, dado pedido que nunca aparece, aviso sem o que fazer.

### Varra os casos
O mapa diz **o que** dá para fazer. Agora descubra **de quantos jeitos** cada ação importante acontece na vida real. Para cada uma, passe por estas perguntas:

| Pergunta | Casos |
|---|---|
| **De onde veio?** | Menu, link, aviso, busca, outro sistema, no meio do caminho |
| **Quantos?** | Nenhum, um, vários, centenas |
| **Quanto?** | Tudo, uma parte, um valor qualquer, mais do que devia |
| **Quais?** | Todos, só os atrasados, alguns escolhidos |
| **Quando?** | Adiantado, no dia, atrasado, sem data |
| **Quem?** | A própria pessoa, outra no lugar dela, dois ao mesmo tempo |
| **Como?** | Cada forma aceita, e mais de uma junta |
| **E depois?** | Desistiu, errou, quer comprovante, quer desfazer amanhã |

**Se o caminho sai do sistema** (WhatsApp, e-mail, papel, outro aparelho), cuide da passagem: o que vai junto, o que a pessoa vê quando volta e quem fica sabendo.

Cruze as respostas, corte o que não acontece naquele negócio e pergunte o que só o dono sabe. Cada caso que sobrou precisa de um caminho.

**Abra o número.** Todo total esconde partes: vendas, parcelas, itens, datas. Mostrar só o valor cheio obriga a pessoa a aceitar tudo ou fazer conta por fora. Quem olha um total precisa conseguir ver do que ele é feito e agir em uma parte.

> **Exemplo: receber de um cliente que deve R$ 1.910.** São 3 vendas e 6 parcelas. Ele pode pagar tudo, só o atrasado, uma venda, uma parcela, um valor que não fecha com nenhuma, ou mais do que deve.
> **Um caminho só atende todos:** a tela abre com o atrasado já marcado; ao lado, "Tudo" e "Escolher". Embaixo, cada venda com seu valor, que abre em parcelas. O campo de valor vem preenchido e aceita outro. Uma frase diz o efeito: "Quita 2 cobranças e abate R$ 60 de outra. Continua devendo R$ 1.410." Valor quebrado abate do mais antigo, e o recebimento pode ser desfeito depois.

É assim que se atende tudo sem criar uma tela por caso: **um palpite bom já pronto, poucas saídas ao lado e o detalhe que abre no lugar.**

## 3. Encurte

Desenhe primeiro o **caminho principal**: do ponto de chegada até o objetivo, um objetivo por fluxo, cada passo começando com verbo. Depois teste cada passo:

> Este passo ajuda a pessoa a **decidir**, **entender** ou **se proteger**? Se não, tire, junte ou faça por ela.

| Em vez de | Faça |
|---|---|
| Pedir o que o sistema já sabe | Preencher sozinho (telefone conhecido traz o nome) |
| Tela de ver e outra de editar | Ver e editar no mesmo lugar, salvando sozinho e avisando "Salvo" |
| "Tem certeza?" em tudo | Fazer na hora e oferecer "Desfazer" |
| Pedir tudo de uma vez | Pedir o mínimo para começar e completar depois |
| Digitar de novo um dado curto e fixo | Sugerir enquanto digita, dentro do próprio campo |
| Abrir outra tela para uma ação rápida | Resolver na própria linha |
| Vários botões iguais por item | Um botão com o próximo passo mais provável |
| Voltar ao começo para repetir | "Criar outra" ou "Nova para este cliente" |

### Três camadas
Toda possibilidade mora em uma, conforme o uso. Descubra a frequência nos dados ou perguntando, não por palpite:

1. **À vista:** o que se faz toda hora. Uma ação principal por tela ou por item.
2. **Um toque:** o que se faz às vezes. Fica dentro do item, com nome escrito.
3. **Guardado:** o raro (excluídos, exportar, ajustes). Fica em um lugar com nome óbvio, sempre o mesmo.

**Guardar não é esconder.** Gesto secreto, ícone sem nome e ação que só surge no hover não contam como caminho.

### Três pontinhos e botão direito
Quando um item tem mais ações do que cabe à vista, elas ficam em "⋯", sempre no mesmo canto. **Onde houver "⋯", o botão direito do mouse no item abre o mesmo menu**, no ponto clicado. Vale para **todas as listas do sistema** (estoque, clientes, vendas, ordens), com as mesmas ações nos mesmos lugares.

- Ordem: editar primeiro, as ações do negócio no meio, excluir por último e com cor própria. Nomes com verbo, 3 a 7 opções.
- O botão direito é atalho, nunca o único caminho: no celular vale o "⋯", e no teclado abrem o "⋯" e a tecla de menu.
- Setas percorrem, Esc fecha e o foco volta para o item. Clicar fora fecha.
- Não troque o menu do navegador em campo de texto, link ou imagem: ali a pessoa quer colar, copiar ou abrir.

### Excluir sem susto
Quanto maior o estrago, mais firme a trava:

| Situação | Como fazer |
|---|---|
| **Leve e recuperável** (uma ordem, um rascunho) | Um toque, vai para Excluídos, com "Desfazer" |
| **Mexe com o negócio** (estoque, cliente, preço), ou **não tem volta** | **Segurar** cerca de 1 segundo, com o botão enchendo, e depois **confirmar**. Quando der, ainda vai para Excluídos |
| **Apaga muita coisa** (todos os dados, a conta, a loja) | Segurar, confirmar, **digitar "apagar"** e, antes de apagar, o sistema **baixa um backup sozinho** |

- A confirmação diz o nome do item, quanto some e o que mais é afetado ("Saem 4 unidades. Ele também sai da venda atual."). O foco começa em "Manter", e o botão diz a ação, não "Sim".
- Soltou antes, nada acontece, e o botão explica: "Continue segurando até encher". Pequeno tremor do dedo não cancela.
- Nem todo mundo consegue segurar. Depois de um toque curto, ofereça "Continuar sem segurar", que leva à mesma confirmação. Teclado e leitor de tela também funcionam.
- **Sem backup, não apaga.** Se o backup falhar ou for recusado, pare e diga que nada foi apagado. Automático não é escondido: avise que foi baixado e ofereça "Voltar tudo agora".
- Se toda exclusão for difícil, a pessoa passa a confirmar sem ler. Use a trava mais leve que protege.

### Atalho não pode enganar
Quanto mais o sistema faz sozinho, mais precisa mostrar e deixar voltar:
- **Preencheu sozinho?** Diga de onde veio e deixe editar. Se a origem mudar, apague o que veio dela, sem tocar no que a pessoa digitou.
- **Salvou sozinho?** Diga o que salvou e ofereça "Desfazer" ali mesmo. Se não salvou, avise antes de fechar.
- **Desfazer** volta só aquela ação, mesmo que outras tenham vindo depois.
- **Busca** que não acha aqui, mas acha em outra lista, diz: "1 em Entregues".

### Descrever é texto livre
Relato, motivo, observação e o que o cliente contou vão em **um campo de texto, sozinho**. Não ponha botões de atalho em cima ("Tela quebrada", "Não carrega"): cada pessoa conta de um jeito, o atalho empobrece o registro e polui a tela.

Botões de opção lado a lado são exceção. Servem para **filtrar ou mudar a situação** (aberta, pronta, entregue), que são poucas, fixas e usadas toda hora. Em qualquer outro caso, antes de colocar, pergunte: sem eles a tarefa fica mesmo pior? Se não, tire.

### Junto com o design
Fluxo sem design vira tela cheia. Design sem fluxo vira tela bonita que não atende. Antes de desenhar, entregue à `design-completo` uma **ficha por tela**:

1. O que a pessoa veio fazer e qual é a ação principal.
2. O palpite que já vem pronto.
3. Os casos da varredura e em que camada cada um mora: à vista, um toque, guardado.
4. Os estados: vazio, erro, carregando, muito cheio, sem permissão.

Ela devolve a tela, e vocês conferem juntas: **o fluxo procura caso que sumiu, o design procura o que está sobrando**. Não coube limpo? Reorganize: agrupe, resuma, abra no lugar. Não corte o caso nem encolha a letra. Repita até os dois aprovarem.

Sem a `design-completo`, siga o mínimo: um assunto principal por tela, uma ação principal, detalhe só ao tocar, contraste medido e **nada com o visual padrão do Windows ou do navegador** (lista, alerta, dica, data).

### Fácil de achar e de entender
- A pessoa procura no lugar onde a coisa está: ação do cliente mora no cliente.
- Um nome por ação no sistema inteiro, com verbo: "Excluir ordem", não "OK" nem "Gerenciar".
- Em toda tela dá para responder: onde estou, o que faço agora, como volto.
- Botão desativado diz o que falta.

### Ajustes limpos
- **Poucas categorias com nomes do dia a dia** (Loja, Vendas, Estoque, Dados), as mais usadas primeiro. Sem "Geral", "Avançado" nem "Outros".
- **Cada categoria já mostra o valor atual** ("Até 12x, meta de R$ 15.000"), para achar e conferir sem entrar. No celular, lista e depois tela, com volta.
- **O controle combina com a resposta:** opções conhecidas, escolher; resposta livre, texto. Explicação curta embaixo, apenas quando ninguém adivinharia.
- **O título fica em cima da caixa**, parado, como os demais títulos. Rótulo dentro da caixa que sobe para a borda é só para formulário de preencher, não para ajuste que se altera. Sem exemplo dentro do campo, nos dois.
- Salva sozinho, diz o que salvou e oferece "Desfazer". Se o efeito não for óbvio, mostre uma prévia ali mesmo.
- **Todo ajuste muda algo de verdade.** Comece com um padrão bom e pergunte antes de criar mais um: a maioria precisaria mexer nisto?
- **Dados** é uma categoria: baixar backup (com a data do último), restaurar, trazer de outro sistema e, separado no fim, apagar tudo.
- **Restaurar e trazer** mostram antes o que vai mudar: quantos entram, quais têm problema e em que linha, o que já existe. Só grava depois do sim, e dá para desfazer.

### Sinais de que passou do ponto
Caminho principal com mais de 7 passos, mais de 3 decisões antes do primeiro resultado, ação frequente a mais de 2 toques ou qualquer possibilidade a mais de 3 toques do item. São alertas para investigar, não metas: um passo a mais que evita um erro caro vale a pena.

**Não corte** a conferência antes de pagar, publicar, enviar para muita gente ou apagar de vez.

### Menos estresse
O que a pesquisa sustenta:

- **Repetiu, sumiu.** A atenção a um aviso cai a cada repetição ([Vance, 2018](https://aisel.aisnet.org/misq/vol42/iss2/3)). Guarde a confirmação para o que é grave.
- **Interromper custa.** Quem é interrompido compensa com pressa e termina mais estressado ([Mark, 2008](https://www.ics.uci.edu/~gmark/chi08-mark.pdf)). Nada de janela no meio da tarefa por algo que pode esperar.
- **Frustração se repete, e experiência não protege** ([Hertzum e Hornbæk, 2023](https://doi.org/10.1145/3582432)). Conserte o tropeço em vez de treinar a pessoa.
- **O problema não é só a quantidade de opções.** Pesa mais quando são difíceis de comparar ou a pessoa não sabe o que quer ([Chernev, 2015](https://www.kellogg.northwestern.edu/academics-research/research/detail/2015/when-product-assortment-leads-to-choice-overload-a-conceptual/)). Agrupe, explique a diferença e recomende uma; não corte às cegas.

Na prática: a pessoa sempre sabe se deu certo, nunca precisa decorar, decide no ritmo dela e pode errar sem medo. Texto calmo, sem culpar. Sem urgência falsa, contagem para pressionar ou cor de alarme no que é normal.

## 4. Quando dá errado

Todo erro tem três partes: **o que causou**, **o que a pessoa lê** e **por onde ela volta**. Sem a terceira, é beco sem saída.

- **Vazio:** primeira vez sem nada, busca sem resultado. Diga o próximo passo.
- **Interrompeu:** fechou no meio, a internet caiu, a sessão venceu. O que foi digitado continua lá.
- **Repetiu:** clicou duas vezes e não pode criar dois.
- **Errou:** a mensagem explica como corrigir, no lugar do erro, sem apagar nada.
- **Mudou:** outra pessoa editou ou o item não existe mais.
- **Não pode:** diz quem pode ou como pedir.
- **Terminou:** mostra que deu certo e o que fazer agora.

### Os dados, do lado de quem usa
Este é o limite da skill com o desenvolvimento. Aqui se decide **o que a pessoa percebe**: se salvou, quando salvou, o que acontece sem internet, se o rascunho volta em outro aparelho, por quanto tempo o excluído fica guardado, quem vê o quê. Pergunte o que for regra do negócio e escreva como exigência ("rascunho sobrevive a fechar o navegador"). **Como** guardar (banco, cópia de segurança, permissões, sincronização) é do desenvolvimento, que precisa cumprir a lista. "Salvo" só aparece depois que salvou de verdade.

## 5. Percorra e tente quebrar

Escolha de 3 a 5 tarefas reais e faça cada uma até o fim, na tela, como quem nunca viu o sistema. Em cada passo: ela sabe o que fazer? Acha o botão? Entende que é aquele? Percebe que funcionou?

Repita a principal como **alguém com pressa e interrompido**, como **quem desconfia** (quanto custa? para onde vai meu dado?) e como **quem usa todo dia** e quer atalho.

Depois atrapalhe: clique no errado, volte, feche no meio, deixe vazio, clique duas vezes, use só o teclado, use o celular. **Faça ida e volta:** mude algo em uma tela, volte à anterior sem recarregar e veja se atualizou.

O que passa no teste comum costuma falhar aqui:
- Faça duas ações e desfaça a **primeira**. A segunda continua?
- Mude o dado que preencheu os outros. Sobrou informação de outra pessoa?
- Procure um item que mudou de lista.
- Feche com um campo errado. A pessoa ficou sabendo?
- Mude um ajuste e vá à tela que ele afeta. Mudou?
- Faça o backup falhar e tente apagar tudo. Restaure e compare com o que havia.
- Olhe a tela em 320 px. Texto encostado passa no teste automático e aparece na imagem.
- Faça cada caso da varredura até o fim, inclusive o valor quebrado e o valor a mais. As contas fecham?
- Enquanto usa, olhe os erros técnicos do navegador (console e rede). A tela pode parecer certa com o salvamento falhando.
- Abra toda lista, aviso e confirmação. Algum veio do navegador?
- Depois de cada ação, releia a tela. Algum texto ficou velho?

Por fim, **teste cada linha do mapa**. Existir o botão não basta: crie, edite, exclua e recupere, e veja o resultado. Use dados de teste. Em sistema no ar, não apague, pague nem envie nada real sem autorização.

Conte os toques e os campos digitados, antes e depois, do mesmo jeito nos dois.

**Veredito:**
- **Flui:** as tarefas terminam sem dúvida e o mapa está em 100%.
- **Tropeça:** termina, mas com dúvida, volta desnecessária ou possibilidade faltando.
- **Trava:** alguma tarefa importante não termina ou se perde algo.
- **Não verificado:** não deu para usar. Leitura de código ou de imagem não aprova fluxo.

## 6. Entregue

Curto, nesta ordem:

1. **Veredito** em uma frase.
2. **Caminho principal**, antes e depois, com toques e campos.
3. **Base:** o que a pesquisa mudou na decisão, com links.
4. **Mapa:** quantas possibilidades têm caminho, quais faltam e quais não se aplicam, com o motivo.
5. **O que já funciona** e deve ficar como está.
6. **Problemas**, do mais grave ao menor: o passo, o que acontece, a prova (imagem ou como repetir) e como resolver.
7. **O que não testou.**

Em fluxo novo, entregue o mapa em texto antes das telas, assim:

```
FLUXO: Abrir ordem de conserto
Chega por: botão Nova ordem, ficha do cliente
Objetivo: aparelho registrado e cliente com comprovante

1. Digitar telefone
   ? conhecido -> preenche o nome -> 2
   ? novo -> pede o nome -> 2
2. Escrever o que o cliente contou
3. Criar ordem
   ! sem internet: "Guardamos aqui. Tentar de novo" -> 3
   Fim: ordem aparece na lista, com "Imprimir comprovante"
   ~ fechou no meio -> continua de onde parou

À vista: criar, avançar etapa | Um toque: ver, editar, voltar etapa, imprimir, excluir | Guardado: entregues, excluídas
```

**Já existe?** Proponha em ondas: primeiro o que trava ou falta, depois o que encurta, por fim o que reorganiza. Mudar um hábito de quem já usa só com aprovação. Depois de aplicar, percorra de novo.

## Fixo

- Nenhuma possibilidade é removida para a tela ficar mais limpa. Ela muda de camada.
- Tudo o que se cria pode ser visto, corrigido e retirado, ou existe um motivo dito.
- Toda tela tem saída, e todo erro tem volta.
- Ação sem volta exige segurar e depois confirmar, dizendo o que será perdido, com alternativa para quem não consegue segurar.
- Apagar tudo só depois de um backup pronto.
- Total nunca aparece sem mostrar do que é feito, e dá para agir em uma parte dele.
- Nada com o visual padrão do sistema ou do navegador, fora o que ele não deixa trocar.
- Onde houver "⋯", o botão direito abre o mesmo menu.
- O que a pessoa digitou não se perde, e o que o sistema fez sozinho aparece e tem volta.
- Sair, cancelar e excluir são tão fáceis de achar quanto entrar e comprar.
- Tudo funciona por teclado e no celular.
- Pergunta tem uma recomendada, duas alternativas e espaço para escrever.
- Sem percorrer, não se aprova. Nada de número, teste ou estudo inventado.

*Texto original. Ideias estudadas em ux-audit (jezweb, VladPolyakov-art e EliaAlberti), journey (Intent), user-flow-mapper (SkillMedev), ux-audit-walkthrough (AIPex) e neo-user-journey.*
