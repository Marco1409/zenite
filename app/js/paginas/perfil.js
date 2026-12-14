/* ═══════════════════════════════════════════════════════════
   Zênite — página Perfil
   Gerado a partir do antigo js/pages.js; carregado como script clássico.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const Z = window.Z;
const {
  ARR, I, IMG, KIND_NAME, NE, Pages, SEP, Sess, Store, appFoot,
  appHeader, bar, dias, dm, esc, fmt, missionsHTML, nn, pct, resumeSpec,
  reviewGroups, sessProgress, startSession, statCard
} = Z;

/* ═════════════════════════ Perfil ═════════════════════════ */
const LADDER = [['Aurora', '1 a 9', 'sun', 'orange'], ['Cometa', '10 a 19', 'comet', 'purple'], ['Constelação', '20 a 29', 'const', 'blue'], ['Zênite', '30 em diante', 'apex', 'green']];
const hm = min => `${Math.floor(min / 60)}h${min % 60 ? String(min % 60).padStart(2, '0') : ''}`;

Pages.perfil = {
  title: 'Perfil — Zênite',
  html: () => {
    const L = Store.level(), S = Store.state, an = Store.analyze(Store.query()), pr = Store.profile();
    const BG = Store.badges(), cont = Store.resumeTarget(), cp = cont && sessProgress(cont);
    const badge = b => `<div class="badge t-${b.tone}${b.unlocked ? '' : ' locked'}"><span class="ic">${b.unlocked ? I[b.icon] : I.lock}</span><div><b>${b.t}</b><span>${b.unlocked ? b.s : `${b.have} de ${b.goal} · ${b.s}`}</span>${b.unlocked ? '' : bar(b.have / b.goal, 't-' + b.tone)}</div></div>`;
    const W = Store.week(), past = [1, 2, 3].map(i => Store.week(i));
    const wrow = (l, v, g, t, txt) => `<div class="mission${v >= g ? ' done' : ''}"><div class="row"><b>${l}</b><span>${txt || `${v} / ${g}`}</span></div>${bar(Math.min(1, v / g), 't-' + t)}</div>`;
    const groups = reviewGroups().sort((a, b) => b.erros - a.erros || b.last - a.last).slice(0, 4);
    return `
  <div class="page">
    ${appHeader('perfil')}
    <main class="wrap">
      <section class="prof-head">
        <div class="prof-ava" data-pop><img src="${IMG.avatar}" alt="Avatar" width="240" height="240"></div>
        <div>
          <p class="eyebrow" data-a>${esc(pr.curso || 'Medicina')}${SEP}UFRGS e PUCRS</p>
          <h1 class="prof-name serif" data-split>${esc(pr.nome)}</h1>
          <p class="prof-title" data-a><span class="pill tone t-purple">${L.title} · nível ${L.n}</span></p>
        </div>
        <div class="prof-stats">
          ${statCard('blue', 'Nível', 'bars', L.n, `${L.xp} de ${L.need} XP`, { count: L.n, live: 'lvl', lives: 'xp' })}
          ${statCard('purple', 'XP total', 'star', fmt(S.total), `+<span data-live="today">${S.today}</span> hoje`, { live: 'total' })}
          ${statCard('orange', 'Sequência', 'flame', dias(S.streak), `Recorde: ${dias(S.best)}`, { count: S.streak, suffix: S.streak === 1 ? ' dia' : ' dias' })}
        </div>
      </section>

      ${Z.Progresso.perfil()}
      <div class="tabs" role="tablist" aria-label="Perfil" data-a>
        <i class="tabs-bar" aria-hidden="true"></i>
        ${['Visão geral', 'Metas', 'Conquistas', 'XP e níveis'].map((t, i) => `<button class="tab${i ? '' : ' on'}" role="tab" aria-selected="${!i}" data-tab="${i}">${t}</button>`).join('')}
      </div>

      <div class="tab-panels">
        <section class="tab-panel" data-panel="0">
          <div class="prof-banner" data-frame>
            <div class="navy-panel">
              ${cont ? `<p class="eyebrow">Em andamento${SEP}${KIND_NAME[cont.kind]}</p>
              <h2 class="serif">${esc(cont.title)}</h2>
              <p class="q">${cp.text}</p>
              <div class="row">${cp.total ? `${bar(cp.p)}<span>${pct(cp.p)}%</span>` : ''}<button class="btn btn-navy" data-resume>Continuar ${ARR}</button></div>`
              : `<p class="eyebrow">Em andamento</p><h2 class="serif">Nenhuma sessão aberta</h2><p class="q">Começa pelo banco ou por uma prova inteira.</p>
              <div class="row"><a href="#/provas" class="btn btn-navy">Ver provas ${ARR}</a></div>`}
            </div>
            <div class="tear-host prof-img" data-tearable><canvas class="tear" aria-hidden="true"></canvas></div>
          </div>
          <div class="grid2 prof-bottom">
            <div class="card">
              <h2 class="h2 serif" data-a>Questões feitas</h2>
              <div class="donut-wrap" data-a>
                <div class="donut">
                  <svg viewBox="0 0 200 200" aria-hidden="true"><circle class="bad" cx="100" cy="100" r="86"${an.first ? '' : ' style="stroke:var(--field)"'}/><circle class="val" cx="100" cy="100" r="86" pathLength="100" stroke-dasharray="${an.first ? pct(an.rate) : 0} 100" data-donut/></svg>
                  <b><span data-count="${an.unique}">${an.unique}</span><small>${an.unique === 1 ? 'questão' : 'questões'}</small></b>
                </div>
                <ul class="legend">
                  <li><i class="d"></i><span>Acertos na 1ª</span><em>${an.first ? `${an.right}    /    ${pct(an.rate)}%` : '—'}</em></li>
                  <li><i class="d b"></i><span>Erros na 1ª</span><em>${an.first ? `${an.wrong}    /    ${100 - pct(an.rate)}%` : '—'}</em></li>
                  <li><i class="d" style="background:var(--purple)"></i><span>Refeitas</span><em>${an.redo ? `${an.redoRight}/${an.redo} certas` : '—'}</em></li>
                </ul>
              </div>
            </div>
            <div class="card">
              <h2 class="h2 serif" data-a>Revisar hoje</h2>
              <ul class="rev-list">
                ${groups.length ? groups.map(g => `<li data-a><button data-rev-mat="${esc(g.mat)}" data-rev-cont="${esc(g.cont)}">${esc(g.cont)}<em>${nn(g.n, 'questão', 'questões')} · ${nn(g.erros, 'erro', 'erros')}</em>${NE}</button></li>`).join('')
                  : `<li class="rev-none" data-a>Nada pra revisar. As questões que tu errar aparecem aqui.</li>`}
              </ul>
            </div>
          </div>
          ${Z.Progresso.html()}
        </section>

        <section class="tab-panel" data-panel="1" hidden>
          <div class="grid2">
            <div class="card">
              <div class="card-h"><h2 class="h2 serif">Missões de hoje</h2><span class="xp-goal">+${Store.XP.missao} XP cada · zeram à meia-noite</span></div>
              <div class="missions">${missionsHTML(false)}</div>
            </div>
            <div class="card">
              <div class="card-h"><h2 class="h2 serif">Meta da semana</h2><span class="xp-goal">${W.dias} de ${Store.WEEK_DAYS} dias</span></div>
              <div class="missions">
                ${wrow('Questões resolvidas', W.questoes, 200, 'blue')}
                ${wrow('Simulados entregues', W.simulados, 2, 'orange')}
                ${wrow('Provas completas', W.provas, 1, 'purple')}
                ${wrow('Horas de foco', W.foco, 900, 'green', `${hm(W.foco)} / 15h`)}
              </div>
              <p class="lvl-note">Semana de ${dm(Store.addDays(W.from, 0) + 'T12:00')} a ${dm(W.to + 'T12:00')}. A meta recomeça toda segunda-feira.</p>
            </div>
          </div>
          <div class="card" style="margin-top:clamp(16px,1.5vw,22px)">
            <h2 class="h2 serif">Semanas anteriores</h2>
            <ul class="xp-table week-hist">${past.map(w => `<li><span>${dm(w.from + 'T12:00')} a ${dm(w.to + 'T12:00')}</span><b>${w.questoes ? `${nn(w.questoes, 'questão', 'questões')} · ${nn(w.dias, 'dia', 'dias')} · ${hm(w.foco)}` : 'Sem estudo'}</b></li>`).join('')}</ul>
          </div>
        </section>

        <section class="tab-panel" data-panel="2" hidden>
          ${Z.Progresso.conquistas()}
          <div class="card">
            <div class="card-h"><h2 class="h2 serif">Conquistas</h2><span class="xp-goal">${BG.filter(b => b.unlocked).length} de ${BG.length}</span></div>
            <div class="badges">${BG.map(badge).join('')}</div>
          </div>
        </section>

        <section class="tab-panel" data-panel="3" hidden>
          <div class="grid2">
            <div class="card">
              <h2 class="h2 serif">Como ganhar XP</h2>
              <ul class="xp-table">${Store.XP_RULES.map(r => `<li><span>${r.label}</span><b>+${r.xp} XP</b></li>`).join('')}</ul>
              <p class="lvl-note">Cada questão rende XP uma vez só. Refazer uma que tu já acertou não soma de novo.</p>
            </div>
            <div class="card">
              <div class="card-h"><h2 class="h2 serif">Níveis</h2><span class="xp-goal">faltam ${L.need - L.xp} XP pro ${L.n + 1}</span></div>
              <div class="ladder">${LADDER.map(([t, r, ic, tone]) => `<div class="rung t-${tone}${t === L.title ? ' now' : ''}"><span class="ic">${I[ic]}</span><div><b>${t}</b><br><span>Níveis ${r}</span></div>${t === L.title ? '<span>Tu está aqui</span>' : ''}</div>`).join('')}</div>
              <p class="lvl-note">Cada nível pede um pouco mais de XP que o anterior: do ${L.n} pro ${L.n + 1} são ${L.need} XP.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    Z.Progresso.mount(root,ctx);
    ctx.scene(root.querySelector('.prof-img'), {
      mode: 2, paper: IMG.athena(), paper2: IMG.sky(), under: IMG.stars, zoom: 1.02, anchor: [0, .5], sweep: true, sweepDelay: 500, fallbackBg: IMG.athena(),
    });
    ctx.tabs(root.querySelector('.tabs'), root.querySelectorAll('.tab-panel'));
    const donut = root.querySelector('[data-donut]');
    ctx.onEnter(donut, () => gsap.fromTo(donut, { strokeDasharray: '0 100' }, { strokeDasharray: donut.getAttribute('stroke-dasharray'), duration: 1.8, ease: 'expo.out' }));
    ctx.on(root.querySelector('[data-resume]'), 'click', () => { const s = Store.resumeTarget(); if (s) startSession(ctx, Store.openSession(resumeSpec(s))); });
    ctx.on(root.querySelector('.rev-list'), 'click', e => { const b = e.target.closest('[data-rev-mat]'); if (b) startSession(ctx, Sess.review(b.dataset.revMat, b.dataset.revCont), 'Essa revisão já está em dia'); });
  },
};

Object.assign(Z, {
  LADDER, hm
});
})();
