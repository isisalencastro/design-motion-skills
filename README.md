# Pack de design e motion

Skills genéricas de design de interface e motion design, prontas para usar com o Claude Code
(ou qualquer agente que leia `SKILL.md`). Feito só com conceitos e material público: sem marca,
sem cliente, sem dado pessoal.

## Como usar

1. Copie as pastas de `skills/` para `~/.claude/skills/` (pessoal) ou `.claude/skills/` (dentro de um projeto).
2. Copie `templates/DESIGN.md` para a pasta `docs/` do projeto e preencha com a marca do projeto.
3. Copie `templates/motion.tokens.js` para o código e ajuste os números ali, num lugar só.

## O que tem

| Skill | Para que serve |
|---|---|
| `design-system-contrato` | Escrever o DESIGN.md como contrato: tokens, regras, o que é proibido |
| `anti-slop-visual` | Tirar a "cara de feito por IA" de telas e textos |
| `linguagem-de-motion` | Definir envelope de movimento: duração, easing, stagger, o que pode e o que não pode |
| `motion-acessivel-e-leve` | Movimento que respeita `prefers-reduced-motion`, não esconde conteúdo e cabe no peso |
| `revisao-antes-de-entregar` | Checklist de entrega com prova medida (larguras, contraste, peso, tempo real) |
| `briefing-de-design-para-ia` | Como pedir uma tela ou animação para um agente sem receber o padrão do modelo |

`REPOSITORIOS.md` lista repositórios e referências públicas para estudar, em ordem de rota.

## Regra do pack

O pack só leva conceito para dentro do projeto. Nada do projeto volta para o pack.
