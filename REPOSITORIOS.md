# Repositórios e referências (em ordem de rota)

Uma coisa por vez, de cima para baixo. Todos públicos.

## 1. Tokens e contrato de design
1. `google-labs-code/design.md`: spec DESIGN.md com CLI que valida contraste e exporta para Tailwind e DTCG.
2. `design-tokens/community-group`: padrão W3C de tokens (DTCG), o formato que as ferramentas estão adotando.
3. `style-dictionary/style-dictionary`: transforma um arquivo de tokens em CSS, JS, iOS e Android.
4. `tokens-studio/figma-plugin`: leva os tokens do Figma para o código (e volta).

## 2. Componentes acessíveis
5. `radix-ui/primitives`: componentes sem estilo, com teclado e leitor de tela resolvidos.
6. `shadcn-ui/ui`: componentes prontos em cima do Radix e Tailwind, copiados para o seu projeto (você é dono do código).

## 3. Motion em CSS e JS
7. `argyleink/open-props`: variáveis CSS prontas, incluindo curvas de easing e animações.
8. `formkit/auto-animate`: animação de lista (entrar, sair, reordenar) com uma linha.
9. `motiondivision/motion`: Motion (antigo Framer Motion), padrão em React; tem também versão para JS puro.
10. `greensock/GSAP`: linha do tempo e ScrollTrigger para motion mais elaborado (scrub, sequências).
11. `darkroomengineering/lenis`: rolagem suave leve, que não quebra âncora nem teclado se bem configurada.
12. `pmndrs/react-spring`: animação por física (mola), quando o movimento precisa reagir ao gesto.

## 4. Animação feita por designer
13. `airbnb/lottie-web`: roda no site a animação exportada do After Effects.
14. `rive-app/rive-wasm`: animação interativa com estados (hover, clique) feita no editor Rive.

## 5. Medir e provar
15. `microsoft/playwright`: abrir a página de verdade, medir tempo de animação, testar com `reducedMotion: 'reduce'`.
16. `dequelabs/axe-core`: teste automático de acessibilidade (contraste, nome acessível).
17. `GoogleChrome/lighthouse`: desempenho, acessibilidade e Core Web Vitals.

## 6. Skills prontas para agente
18. `anthropics/skills`: skills oficiais da Anthropic. Para design, olhar `frontend-design`, `canvas-design`,
    `theme-factory` e `algorithmic-art`.

## Guias públicos de motion (leitura)
- Material Design 3, seção Motion (m3.material.io): durações e curvas por tipo de transição.
- IBM Carbon Design System, seção Motion (carbondesignsystem.com): "produtivo" vs "expressivo".
- web.dev, artigos "prefers-reduced-motion" e "Animations and performance".
- MDN, `prefers-reduced-motion` e `IntersectionObserver`.

> Os nomes acima são de repositórios públicos conhecidos; confira o link antes de instalar, porque
> projeto às vezes muda de dono ou de nome.
