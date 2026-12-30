![design-completo: um design que não serviria para o seu concorrente](imagens/capa.png)

# design-completo

**Troque o logo do seu site pelo do concorrente. Se ficou igual, ainda não está pronto.**

A design-completo é uma skill em português para o Claude Code, o Codex e o Antigravity. Ela pergunta o que você quer, cria ou melhora o design e revisa tudo antes de entregar.

```bash
npx skills add GarciaFerreiraLucas/design-completo
```

**[Instalar no seu programa](#instalar)** · **[fluxo-completo](#fluxo-completo-a-parceira)** · **[Ver a diferença](#veja-a-diferença)** · **[Exemplos](#exemplos)**

## Por que mais uma skill de design?

Existem skills de design muito boas. Estudamos sete projetos, mais o Carbon, da IBM, e percebemos o mesmo em quase todos: cada um é forte em uma parte. Um cuida do acabamento, outro do movimento, outro das regras visuais. Para ter tudo, você instala várias, e uma pode contradizer a outra.

**A design-completo junta o caminho inteiro em um arquivo só, em português:** pergunta, direção, criação, praticidade, movimento e revisão.

## Os problemas que ela resolve

| Você já passou por isso? | O que ela faz |
| --- | --- |
| O site saiu com cara de IA: gradiente roxo e três cards iguais. | Cria 3 direções a partir do seu negócio e procura esses clichês na revisão. |
| A IA saiu fazendo sem perguntar nada. | Pergunta primeiro. Você escolhe uma direção, mistura ou descreve a sua. |
| Ficou bonito, mas ruim de usar. | Conta os toques e troca o controle que atrapalha. A praticidade vence. |
| O formulário veio cheio de "Ex.: João". | Deixa os campos limpos, com o nome sempre visível. |
| Menus e textos aparecem do nada. | Faz movimentos pequenos e fluidos, que mostram o caminho. |
| O site já existe, e a IA quer refazer tudo. | Separa o que preservar e melhora por partes. Mudança grande, só com a sua aprovação. |
| Entregou sem conferir. | Revisa celular, teclado, contraste, 10 heurísticas de Nielsen e Leis de UX. |

## fluxo-completo, a parceira

**Diminua passos, nunca possibilidades.** A design-completo cuida de cada tela. A fluxo-completo cuida do caminho entre elas: o que a pessoa precisa conseguir fazer, em quantos toques e o que acontece quando algo dá errado.

| Você já passou por isso? | O que ela faz |
| --- | --- |
| Dá para cadastrar, mas não para editar, excluir ou recuperar. | Confere 12 possibilidades para cada coisa do sistema. |
| O cliente deve R$ 1.910, e a tela só deixa receber tudo. | Abre o total: só o atrasado, uma venda, uma parcela ou outro valor. |
| Tudo pede "Tem certeza?". | "Desfazer" no que é leve. Segurar e confirmar só no que é grave. |
| Para caber tudo, a tela ficou cheia. | O comum fica à vista, e o resto, a um toque, com nome claro. |
| "Parece que está funcionando." | Usa o sistema de verdade, tenta quebrar e diz se flui, tropeça ou trava. |

Ela pesquisa antes de recomendar e pergunta sempre com uma opção recomendada, duas alternativas e espaço para a sua.

**Juntas:** o fluxo lista os casos, o design monta a tela, e as duas conferem se nada sumiu e se nada está sobrando.

## Veja a diferença

### Escolher, em vez de arrastar

![À esquerda, uma barra de arrastar para escolher as parcelas. À direita, as 12 opções com o valor de cada parcela.](imagens/antes-depois-parcelas.png)

Escolher parcelas arrastando uma barra é bonito e lento. Com as opções abertas, o cliente vê quanto paga em cada uma.

### Campos que não poluem

![À esquerda, campos com exemplos dentro e sem rótulo depois de preenchidos. À direita, campos com o rótulo na borda.](imagens/comparativo-campos.png)

### Cantos que se encaixam

![À esquerda, três caixas com o mesmo raio e espaço irregular nas curvas. À direita, raios calculados e espaço uniforme.](imagens/comparativo-cantos.png)

Raio de dentro = raio de fora − espaço entre eles.

As imagens foram montadas para mostrar as regras da skill. Não são uma comparação com outras skills.

## Como funciona

1. **Pergunta.** Só o que falta saber, com opções prontas e espaço para escrever a sua.
2. **Mostra 3 direções.** Diferentes de verdade, criadas para o seu projeto, com a recomendação dela.
3. **Cria ou melhora.** Site, sistema ou app, novo ou já existente.
4. **Revisa.** Usa a tela até o fim, corrige e conta o que não conseguiu verificar.

Ela orienta, não impõe um modelo: **o gosto é seu**. Contraste, teclado e celular ela não negocia.

## Instalar

Precisa do [Node.js](https://nodejs.org/). Rode no terminal o comando do programa que você usa:

**Claude Code**

```bash
npx skills add GarciaFerreiraLucas/design-completo -s '*' -g -a claude-code
```

**Codex**

```bash
npx skills add GarciaFerreiraLucas/design-completo -s '*' -g -a codex
```

**Antigravity**

```bash
npx skills add GarciaFerreiraLucas/design-completo -s '*' -g -a antigravity
```

**Os três de uma vez**

```bash
npx skills add GarciaFerreiraLucas/design-completo -s '*' -g -a claude-code codex antigravity
```

Os comandos instalam as duas skills. Para instalar só uma, troque `'*'` por `design-completo` ou `fluxo-completo`. O `-g` deixa tudo disponível em todos os seus projetos. Sem ele, ela fica só na pasta atual. Se o programa já estava aberto, abra de novo.

<details>
<summary>Instalar sem o terminal</summary>

Baixe o repositório e copie as pastas de dentro de `skills` para:

| Programa | Pasta |
| --- | --- |
| Claude Code | `~/.claude/skills/` |
| Codex | `~/.agents/skills/` |
| Antigravity | `~/.gemini/config/skills/` |

</details>

## Usar

Peça normalmente, ou chame pelo nome:

| Programa | Como chamar |
| --- | --- |
| Claude Code | `/design-completo` ou `/fluxo-completo` |
| Codex | `$design-completo` ou `$fluxo-completo` |
| Antigravity | `/design-completo` ou `/fluxo-completo` |

Para começar, copie um destes pedidos:

```text
Use a design-completo e crie o sistema da minha loja.
```

```text
Revise o design do meu site com a design-completo. Não edite nada ainda.
```

```text
Use a fluxo-completo no cadastro do meu sistema: o que falta e o que dá para encurtar?
```

## Exemplos

![Sistema de loja criado como exemplo da skill](imagens/loja-venda.png)

Baixe o repositório e abra no navegador:

- [`exemplos/loja/index.html`](exemplos/loja/index.html): sistema de uma loja de celulares fictícia, com venda, estoque e consertos. Todos os dados são de exemplo.
- [`exemplos/campos.html`](exemplos/campos.html): formulário com campos limpos e rótulo que sobe.

## Dúvidas

**Preciso entender de design?** Não. Ela explica as opções e diz qual escolheria.

**Vai mudar meu site inteiro?** Não sem você aprovar. Também dá para pedir só a revisão, sem editar nada.

**Posso usar com outras skills?** Pode. A design-completo e a fluxo-completo foram feitas para andar juntas. Com outras skills de design, prefira uma por vez, para uma não contradizer a outra.

**É grátis?** Sim, com licença MIT. Você pode usar, mudar e compartilhar.

Gostou? Deixe uma ⭐ e ajude outras pessoas a encontrar. Achou um problema? [Conte aqui](https://github.com/GarciaFerreiraLucas/design-completo/issues).

## Créditos

Texto original. O método de perguntas foi inspirado na [grill-me](https://github.com/mattpocock/skills), de Matt Pocock. As ideias de design partiram do estudo de [Impeccable](https://github.com/pbakaus/impeccable), [Hallmark](https://github.com/Nutlope/hallmark), [apple-skills](https://github.com/al1h3n/apple-skills), [apple-design-skill](https://github.com/dickwu/apple-design-skill), [refactoring-ui-skill](https://github.com/jaywilburn/refactoring-ui-skill), [make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) e [Carbon](https://carbondesignsystem.com/), da IBM.

A fluxo-completo partiu do estudo de ux-audit ([jezweb](https://github.com/jezweb/claude-skills), [VladPolyakov-art](https://github.com/VladPolyakov-art/ux-audit) e [EliaAlberti](https://github.com/EliaAlberti/ux-audit-skill)), [journey](https://github.com/ghaida/intent), [user-flow-mapper](https://github.com/SkillMedev/skills), [ux-audit-walkthrough](https://github.com/AIPexStudio/AIPex) e [neo-user-journey](https://github.com/Cornjebus/neo-user-journey).

Projeto independente, sem vínculo com Apple, IBM, Anthropic, OpenAI ou Google.

## Licença

[MIT](LICENSE)
