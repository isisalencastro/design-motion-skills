# DESIGN.md: <nome do projeto> (v1)

> Fonte da verdade do visual. Divergência entre código e este arquivo é bug. Data da versão: <dd/mm/aaaa>.

## Marca
<O que a interface precisa transmitir, em uma linha.>

## Color tokens
```yaml
cores:
  primaria: "#______"   # onde pode aparecer
  acao: "#______"       # só em CTA, no máximo 2 destaques por tela
  fundo: "#______"
  texto: "#______"
  texto_suave: "#______"
  borda: "#______"
tema_padrao: claro | escuro | segue o sistema
```

## Typography tokens
```yaml
tipografia:
  titulo: <família>, peso, Sentence case
  corpo: <família>
  escala: [h1, h2, h3, corpo, legenda]  # em rem
  altura_de_linha: { titulo: 1.1, corpo: 1.5 }
```

## Layout tokens
```yaml
layout:
  espaco_base: 8px
  raio: { caixa: 24px, botao: 8px, campo: 8px }
  largura_maxima: 1200px
  alvo_minimo: 44px
```

## Motion tokens
```yaml
motion:
  deslocamento: 24px
  duracao: 0.4s a 0.8s
  ease_saida: [0.22, 1, 0.36, 1]
  ease_transicao: [0.76, 0, 0.24, 1]
  stagger: 0.06
  revelacao: gatilho 85%, uma vez só
  hover_card: -6px em 0.4s, só em card que é link
  proibido: [mola exagerada, parallax, animação infinita, entrada girando, animação que segura leitura]
  acessibilidade: prefers-reduced-motion em CSS e JS
```
Números espelhados em `motion.tokens.js`.

## Component rules
- Botão primário:
- Botão secundário:
- Campo de formulário:
- Card:
- Navegação:

## Surfaces
| Tela | Tipo (convencer, comparar, agir, consultar) | Intensidade de motion |
|---|---|---|

## Proibidos
-

## Checklist de entrega
1. Tokens conferidos
2. Anti-slop rodado
3. Larguras 360, 390, 768, 1024, 1440
4. Contraste AA e foco visível
5. Redução de movimento: zero escondido
6. Peso antes e depois
7. Build passa

## Histórico de decisões
| Data | Decisão | Motivo |
|---|---|---|
