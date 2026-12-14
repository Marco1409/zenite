/* ═══════════════════════════════════════════════════════════
   Zênite — página Início
   Gerado a partir do antigo js/pages.js; carregado como script clássico.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const Z = window.Z;
const {
  ARR, IMG, KIND_NAME, NE, Pages, Plano, SEP, Store, appFoot, appHeader, bar,
  dateLong, dias, esc, greet, missionsHTML, pct, rateSub, rateTxt,
  recommend, resumeSpec, runRecommend, sessProgress, startSession,
  statCard
} = Z;

/* ═════════════════════════ Início ═════════════════════════ */
Pages.inicio = {
  title: 'Início — Zênite',
  html: () => {
    const L = Store.level(), S = Store.state, an = Store.analyze(Store.query()), rec = recommend(), cont = Store.resumeTarget();
    const cp = cont && sessProgress(cont);
    const v = k => an.byVest[k];
    const weakIn = k => {
      const l = Object.entries(an.byCont).map(([key, x]) => Object.assign({ mat: key.split('|')[0], cont: key.split('|')[1] }, x))
        .filter(c => c.n >= 3 && Store.query({ vest: k, mat: c.mat }).some(a => a.cont === c.cont));
      const byV = l.map(c => { const s = Store.analyze(Store.query({ vest: k, mat: c.mat }).filter(a => a.cont === c.cont)); return Object.assign(c, { vr: s.rate, vn: s.first }); })
        .filter(c => c.vn >= 3 && c.vr < .7).sort((a, b) => a.vr - b.vr)[0];
      return byV;
    };
    const wk = ['UFRGS', 'PUCRS'].map(k => [k, weakIn(k)]).find(([, w]) => w);
    return `
  <div class="page home">
    ${appHeader('inicio')}
    <main class="wrap">
      <section class="banner home-banner tear-host" data-tearable data-frame>
        <canvas class="tear" aria-hidden="true"></canvas>
        <div class="kid" data-kid><img src="${IMG.lendo}" alt="Estudante lendo um livro" width="1100" height="1100"></div>
        <div class="b-copy">
          <p class="eyebrow" data-a>${dateLong}</p>
          <h1 class="b-title serif" data-split>${greet}, <em>${esc(Store.profile().nome.split(' ')[0])}.</em></h1>
          <p class="b-sub" data-a>${rec.text}</p>
          <div class="b-actions" data-a>
            <button class="btn btn-white" data-rec>${rec.cta} ${ARR}</button>
            <a href="#/simulados" class="btn btn-ghost"><span>Fazer simulado</span>${NE}</a>
          </div>
        </div>
      </section>

      ${Z.Agenda.resumo()}
      ${Plano.html()}
      <section class="stats" aria-label="Resumo">
        ${statCard('blue', 'Nível', 'bars', L.n, `${L.xp} de ${L.need} XP`, { count: L.n, live: 'lvl', lives: 'xp', mini: L.pct })}
        ${statCard('green', 'Taxa de acerto', 'check', an.first ? pct(an.rate) + '%' : '—', rateSub(an), an.first ? { count: pct(an.rate), suffix: '%' } : {})}
        ${statCard('purple', 'Questões feitas', 'list', an.unique, an.unique ? `${v('UFRGS') ? v('UFRGS').n : 0} UFRGS&nbsp; / &nbsp;${v('PUCRS') ? v('PUCRS').n : 0} PUCRS` : 'Nenhuma ainda', { count: an.unique })}
        ${statCard('orange', 'Sequência', 'flame', dias(S.streak), S.lastDay ? `Recorde: ${dias(S.best)}` : S.streak ? 'Responde uma questão hoje pra manter' : 'Responde uma questão pra começar', { count: S.streak, suffix: S.streak === 1 ? ' dia' : ' dias' })}
      </section>

      <section class="card continue">
        ${cont ? `<div>
          <p class="eyebrow" data-a>Continuar de onde parou${SEP}${KIND_NAME[cont.kind]}</p>
          <h2 class="serif" data-split>${esc(cont.title)}</h2>
          <div class="prog-row" data-a>${cp.total ? bar(cp.p) : ''}<span>${cp.text}</span></div>
        </div>
        <button class="btn btn-blue" data-a data-resume>Continuar estudando ${ARR}</button>` : `<div>
          <p class="eyebrow" data-a>Continuar de onde parou</p>
          <h2 class="serif" data-split>Nenhuma sessão em andamento</h2>
          <div class="prog-row" data-a><span>Quando tu começar uma sessão, ela fica guardada aqui.</span></div>
        </div>
        <button class="btn btn-blue" data-a data-rec>Começar sessão ${ARR}</button>`}
      </section>

      <section class="grid2 stack">
        <div class="card">
          <div class="card-h" data-a><h2 class="h2 serif">Missões de hoje</h2><span class="xp-goal"><span data-live="today">${S.today}</span> XP hoje</span></div>
          <div class="missions">${missionsHTML()}</div>
        </div>
        <div class="card">
          <div class="card-h sec-head" data-a><h2 class="h2 serif">UFRGS e PUCRS</h2><a href="#/desempenho" aria-label="Ver desempenho por vestibular">${NE}</a></div>
          <div class="compare">
            ${['UFRGS', 'PUCRS'].map(k => `<div class="cmp-row" data-a><b>${k}</b>${bar(v(k) && v(k).n ? v(k).rate : 0, k === 'UFRGS' ? 'u' : 'p')}<span>${rateTxt(v(k), { empty: '—' })}</span></div>`).join('')}
          </div>
          <p class="note" data-a>${wk ? `Na ${wk[0]}, vale revisar ${wk[1].cont} (${wk[1].mat}).` : an.first ? 'Responde mais questões das duas provas pra ver onde revisar.' : 'Ainda sem respostas. A comparação aparece quando tu responder questões das duas provas.'}</p>
        </div>
      </section>
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    Z.Agenda.mount(root,ctx);
    Plano.mount(root, ctx);
    ctx.scene(root.querySelector('.home-banner'), { mode: 0, paper: IMG.sky(), under: IMG.stars, zoom: 1.52, anchor: [.97, .98], fallbackBg: IMG.sky() });
    root.querySelectorAll('[data-rec]').forEach(b => ctx.on(b, 'click', () => runRecommend(ctx, recommend())));
    ctx.on(root.querySelector('[data-resume]'), 'click', () => { const s = Store.resumeTarget(); if (s) startSession(ctx, Store.openSession(resumeSpec(s))); });
  },
};

Object.assign(Z, {
  
});
})();
