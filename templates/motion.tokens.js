// Tokens de movimento: fonte única dos números. Espelho do DESIGN.md (seção Motion tokens).
// Mudou um valor? Mude só aqui e anote no DESIGN.md o antes, o depois e a medida.

export const EASE = [0.22, 1, 0.36, 1];
export const EASE_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)';
export const EASE_TRANSICAO = 'cubic-bezier(0.76, 0, 0.24, 1)';

export const REVELACAO = {
  y: 24,          // px
  duracao: 0.7,   // s
  disparo: 0.85,  // fração da altura da tela
  irmaos: 0.06,   // stagger entre irmãos que entram juntos
};

export const TITULO = {
  duracao: 0.8,
  staggerPalavra: 0.05,
  atrasoMaximo: 0.3, // a última palavra começa no máximo 0.3s depois da primeira
};

export const TRANSICAO_PAGINA = {
  paineis: 3,
  duracao: 0.4,
  stagger: 0.04, // meça: a rota deve trocar em menos de ~0.5s
};

export const HOVER_CARTAO = { y: -6, duracao: 0.4 };
export const MICRO = { duracao: 0.2 }; // botão, toggle, seta no hover

export const SCRUB_MOLA = { stiffness: 140, damping: 30, mass: 0.4 };

export function reduzirMovimento() {
  return typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

// Variáveis CSS para usar no styles.css
export function aplicarVariaveisCSS(raiz = document.documentElement) {
  raiz.style.setProperty('--mov-ease', EASE_CSS);
  raiz.style.setProperty('--mov-y', `${REVELACAO.y}px`);
  raiz.style.setProperty('--mov-dur', `${REVELACAO.duracao}s`);
}
