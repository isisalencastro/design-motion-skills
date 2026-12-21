---
name: linguagem-de-motion
description: Definir e aplicar a linguagem de movimento de uma interface (entrada, revelação ao rolar, hover, troca de página, scrub) com tokens de duração, easing e stagger. Usar ao animar uma tela, ao portar motion de uma referência ou ao refinar animações que parecem lentas, bruscas ou exageradas.
---

# Linguagem de motion

Movimento bom é quase invisível: orienta o olho, confirma a ação e some. Cada efeito grande
precisa contar algo do conteúdo. Efeito que só enfeita sai.

## Envelope (ponto de partida para produto sério)

| Token | Valor de partida | Observação |
|---|---|---|
| Deslocamento de entrada | 16 a 28px | Acima de ~40px começa a parecer site de agência |
| Duração | 0.4s a 0.8s | Micro-interação 0.15 a 0.3s |
| Ease de saída | `cubic-bezier(0.22, 1, 0.36, 1)` | Família "expo/quint out": rápido no começo, assenta suave |
| Ease de transição (entra e sai) | `cubic-bezier(0.76, 0, 0.24, 1)` | Para painéis e trocas de página |
| Stagger entre irmãos | 0.05 a 0.06s | Com 0.1s, 4 cards já passam de 1s e a cascata parece travada |
| Gatilho de revelação | elemento a 85% da altura da tela | Uma vez só: reler não apaga |
| Hover de card | subir até 6px em 0.4s | Só em card que é link inteiro |
| Menu no celular | opacidade + 8px em 0.25s | Nunca animar altura |

## Padrões que funcionam

- **Revelação ao rolar:** `opacity` + `translateY`, uma vez, com IntersectionObserver.
- **Título com máscara por palavra:** só em título, nunca em texto corrido. Teto no atraso somado
  (ex.: a última palavra começa no máximo 0.3s depois da primeira), senão a pessoa já está lendo.
  Confira se a máscara não corta acento nem descendente em 360 e 390px.
- **Troca de página com painéis:** a rota deve trocar em menos de ~0.5s. Meça; se parecer espera, corte.
- **Scrub (movimento preso à rolagem):** só onde a rolagem conta uma história (linha de processo,
  frase que acende). O progresso só avança. Suavize com mola leve (ex.: stiffness 140, damping 30).
- **Botão magnético e luz que segue o cursor:** são os mais fáceis de exagerar. Só com mouse, poucos px.
- **Animação contínua:** no máximo uma por página, pausada fora da tela e com a aba em segundo plano.

## Proibidos (padrão)

- Mola exagerada (quicando), elemento entrando girando ou escalando muito.
- Parallax (velocidades diferentes do conteúdo). Scrub não é parallax.
- Animação infinita fora de um lugar justificado.
- Tela de carregamento decorativa, cursor customizado, rolagem que briga com o dedo.
- Animação que segura a leitura: nada entra depois de a pessoa ter começado a ler.

## Intensidade por tela

Tela de convencer aceita mais movimento. Tela de comparar, médio. Tela de agir (formulário, checkout,
configuração) pede quase nenhum.

## Fonte única

Todos os números num arquivo (`templates/motion.tokens.js`) espelhando o DESIGN.md.
Ajustou um valor? Anote o antes, o depois e a medida que justificou.
