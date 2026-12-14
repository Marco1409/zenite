/* ═══════════════════════════════════════════════════════════
   Zênite — página inicial pública (landing)
   Gerado a partir do antigo js/pages.js; carregado como script clássico.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const Z = window.Z;
const {
  ARR, GLYPH, IMG, NE, Pages, SEP, YEARS, themeBtn
} = Z;

/* ═════════════════════════ Landing ═════════════════════════ */
Pages.landing = {
  title: 'Zênite — Banco de questões da UFRGS e da PUCRS',
  html: () => `
  <div class="page page-landing">
    <header class="l-hero tear-host" data-tearable>
      <canvas class="tear" aria-hidden="true"></canvas>
      <div class="l-kid" data-kid><img src="${IMG.pensando}" alt="Estudante com a mão no queixo, pensando" width="1100" height="1100"></div>
      <p class="l-thought serif" data-chars>Por onde eu começo?</p>
      <nav class="l-nav" aria-label="Principal">
        <a href="#/" class="logo logo-pill" aria-label="Zênite, página inicial" data-drop>${GLYPH}<span>Zênite</span></a>
        <div class="l-nav-r" data-drop>
          ${themeBtn()}
          <a href="#/inicio" class="btn btn-white">Entrar ${ARR}</a>
        </div>
      </nav>
    </header>

    <main class="l-intro wrap">
      <p class="eyebrow l-eyebrow" data-a>Banco de questões${SEP}Vestibulares ${YEARS[0]}${YEARS[1] !== YEARS[0] ? ` e ${YEARS[1]}` : ''}</p>
      <h1 class="l-title serif" data-split>UFRGS e PUCRS,<br><em>num céu só.</em></h1>
      <p class="l-sub" data-a>Treina com provas anteriores, acompanha teus acertos e descobre o que revisar.</p>
      <a href="#/inicio" class="btn btn-blue l-cta" data-a>Começar a estudar ${ARR}</a>
      <nav class="l-links" aria-label="Seções">
        ${[['questoes', 'Banco de questões', 'blue'], ['provas', 'Provas anteriores', 'purple'], ['simulados', 'Simulados', 'orange'], ['desempenho', 'Desempenho', 'green']]
          .map(([id, l, t]) => `<a href="#/${id}" class="l-link tone t-${t}" data-a><span>${l}</span>${NE}</a>`).join('')}
      </nav>
    </main>

    <section class="l-band tear-host" data-tearable aria-label="Revisão do dia">
      <canvas class="tear" aria-hidden="true"></canvas>
      <div class="band-copy">
        <h2 class="serif" data-split>O que revisar<br><em>hoje?</em></h2>
        <p data-a>Revê os assuntos com mais erros.</p>
        <a href="#/revisao" class="btn btn-white" data-a>Ver minha revisão ${ARR}</a>
      </div>
    </section>
  </div>`,
  mount(root, ctx) {
    const hero = root.querySelector('.l-hero');
    const kid = hero.querySelector('.l-kid img');
    const qx = ctx.quick(kid, 'x', .9), qr = ctx.quick(kid, 'rotation', 1.1);
    ctx.scene(hero, {
      mode: 1, paper: IMG.sky(), under: IMG.stars, zoom: 1.03, anchor: [.5, .5], drift: 1, introZoom: 1,
      fallbackBg: IMG.sky(), onMove: x => { qx(-x * 22); qr(-x * 1.6); },
    });
    ctx.on(hero, 'pointerleave', () => { qx(0); qr(0); });
    ctx.scene(root.querySelector('.l-band'), {
      mode: 2, paper: IMG.athena(), paper2: IMG.sky(), under: IMG.stars, zoom: 1.02, anchor: [.5, 1],
      sweep: true, sweepDelay: 350, life: 3.6, fallbackBg: IMG.athena(),
    });
  },
};

Object.assign(Z, {
  
});
})();
