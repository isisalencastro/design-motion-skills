---
name: design-system-contrato
description: Escrever e manter o DESIGN.md do projeto como contrato de design (tokens de cor, tipografia, espaço, motion e componentes). Usar ao começar uma interface, ao portar um estilo de referência ou quando o código e o visual começarem a divergir.
---

# DESIGN.md como contrato

O DESIGN.md é a fonte da verdade do visual. O código segue o arquivo. Divergência é bug:
ou corrige o código, ou muda o contrato de propósito e anota a data e o motivo.

## Estrutura mínima

1. **Marca:** em uma linha, o que a interface precisa transmitir (ex.: confiança, rapidez, calma).
2. **Tokens de cor:** poucos, com nome de função (`primaria`, `acao`, `fundo`, `texto`, `borda`), não de cor.
   Diga onde cada um pode aparecer. Ex.: "cor de ação só em CTA, no máximo 2 destaques por tela".
3. **Tokens de tipografia:** família de título, família de corpo, escala (h1 a legenda), altura de linha.
4. **Layout:** grade, espaçamentos (múltiplos de 4 ou 8), raios. Raio grande em caixa, raio menor em botão
   e campo: se tudo arredondar igual, o CTA perde peso.
5. **Motion tokens:** ver a skill `linguagem-de-motion`.
6. **Componentes:** botão primário, secundário, campo, card, navegação, com estados (hover, foco, erro, desabilitado).
7. **Superfícies:** que tipo de tela é cada uma (convencer, comparar, agir, consultar) e quanta decoração aceita.
8. **Proibidos:** lista explícita do que não entra. É a parte que mais protege o visual.
9. **Checklist de entrega:** itens conferíveis, um por linha.

## Regras

- Um número vive em um lugar só. Token no DESIGN.md, espelho num arquivo de código (`motion.tokens.js`,
  `tokens.css`, `tailwind.config`). Se divergir, o doc manda.
- Cada regra precisa ser conferível. "Moderno e limpo" não é regra. "Título em Sentence case, sem emoji" é.
- Ao portar uma referência: meça a referência (duração, deslocamento, ease), escreva o que veio,
  o que ficou de fora e por quê. Isso evita que alguém traga de volta o que foi cortado.
- Versione o arquivo (v1, v2...) e anote a data de cada decisão grande.
- Formato aberto para tokens legíveis por agente: spec DESIGN.md do Google (`google-labs-code/design.md`),
  que tem CLI para validar contraste e exportar para Tailwind ou DTCG.

Modelo pronto em `templates/DESIGN.md`.
