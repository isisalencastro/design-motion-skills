---
name: revisao-antes-de-entregar
description: Checklist de entrega de tela ou animação com prova medida, não estimada. Usar antes de abrir pull request, publicar ou mostrar uma interface para alguém.
---

# Revisão antes de entregar

Entrega vem com prova. "Ficou bom" não é prova; número e captura são.

## Checklist

1. **Contrato:** abrir o DESIGN.md ao lado e conferir item por item (cor, tipografia, componentes, proibidos).
2. **Anti-slop:** rodar a skill `anti-slop-visual`.
3. **Larguras:** 360, 390, 768, 1024 e 1440. Em cada uma: sem rolagem horizontal, título sem palavra solta
   na última linha, botão com alvo de 44px, grade vira 1 coluna sem card espremido.
4. **Temas:** se houver claro e escuro, capturar os dois.
5. **Acessibilidade:** contraste WCAG AA (4.5:1 texto, 3:1 texto grande e ícone), foco visível,
   nome acessível em botão e link, navegação por teclado. Ferramenta: axe-core ou Lighthouse.
6. **Movimento medido em execução:** abrir no navegador com Playwright e capturar o tempo real de uma
   revelação e de uma troca de página. Não estimar de cabeça.
7. **Redução de movimento ligada:** contar elementos com texto visíveis e escondidos. Escondidos tem que ser zero.
8. **Peso:** tamanho em gzip antes e depois.
9. **Build** passa sem erro.

## Relatório curto

- O que mudou (até 10 linhas).
- Os números da prova.
- O que ficou de propósito como estava, e por quê.

## Snippet Playwright para medir

```js
// npx playwright test medir.spec.js
import { test } from '@playwright/test';
test('mede revelação', async ({ page }) => {
  await page.goto('http://localhost:5173');
  const ms = await page.evaluate(() => new Promise((ok) => {
    const el = document.querySelector('[data-revelar]:not(.revelado)');
    const t0 = performance.now();
    el.addEventListener('transitionend', () => ok(performance.now() - t0), { once: true });
    el.scrollIntoView();
  }));
  console.log('revelação:', Math.round(ms), 'ms');
});
test('redução de movimento', async ({ browser }) => {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  await page.goto('http://localhost:5173');
  const escondidos = await page.$$eval('body *', (els) => els.filter((e) =>
    e.textContent.trim() && getComputedStyle(e).opacity === '0').length);
  console.log('escondidos com redução:', escondidos);
});
```
