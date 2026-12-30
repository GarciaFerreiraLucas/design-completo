# design-completo

Uma skill em português que orienta o Claude Code, o Codex e o Antigravity a criar, revisar e melhorar o design de sites, sistemas e apps.

![Tela de venda feita com a skill, com as parcelas abertas](imagens/loja-venda.png)

**[Instalar](#instalar)** · **[Comparativos](#comparativos)** · **[Exemplos](#exemplos)**

## O que ela faz

- **Pergunta antes.** Mostra 3 direções criadas para o projeto, e você também pode descrever a sua.
- **Serve para site novo e para site que já existe.** No segundo caso, analisa, separa o que preservar e propõe melhorias em ondas.
- **Pensa na praticidade.** Escolhe o controle que pede menos toques, menos precisão e menos memória.
- **Deixa os campos limpos.** Sem exemplos dentro da caixa, com o rótulo que sobe até a borda.
- **Cuida do movimento.** Transições pequenas e fluidas, sem nada que "teleporte".
- **Revisa antes de entregar.** Heurísticas de Nielsen, Leis de UX, contraste, teclado e celular.

São orientações, não um modelo pronto: o que você pedir vale mais que as sugestões dela.

## Instalar

Precisa do [Node.js](https://nodejs.org/). Rode no terminal o comando do programa que você usa:

**Claude Code**

```bash
npx skills add GarciaFerreiraLucas/design-completo -g -a claude-code
```

**Codex**

```bash
npx skills add GarciaFerreiraLucas/design-completo -g -a codex
```

**Antigravity**

```bash
npx skills add GarciaFerreiraLucas/design-completo -g -a antigravity
```

**Os três de uma vez**

```bash
npx skills add GarciaFerreiraLucas/design-completo -g -a claude-code codex antigravity
```

O `-g` deixa a skill disponível em todos os seus projetos. Sem ele, ela fica só na pasta atual. Se o programa já estava aberto, abra de novo.

<details>
<summary>Instalar sem o terminal</summary>

Baixe o repositório e copie a pasta `skills/design-completo` para:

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
| Claude Code | `/design-completo` |
| Codex | `$design-completo` |
| Antigravity | `/design-completo` |

```text
Use a design-completo e crie o sistema da minha loja.
```

```text
Revise o design do meu site com a design-completo. Não edite nada ainda.
```

## Comparativos

### Controle prático

![À esquerda, uma barra de arrastar para escolher as parcelas. À direita, as 12 opções com o valor de cada parcela.](imagens/antes-depois-parcelas.png)

A tela de exemplo antes e depois da regra de praticidade da skill: valor exato não depende de arrastar.

### Campo limpo

![À esquerda, campos com exemplos dentro e sem rótulo depois de preenchidos. À direita, campos com o rótulo na borda.](imagens/comparativo-campos.png)

### Cantos que se encaixam

![À esquerda, três caixas com o mesmo raio e espaço irregular nas curvas. À direita, raios calculados e espaço uniforme.](imagens/comparativo-cantos.png)

Raio de dentro = raio de fora − espaço entre eles.

As imagens foram montadas para mostrar as regras da skill. Não são uma comparação com outras skills.

## Exemplos

Baixe o repositório e abra no navegador:

- [`exemplos/loja/index.html`](exemplos/loja/index.html): sistema de uma loja de celulares fictícia, com venda, estoque e consertos. Todos os dados são de exemplo.
- [`exemplos/campos.html`](exemplos/campos.html): formulário com campos limpos e rótulo que sobe.

## Créditos

Texto original. O método de perguntas foi inspirado na [grill-me](https://github.com/mattpocock/skills), de Matt Pocock. As ideias de design partiram do estudo de [Impeccable](https://github.com/pbakaus/impeccable), [Hallmark](https://github.com/Nutlope/hallmark), [apple-skills](https://github.com/al1h3n/apple-skills), [apple-design-skill](https://github.com/dickwu/apple-design-skill), [refactoring-ui-skill](https://github.com/jaywilburn/refactoring-ui-skill), [make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) e [Carbon](https://carbondesignsystem.com/), da IBM.

Projeto independente, sem vínculo com Apple, IBM, Anthropic, OpenAI ou Google.

## Licença

[MIT](LICENSE)
