# design-completo

Uma skill em português que orienta o Claude, e outros agentes que leem `SKILL.md`, a criar, revisar e melhorar o design de sites, sistemas e apps.

![Tela de venda feita com a skill, com as parcelas abertas](imagens/loja-venda.png)

## O que ela faz

- **Pergunta antes.** Mostra 3 direções criadas para o projeto, e você também pode descrever a sua.
- **Serve para site novo e para site que já existe.** No segundo caso, analisa, separa o que preservar e propõe melhorias em ondas.
- **Pensa na praticidade.** Escolhe o controle que pede menos toques, menos precisão e menos memória.
- **Deixa os campos limpos.** Sem exemplos dentro da caixa, com o rótulo que sobe até a borda.
- **Cuida do movimento.** Transições pequenas e fluidas, sem nada que "teleporte".
- **Revisa antes de entregar.** Heurísticas de Nielsen, Leis de UX, contraste, teclado e celular.

São orientações, não um modelo pronto: o que você pedir vale mais que as sugestões dela.

## Instalar

```bash
npx skills add GarciaFerreiraLucas/design-completo
```

Ou copie a pasta `skills/design-completo` para `~/.claude/skills/`.

## Usar

```text
Use a design-completo e crie o sistema da minha loja.
```

```text
Revise o design do meu site com a design-completo. Não edite nada ainda.
```

## Exemplos

Baixe o repositório e abra no navegador:

- [`exemplos/loja/index.html`](exemplos/loja/index.html): sistema de uma loja de celulares fictícia, com venda, estoque e consertos. Todos os dados são de exemplo.
- [`exemplos/campos.html`](exemplos/campos.html): formulário com campos limpos e rótulo que sobe.

## Créditos

Texto original. O método de perguntas foi inspirado na [grill-me](https://github.com/mattpocock/skills), de Matt Pocock. As ideias de design partiram do estudo de [Impeccable](https://github.com/pbakaus/impeccable), [Hallmark](https://github.com/Nutlope/hallmark), [apple-skills](https://github.com/al1h3n/apple-skills), [apple-design-skill](https://github.com/dickwu/apple-design-skill), [refactoring-ui-skill](https://github.com/jaywilburn/refactoring-ui-skill), [make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) e [Carbon](https://carbondesignsystem.com/), da IBM.

Projeto independente, sem vínculo com Apple, IBM ou Anthropic.

## Licença

[MIT](LICENSE)
