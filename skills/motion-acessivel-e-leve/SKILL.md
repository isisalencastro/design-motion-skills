---
name: motion-acessivel-e-leve
description: Garantir que o movimento de uma interface respeita acessibilidade (prefers-reduced-motion, foco, teclado) e desempenho (peso, quadros, Core Web Vitals). Usar sempre que adicionar ou revisar animação em código web.
---

# Motion acessível e leve

## Regras duras

1. **`prefers-reduced-motion` manda, em CSS e em JS.** Com redução pedida: conteúdo estático e completo,
   sem rolagem suave, sem painel de troca de página, sem animação contínua.
2. **O conteúdo nunca depende do movimento para aparecer.** O estado "escondido antes de revelar" só vale
   quando uma classe no `<html>` (ex.: `js-motion`) foi posta pelo script. Sem JS, tudo visível.
3. **Revelar com `transform` e `opacity`.** Nunca `display: none` nem `visibility: hidden` para animar.
4. **Painel de transição só existe no DOM durante a transição** e não captura foco.
5. **Rolagem suave não quebra âncora, teclado nem botão voltar.** Teste os três.
6. **Texto que espera a rolagem com opacidade baixa** precisa passar no contraste mesmo apagado (3:1 em texto grande).

## Código base

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
}
.js-motion [data-revelar] { opacity: 0; transform: translateY(var(--mov-y, 24px)); }
.js-motion [data-revelar].revelado {
  opacity: 1; transform: none;
  transition: opacity var(--mov-dur, .7s) var(--mov-ease), transform var(--mov-dur, .7s) var(--mov-ease);
}
```

```js
const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduzir && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js-motion');
  const obs = new IntersectionObserver((itens) => itens.forEach((i) => {
    if (i.isIntersecting) { i.target.classList.add('revelado'); obs.unobserve(i.target); }
  }), { rootMargin: '0px 0px -15% 0px', threshold: 0.1 });
  document.querySelectorAll('[data-revelar]').forEach((el) => obs.observe(el));
}
```

Em página curta, revele o que estiver pendente quando o documento não puder mais rolar,
senão o último bloco fica invisível para quem nunca rola.

## Desempenho

- Defina um teto de peso (ex.: +120KB gzip) e meça antes e depois. Use a folga para qualidade, não para efeito novo.
- Biblioteca grande (WebGL, 3D) só se o efeito justificar o peso.
- Canvas contínuo: 30 quadros por segundo basta para fundo, resolução limitada no celular,
  laço parado quando nada muda, fora da tela e com a aba oculta.
- Evite animar `width`, `height`, `top`, `left`, `filter` pesado em lista longa.
- Eventos de scroll com `passive: true` e `requestAnimationFrame`.
