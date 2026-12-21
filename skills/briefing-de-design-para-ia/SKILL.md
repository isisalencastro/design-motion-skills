---
name: briefing-de-design-para-ia
description: Montar o pedido de uma tela, componente ou animação para um agente de IA (Claude Code, Figma, gerador de imagem) de forma que o resultado saia no padrão do projeto e não no padrão do modelo. Usar ao delegar design ou motion.
---

# Briefing de design para IA

O modelo preenche o que você não diz com a média da internet. Quanto mais o pedido diz
"o que já está decidido", menos slop volta.

## Estrutura do briefing

1. **Contexto em uma linha:** o que é a tela e quem usa.
2. **Leia antes:** os arquivos de contrato (DESIGN.md, tokens, componente parecido que já existe).
3. **Objetivo da tela:** convencer, comparar, agir ou consultar. Define quanta decoração cabe.
4. **Regras do contrato que não podem mudar:** cor, fonte, limite de destaque, proibidos.
5. **Referência:** link ou captura, dizendo exatamente o que copiar dela (o ritmo, a entrada do título)
   e o que não copiar (a paleta, o peso).
6. **Escopo:** acabamento ou criação? "Não acrescente efeito novo, melhore o que existe" muda tudo.
7. **Regras duras:** acessibilidade, peso, build, o que não pode regredir.
8. **Prova obrigatória:** que números e capturas devem voltar (ver `revisao-antes-de-entregar`).
9. **Entrega:** onde salvar, em que branch, o que NÃO fazer (merge, deploy, publicar).

## Dicas

- Peça medidas, não adjetivos: "28px em 0.7s com ease de saída" em vez de "suave e elegante".
- Ao trazer motion de uma referência, peça que o agente meça a referência primeiro e liste o que ficou de fora.
- Peça o relatório com o que ficou de propósito como estava. Isso mostra julgamento, não só execução.
- Uma tela por vez. Pedido com cinco telas volta com cinco telas medianas.
