# Design and motion skills

Six interface design and motion skills for Claude Code, or any agent that reads `SKILL.md`. They are generic: no brand, no client and no personal data. The skills are written in Portuguese.

| Skill | What it is for |
| --- | --- |
| `design-system-contrato` | Write DESIGN.md as a contract: tokens, rules and what is not allowed |
| `anti-slop-visual` | Remove the "made by AI" look from screens and text |
| `linguagem-de-motion` | Define how things move: duration, easing, stagger and limits |
| `motion-acessivel-e-leve` | Motion that respects `prefers-reduced-motion`, hides no content and stays light |
| `revisao-antes-de-entregar` | Delivery checklist with measured proof: widths, contrast, weight and load time |
| `briefing-de-design-para-ia` | How to ask an agent for a screen without getting the model's default look |

## Use

1. Copy the folders in `skills/` to `~/.claude/skills/`, or to `.claude/skills/` inside a project.
2. Copy `templates/DESIGN.md` to the project's `docs/` folder and fill it in.
3. Copy `templates/motion.tokens.js` to the code and adjust the numbers there.

[REPOSITORIOS.md](REPOSITORIOS.md) lists public repositories and references to study.

[MIT](LICENSE)
