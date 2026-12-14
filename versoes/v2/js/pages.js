/* ═══════════════════════════════════════════════════════════
   Zênite v2 — pages: markup + behaviour for every screen
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const D = window.ZData;
const Store = window.Store;

const dark = () => document.documentElement.dataset.theme === 'dark';
const IMG = {
  sky: () => dark() ? 'assets/ceu-noite.webp' : 'assets/ceu.webp',
  skyLight: 'assets/ceu.webp',
  athena: () => dark() ? 'assets/atena-noite.webp' : 'assets/atena.webp',
  stars: 'assets/noite.webp',
  pensando: 'assets/aluno-pensando.webp',
  lendo: 'assets/aluno-lendo.webp',
  comemora: 'assets/aluno-comemora.webp',
  avatar: 'assets/avatar.webp',
};

/* ── icons ── */
const ARR = '<svg class="arr" viewBox="0 0 20 14" aria-hidden="true"><path d="M1 7h17M12.5 1.5L18 7l-5.5 5.5"/></svg>';
const NE = '<svg class="ne" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 12.5l9-9M5.5 3.5h7v7"/></svg>';
const GLYPH = '<svg class="glyph" viewBox="0 0 24 22" aria-hidden="true"><path d="M2 21L12 2.6 22 21"/><circle cx="12" cy="15.6" r="2.2"/></svg>';
const CHECK = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7.5l3.2 3L12 3.5"/></svg>';
const CHEV = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 4.8l5 5 5-5"/></svg>';
const SEARCH = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="M15.6 15.6L21 21"/></svg>';
const SORT = '<svg viewBox="0 0 11 14" aria-hidden="true"><path d="M5.5 1v12M1.5 9l4 4 4-4"/></svg>';
const MOON = '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.6A8.4 8.4 0 0 1 9.4 4a8.4 8.4 0 1 0 10.6 10.6z" stroke="none"/></svg>';
const SUN = '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.4" stroke="none"/><path fill="none" d="M12 2.4v2.4M12 19.2v2.4M2.4 12h2.4M19.2 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M5.2 18.8l1.7-1.7M17.1 6.9l1.7-1.7"/></svg>';
const I = {
  bars: '<svg viewBox="0 0 24 24"><path d="M6 20v-6M12 20V9M18 20V4"/></svg>',
  check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.7 2.7L16.2 9.5"/></svg>',
  list: '<svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 21c-3.9 0-6.5-2.6-6.5-6.1 0-3.6 3-5.6 3.6-9.4 2.6 1.6 4 3.9 4.2 6.2 1-.7 1.6-1.8 1.8-3.1 1.9 1.6 3.4 3.9 3.4 6.4 0 3.5-2.6 6-6.5 6z"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.6l5.8-.8z"/></svg>',
  medal: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="5"/><path d="M8.6 13l-1.6 8 5-2.6 5 2.6-1.6-8"/></svg>',
  target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".6"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 5.5C6.5 4.3 9.3 4.3 12 6c2.7-1.7 5.5-1.7 8-.5V19c-2.5-1.2-5.3-1.2-8 .5-2.7-1.7-5.5-1.7-8-.5z"/><path d="M12 6v13.5"/></svg>',
  sun: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>',
  comet: '<svg viewBox="0 0 24 24"><circle cx="16" cy="8" r="3.2"/><path d="M13.6 10.4L4 20M11 7.5L5 13.5M16.5 13l-4 4"/></svg>',
  const: '<svg viewBox="0 0 24 24"><circle cx="5" cy="17" r="1.4"/><circle cx="10" cy="9" r="1.4"/><circle cx="16" cy="13" r="1.4"/><circle cx="19" cy="5" r="1.4"/><path d="M6 16l3.2-5.8M11.2 9.8l3.6 2.4M16.8 11.8l1.6-5.4"/></svg>',
  apex: '<svg viewBox="0 0 24 24"><path d="M3 20L12 4l9 16"/><circle cx="12" cy="14.5" r="2"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
};
const SEP = '<span class="sep">/</span>';
const NAV = [['inicio', 'Início'], ['questoes', 'Questões'], ['provas', 'Provas'], ['simulados', 'Simulados'], ['desempenho', 'Desempenho'], ['revisao', 'Revisão']];
const pct = x => Math.round(x * 100);
const fmt = n => n.toLocaleString('pt-BR');
const dias = n => `${n} ${n === 1 ? 'dia' : 'dias'}`;

const themeBtn = () => `<button class="theme-btn" data-theme-toggle aria-label="${dark() ? 'Mudar para o modo claro' : 'Mudar para o modo escuro'}"><span class="ic">${MOON}${SUN}</span><span class="tlabel">${dark() ? 'Modo claro' : 'Modo escuro'}</span></button>`;

function avatar(active) {
  const L = Store.level();
  return `<a href="#/perfil" class="avatar${active ? ' on' : ''}" aria-label="Teu perfil, nível ${L.n}" title="Nível ${L.n} · ${L.xp} de ${L.need} XP">
    <svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle class="trk" cx="24" cy="24" r="22.4"/><circle class="val" cx="24" cy="24" r="22.4" pathLength="100" stroke-dasharray="${(L.pct * 100).toFixed(1)} 100" data-live="ring"/></svg>
    <img src="${IMG.avatar}" alt="" width="240" height="240"><span class="lvl" data-live="lvl">${L.n}</span></a>`;
}

function appHeader(active) {
  return `
  <header class="a-head" data-head>
    <div class="a-head-in">
      <a href="#/" class="logo a-logo" aria-label="Zênite, página inicial">${GLYPH}<span>Zênite</span></a>
      <nav class="a-nav" aria-label="Principal">
        <i class="a-nav-pill" aria-hidden="true"></i>
        ${NAV.map(([id, l]) => `<a href="#/${id}"${id === active ? ' class="on" aria-current="page"' : ''}>${l}</a>`).join('')}
      </nav>
      <div class="a-right">
        ${themeBtn()}
        <span class="divider" aria-hidden="true"></span>
        <span class="streak" title="Dias seguidos estudando"><i class="dot"></i><span data-live="streak">${dias(Store.state.streak)}</span></span>
        ${avatar(active === 'perfil')}
        <button class="menu-btn a-menu-btn" data-menu aria-label="Abrir menu" aria-expanded="false"><i></i><i></i></button>
      </div>
    </div>
  </header>`;
}

const appFoot = () => `
  <footer class="a-foot"><div class="wrap">
    <a href="#/" class="serif foot-logo">Zênite</a>
    <span>Banco de questões<i>/</i>UFRGS e PUCRS</span>
  </div></footer>`;

const statCard = (tone, k, icon, v, s, o = {}) => `
  <div class="stat t-${tone}" data-a>
    <p class="stat-k">${k}${I[icon]}</p>
    <p class="stat-v${o.word ? ' word' : ''}"${o.count !== undefined ? ` data-count="${o.count}" data-suffix="${o.suffix || ''}"` : ''}${o.k ? ` data-k="${o.k}"` : ''}${o.live ? ` data-live="${o.live}"` : ''}>${v}</p>
    <p class="stat-s"${o.ks ? ` data-k="${o.ks}"` : ''}${o.lives ? ` data-live="${o.lives}"` : ''}>${s}</p>
    ${o.mini !== undefined ? `<div class="mini"><i style="--v:${o.mini}" data-live="mini"></i></div>` : ''}
  </div>`;

const bar = (v, cls = '') => `<div class="bar ${cls}"><i style="--v:${v}"></i></div>`;

const today = new Date();
const dateLong = today.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).replace('-feira', '');
const greet = (() => { const h = today.getHours(); return h < 5 ? 'Boa noite' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; })();
const monthName = today.toLocaleDateString('pt-BR', { month: 'long' });
const periodText = `1º a ${today.getDate()} de ${monthName} de ${today.getFullYear()}`;

function missionText(m, v) {
  if (m.unit === 'min') { const f = x => `${Math.floor(x / 60)}h${x % 60 ? String(x % 60).padStart(2, '0') : ''}`; return `${f(v)} / ${f(m.goal)}`; }
  return `${v} / ${m.goal}`;
}
const missionsHTML = (anim = true) => Store.MISSIONS.map((m, i) => {
  const v = Store.state.missions[m.id] || 0;
  const tone = ['blue', 'orange', 'purple', 'green'][i];
  return `<div class="mission${v >= m.goal ? ' done' : ''}"${anim ? ' data-a' : ''} data-m="${m.id}"><div class="row"><b>${m.label}</b><span data-live="m-${m.id}">${missionText(m, v)}</span></div>${bar(v / m.goal, 't-' + tone)}</div>`;
}).join('');

const Pages = {};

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
      <p class="eyebrow l-eyebrow" data-a>Banco de questões${SEP}2011 – 2026</p>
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

/* ═════════════════════════ Início ═════════════════════════ */
Pages.inicio = {
  title: 'Início — Zênite',
  html: () => {
    const L = Store.level(), S = Store.state;
    return `
  <div class="page home">
    ${appHeader('inicio')}
    <main class="wrap">
      <section class="banner home-banner tear-host" data-tearable data-frame>
        <canvas class="tear" aria-hidden="true"></canvas>
        <div class="kid" data-kid><img src="${IMG.lendo}" alt="Estudante lendo um livro" width="1100" height="1100"></div>
        <div class="b-copy">
          <p class="eyebrow" data-a>${dateLong}</p>
          <h1 class="b-title serif" data-split>${greet}, <em>Marco.</em></h1>
          <p class="b-sub" data-a>Hoje tem Biologia. Vamos começar pelas questões de Citologia?</p>
          <div class="b-actions" data-a>
            <a href="#/questoes" class="btn btn-white">Começar sessão ${ARR}</a>
            <a href="#/simulados" class="btn btn-ghost"><span>Fazer simulado</span>${NE}</a>
          </div>
        </div>
      </section>

      <section class="stats" aria-label="Resumo">
        ${statCard('blue', 'Nível', 'bars', L.n, `${L.xp} de ${L.need} XP`, { count: L.n, live: 'lvl', lives: 'xp', mini: L.pct })}
        ${(p => statCard('green', 'Taxa de acerto', 'check', pct(p.rate) + '%', perfSub(p), { count: pct(p.rate), suffix: '%' })
          + statCard('purple', 'Questões feitas', 'list', p.done, `${p.ufrgsDone} UFRGS&nbsp; / &nbsp;${p.pucrsDone} PUCRS`, { count: p.done }))(Perf.perf('all'))}
        ${statCard('orange', 'Sequência', 'flame', dias(S.streak), S.lastDay === Store.dayKey() ? `Recorde: ${dias(S.best)}` : 'Responde uma questão hoje pra contar', { count: S.streak, suffix: S.streak === 1 ? ' dia' : ' dias' })}
      </section>

      <section class="card continue">
        <div>
          <p class="eyebrow" data-a>Continuar de onde parou${SEP}UFRGS 2024</p>
          <h2 class="serif" data-split>Biologia · Citologia</h2>
          <div class="prog-row" data-a>${bar(.48)}<span>12 de 25 questões</span></div>
        </div>
        <a href="#/questoes" class="btn btn-blue" data-a>Continuar estudando ${ARR}</a>
      </section>

      <section class="grid2 stack">
        <div class="card">
          <div class="card-h" data-a><h2 class="h2 serif">Missões de hoje</h2><span class="xp-goal"><span data-live="today">${S.today}</span> de ${S.dailyGoal} XP</span></div>
          <div class="missions">${missionsHTML()}</div>
        </div>
        <div class="card">
          <div class="card-h sec-head" data-a><h2 class="h2 serif">UFRGS e PUCRS</h2><a href="#/desempenho" aria-label="Ver desempenho por vestibular">${NE}</a></div>
          <div class="compare">
            <div class="cmp-row" data-a><b>UFRGS</b>${bar(.87, 'u')}<span>87%</span></div>
            <div class="cmp-row" data-a><b>PUCRS</b>${bar(.81, 'p')}<span>81%</span></div>
          </div>
          <p class="note" data-a>Na PUCRS, vale revisar Química Inorgânica.</p>
        </div>
      </section>
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    ctx.scene(root.querySelector('.home-banner'), { mode: 0, paper: IMG.sky(), under: IMG.stars, zoom: 1.52, anchor: [.97, .98], fallbackBg: IMG.sky() });
  },
};

/* ═════════════════════════ Perfil ═════════════════════════ */
/* badges are worked out from what was really done */
const BADGES = [
  { id: 'primeira', t: 'Primeira prova completa', s: 'Uma prova inteira respondida', icon: 'medal', tone: 'orange', goal: 1, have: S => Object.keys(S.examsDone).length },
  { id: 'dez', t: 'Dez acertos seguidos', s: 'Sem errar no meio', icon: 'flame', tone: 'red', goal: 10, have: S => S.bestRun || 0 },
  { id: 'cem', t: '100 questões', s: 'Respondidas no banco ou em simulado', icon: 'book', tone: 'green', goal: 100, have: S => Object.keys(S.answers).length },
  { id: 'seq30', t: 'Um mês sem parar', s: '30 dias de sequência', icon: 'sun', tone: 'blue', goal: 30, have: S => S.best },
  { id: 'todas', t: 'Passou por tudo', s: 'Todas as provas do banco', icon: 'target', tone: 'purple', goal: () => BANK.provas.length, have: S => Object.keys(S.examsDone).length },
  { id: 'n30', t: 'Chegou ao Zênite', s: 'Nível 30', icon: 'apex', tone: 'blue', goal: 30, have: () => Store.level().n },
];
const LADDER = [['Aurora', '1 a 9', 'sun', 'orange'], ['Cometa', '10 a 19', 'comet', 'purple'], ['Constelação', '20 a 29', 'const', 'blue'], ['Zênite', '30 em diante', 'apex', 'green']];

Pages.perfil = {
  title: 'Marco Antonio — Zênite',
  html: () => {
    const L = Store.level(), S = Store.state, PF = Perf.perf('all');
    const badge = b => {
      const goal = typeof b.goal === 'function' ? b.goal() : b.goal, have = Math.min(goal, b.have(S)), unlocked = have >= goal;
      return `<div class="badge t-${b.tone}${unlocked ? '' : ' locked'}"><span class="ic">${unlocked ? I[b.icon] : I.lock}</span><div><b>${b.t}</b><span>${unlocked ? b.s : `${have} de ${goal} · ${b.s}`}</span>${unlocked ? '' : bar(have / goal, 't-' + b.tone)}</div></div>`;
    };
    return `
  <div class="page">
    ${appHeader('perfil')}
    <main class="wrap">
      <section class="prof-head">
        <div class="prof-ava" data-pop><img src="${IMG.avatar}" alt="Avatar do Marco" width="240" height="240"></div>
        <div>
          <p class="eyebrow" data-a>Medicina${SEP}UFRGS e PUCRS</p>
          <h1 class="prof-name serif" data-split>Marco Antonio</h1>
          <p class="prof-title" data-a><span class="pill tone t-purple">${L.title} · nível ${L.n}</span></p>
        </div>
        <div class="prof-stats">
          ${statCard('blue', 'Nível', 'bars', L.n, `${L.xp} de ${L.need} XP`, { count: L.n, live: 'lvl', lives: 'xp' })}
          ${statCard('purple', 'XP total', 'star', fmt(S.total), `+<span data-live="today">${S.today}</span> hoje`, { live: 'total' })}
          ${statCard('orange', 'Sequência', 'flame', dias(S.streak), `Recorde: ${dias(S.best)}`, { count: S.streak, suffix: S.streak === 1 ? ' dia' : ' dias' })}
        </div>
      </section>

      <div class="tabs" role="tablist" aria-label="Perfil" data-a>
        <i class="tabs-bar" aria-hidden="true"></i>
        ${['Visão geral', 'Metas', 'Conquistas', 'XP e níveis'].map((t, i) => `<button class="tab${i ? '' : ' on'}" role="tab" aria-selected="${!i}" data-tab="${i}">${t}</button>`).join('')}
      </div>

      <div class="tab-panels">
        <section class="tab-panel" data-panel="0">
          <div class="prof-banner" data-frame>
            <div class="navy-panel">
              <p class="eyebrow">Em andamento${SEP}PUCRS 2023${SEP}Verão</p>
              <h2 class="serif">Química Inorgânica</h2>
              <p class="q">Questão 7 de 12</p>
              <div class="row">${bar(.58)}<span>58%</span><a href="#/questoes" class="btn btn-navy">Continuar ${ARR}</a></div>
            </div>
            <div class="tear-host prof-img" data-tearable><canvas class="tear" aria-hidden="true"></canvas></div>
          </div>
          <div class="grid2 prof-bottom">
            <div class="card">
              <h2 class="h2 serif" data-a>Questões feitas</h2>
              <div class="donut-wrap" data-a>
                <div class="donut">
                  <svg viewBox="0 0 200 200" aria-hidden="true"><circle class="bad" cx="100" cy="100" r="86"${PF.done ? '' : ' style="stroke:var(--field)"'}/><circle class="val" cx="100" cy="100" r="86" pathLength="100" stroke-dasharray="${pct(PF.rate)} 100" data-donut/></svg>
                  <b><span data-count="${PF.done}">${PF.done}</span><small>${PF.done === 1 ? 'questão' : 'questões'}</small></b>
                </div>
                <ul class="legend">
                  <li><i class="d"></i><span>Acertos</span><em>${PF.right}    /    ${pct(PF.rate)}%</em></li>
                  <li><i class="d b"></i><span>Erros</span><em>${PF.wrong}    /    ${PF.done ? 100 - pct(PF.rate) : 0}%</em></li>
                </ul>
              </div>
            </div>
            <div class="card">
              <h2 class="h2 serif" data-a>Revisar hoje</h2>
              <ul class="rev-list">
                ${D.REVIEW.map(r => `<li data-a><a href="#/revisao">${r.t}<em>${r.e} erros</em>${NE}</a></li>`).join('')}
              </ul>
            </div>
          </div>
        </section>

        <section class="tab-panel" data-panel="1" hidden>
          <div class="grid2">
            <div class="card">
              <div class="card-h"><h2 class="h2 serif">Missões de hoje</h2><span class="xp-goal">+25 XP cada</span></div>
              <div class="missions">${missionsHTML(false)}</div>
            </div>
            <div class="card">
              <div class="card-h"><h2 class="h2 serif">Meta da semana</h2><span class="xp-goal">4 de 6 dias</span></div>
              <div class="missions">
                ${[['Questões resolvidas', '138 / 200', .69, 'blue'], ['Simulados', '1 / 2', .5, 'orange'], ['Provas completas', '0 / 1', 0, 'purple'], ['Horas de foco', '9h / 15h', .6, 'green']]
                  .map(([l, v, p, t]) => `<div class="mission"><div class="row"><b>${l}</b><span>${v}</span></div>${bar(p, 't-' + t)}</div>`).join('')}
              </div>
            </div>
          </div>
        </section>

        <section class="tab-panel" data-panel="2" hidden>
          <div class="card">
            <div class="card-h"><h2 class="h2 serif">Conquistas</h2><span class="xp-goal">${BADGES.filter(b => b.have(S) >= (typeof b.goal === 'function' ? b.goal() : b.goal)).length} de ${BADGES.length}</span></div>
            <div class="badges">${BADGES.map(badge).join('')}</div>
          </div>
        </section>

        <section class="tab-panel" data-panel="3" hidden>
          <div class="grid2">
            <div class="card">
              <h2 class="h2 serif">Como ganhar XP</h2>
              <ul class="xp-table">${Store.XP_RULES.map(r => `<li><span>${r.label}</span><b>+${r.xp} XP</b></li>`).join('')}</ul>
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
    ctx.scene(root.querySelector('.prof-img'), {
      mode: 2, paper: IMG.athena(), paper2: IMG.sky(), under: IMG.stars, zoom: 1.02, anchor: [0, .5], sweep: true, sweepDelay: 500, fallbackBg: IMG.athena(),
    });
    ctx.tabs(root.querySelector('.tabs'), root.querySelectorAll('.tab-panel'));
    const donut = root.querySelector('[data-donut]');
    ctx.onEnter(donut, () => gsap.fromTo(donut, { strokeDasharray: '0 100' }, { strokeDasharray: donut.getAttribute('stroke-dasharray'), duration: 1.8, ease: 'expo.out' }));
  },
};

/* ── real performance, from the answers saved in Store ── */
const TONES = ['blue', 'green', 'purple', 'teal', 'orange', 'red'];
const slug = s => norm(s).replace(/[^a-z]/g, '');
const Perf = {
  perf(v) {                       /* v: 'all' | 'ufrgs' | 'pucrs' */
    const A = Store.state.answers;
    const qs = BANK.questoes.filter(q => A[q.id] !== undefined && (v === 'all' || q.vest.toLowerCase() === v));
    const rate = (r, d) => d ? r / d : 0;
    const subjects = MAT_ORDER.filter(m => BANK.questoes.some(q => q.materia === m)).map((m, i) => {
      const mq = qs.filter(q => q.materia === m);
      const topics = [...new Set(mq.map(q => q.conteudo))].map(c => {
        const tq = mq.filter(q => q.conteudo === c), right = tq.filter(q => Store.isRight(q, A[q.id])).length;
        return { name: c, subject: m, done: tq.length, right, wrong: tq.length - right, rate: rate(right, tq.length) };
      });
      const right = topics.reduce((a, t) => a + t.right, 0);
      return { id: slug(m), name: m, tone: TONES[i % TONES.length], topics, done: mq.length, right, wrong: mq.length - right, rate: rate(right, mq.length) };
    });
    const done = qs.length, right = qs.filter(q => Store.isRight(q, A[q.id])).length;
    const seen = subjects.filter(s => s.done);
    const byRate = seen.slice().sort((a, b) => b.rate - a.rate || b.done - a.done);
    return {
      v, subjects, done, right, wrong: done - right, rate: rate(right, done),
      ufrgsDone: qs.filter(q => q.vest === 'UFRGS').length, pucrsDone: qs.filter(q => q.vest === 'PUCRS').length,
      best: byRate[0] || null, worst: byRate.length > 1 ? byRate[byRate.length - 1] : null,
      worstTopics: subjects.flatMap(s => s.topics).filter(t => t.wrong > 0).sort((a, b) => b.wrong - a.wrong || a.rate - b.rate),
    };
  },
  pairs() {
    const a = Perf.perf('ufrgs'), b = Perf.perf('pucrs');
    return a.subjects.map((s, i) => ({ name: s.name, tone: s.tone, u: s.rate, p: b.subjects[i].rate, du: s.done, dp: b.subjects[i].done })).filter(x => x.du || x.dp);
  },
  /* accuracy of everything answered up to each of the last 13 days; null before the first answer */
  series(v) {
    const D = Store.state.days || {}, keys = Object.keys(D).sort();
    const pick = d => v === 'all' ? [d.ufrgs[0] + d.pucrs[0], d.ufrgs[1] + d.pucrs[1]] : d[v];
    return lastKeys.map(k => {
      let n = 0, r = 0;
      keys.forEach(x => { if (x <= k) { const [a, b] = pick(D[x]); n += a; r += b; } });
      return n ? Math.round(r / n * 100) : null;
    });
  },
};
const lastKeys = (() => { const out = []; for (let i = 12; i >= 0; i--) { const d = new Date(today); d.setDate(d.getDate() - i); out.push(Store.dayKey(d)); } return out; })();
const perfSub = p => p.done ? `${p.right} acertos em ${p.done} ${p.done === 1 ? 'questão' : 'questões'}` : 'Nenhuma questão respondida ainda';

/* ═════════════════════════ Desempenho ═════════════════════════ */
const lastDays = (() => { const out = []; for (let i = 12; i >= 0; i--) { const d = new Date(today); d.setDate(d.getDate() - i); out.push(d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })); } return out; })();
const CH = { W: 600, H: 250, x0: 46, x1: 590, yTop: 14, yBot: 212, lo: 0, hi: 100 };

function lineChart(series) {
  const { W, H, x0, x1, yTop, yBot, lo, hi } = CH;
  const ys = v => yBot - (v - lo) / (hi - lo) * (yBot - yTop);
  const xs = i => x0 + (x1 - x0) * i / (series.length - 1);
  const f = series.findIndex(v => v !== null);
  const pts = series.map((v, i) => [xs(i), ys(v === null ? (f < 0 ? 0 : series[f]) : v)]);
  const live = f < 0 ? [] : pts.slice(f);
  const path = live.length ? 'M' + live.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') : '';
  const area = path ? path + ` L${x1} ${yBot} L${live[0][0].toFixed(1)} ${yBot} Z` : '';
  return `
  <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${f < 0 ? 'Ainda sem respostas no período' : `Taxa de acerto: ${series[series.length - 1]}% agora`}">
    <defs><linearGradient id="perfFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--blue)" stop-opacity=".16"/><stop offset="1" stop-color="var(--blue)" stop-opacity="0"/></linearGradient></defs>
    <g class="grid">${[100, 75, 50, 25, 0].map(v => `<line x1="${x0}" x2="${x1}" y1="${ys(v)}" y2="${ys(v)}"/><text class="ylab" x="0" y="${ys(v) + 4}">${v}%</text>`).join('')}</g>
    ${lastDays.map((l, i) => i % 2 ? '' : `<text class="xlab" x="${xs(i)}" y="${H - 4}" text-anchor="middle">${l}</text>`).join('')}
    <line class="goal" x1="${x0}" x2="${x1}" y1="${ys(85)}" y2="${ys(85)}"/>
    <text class="goal-lab" x="${x1}" y="${ys(85) - 14}">Meta 85%</text>
    <path class="area" d="${area}"/>
    <path class="line" d="${path}" pathLength="1"/>
    ${pts.map((p, i) => `<circle class="${i === pts.length - 1 ? 'end' : 'pt'}"${series[i] === null ? ' style="display:none"' : ''} cx="${p[0]}" cy="${p[1]}" r="${i === pts.length - 1 ? 5.5 : 3}"/>`).join('')}
    ${f < 0 ? `<text class="empty-lab" x="${(x0 + x1) / 2}" y="${(yTop + yBot) / 2}" text-anchor="middle">Responde algumas questões pra ver a evolução</text>` : ''}
    <line class="hover-line" x1="0" x2="0" y1="${yTop}" y2="${yBot}"/>
  </svg>`;
}

function subjTable(p) {
  const row = (s, cls) => `
    <span class="nm">${cls === 'main' ? '<i class="dot"></i>' : ''}${s.name}</span>
    <span class="num r">${s.done}</span><span class="num r">${s.right}</span><span class="num r${s.wrong ? ' bad' : ''}">${s.wrong}</span>
    <span class="st-rate">${bar(s.rate, 't-' + s.tone)}<span>${pct(s.rate)}%</span></span>`;
  return p.subjects.map(s => `
    <div class="st-subj t-${s.tone}${s.done ? '' : ' empty'}" data-subj="${s.id}">
      <button class="st-main st-row" aria-expanded="false">${row(s, 'main')}<span class="st-chev">${CHEV}</span></button>
      <div class="st-topics" hidden><div class="st-topics-in">
        ${s.topics.slice().sort((a, b) => b.done - a.done).map(t => `<div class="st-topic st-row">${row(t, 'sub')}<span></span></div>`).join('')}
      </div></div>
    </div>`).join('');
}

function topicsList(p) {
  const tones = ['red', 'orange', 'purple', 'blue', 'teal', 'green'];
  if (!p.worstTopics.length) return `<li class="topics-empty">${p.done ? 'Nenhum erro até agora.' : 'Os tópicos aparecem quando tu errar alguma questão.'}</li>`;
  return p.worstTopics.slice(0, 6).map((t, i) => `<li class="t-${tones[i]}"><span class="n">0${i + 1}</span><b>${t.name}<small>${t.subject}</small></b><em>${t.wrong} erros<small>de ${t.done} feitas</small></em></li>`).join('');
}

function pairsHTML(list) {
  return list.map(x => `<div class="pair" data-a title="${x.name}: UFRGS ${pct(x.u)}%, PUCRS ${pct(x.p)}%"><b>${x.name}</b><div class="bars">${bar(x.u, 'u')}${bar(x.p, 'p')}</div><span class="v u">${pct(x.u)}%</span><span class="v p">${pct(x.p)}%</span></div>`).join('');
}

Pages.desempenho = {
  title: 'Desempenho — Zênite',
  html: () => {
    const p = Perf.perf('all');
    const pr = Perf.pairs();
    const both = pr.filter(x => x.du && x.dp);
    const gap = both.slice().sort((a, b) => Math.abs(b.u - b.p) - Math.abs(a.u - a.p))[0];
    return `
  <div class="page perf">
    ${appHeader('desempenho')}
    <main class="wrap">
      <section class="p-head">
        <div>
          <p class="eyebrow" data-a>Desempenho</p>
          <h1 class="p-title serif" data-split>Acertos <em>e dificuldades.</em></h1>
        </div>
        <div class="p-right" data-a>
          <div class="chips" data-f role="group" aria-label="Vestibular"><button class="chip on" data-v="all">Todas</button><button class="chip" data-v="ufrgs">UFRGS</button><button class="chip" data-v="pucrs">PUCRS</button></div>
          <span class="range-note">${periodText}</span>
        </div>
      </section>

      <section class="stats" aria-label="Resumo do período">
        ${statCard('green', 'Taxa de acerto', 'check', pct(p.rate) + '%', perfSub(p), { count: pct(p.rate), suffix: '%', k: 'rate', ks: 'delta' })}
        ${statCard('blue', 'Questões no período', 'bars', p.done, `${p.ufrgsDone} UFRGS&nbsp; / &nbsp;${p.pucrsDone} PUCRS`, { count: p.done, k: 'done', ks: 'sub' })}
        ${statCard('purple', 'Melhor área', 'list', p.best ? p.best.name : '—', p.best ? `${pct(p.best.rate)}% de acerto` : 'Aparece depois das primeiras questões', { word: 1, k: 'best', ks: 'bestv' })}
        ${statCard('orange', 'Ponto de atenção', 'medal', p.worst ? p.worst.name : '—', p.worst ? `${pct(p.worst.rate)}% de acerto` : 'Aparece com duas matérias ou mais', { word: 1, k: 'worst', ks: 'worstv' })}
      </section>

      <section class="grid2">
        <div class="card">
          <h2 class="h2 serif" data-a>Acerto por área</h2>
          <div class="area-bars" data-k="areas">${p.subjects.map(s => `<div class="area-row" data-a data-id="${s.id}"><b>${s.name}</b>${bar(s.rate, 't-' + s.tone)}<span>${pct(s.rate)}%</span></div>`).join('')}</div>
        </div>
        <div class="card">
          <h2 class="h2 serif" data-a>Evolução da taxa de acerto</h2>
          <div class="chart" data-a data-k="chart">${lineChart(Perf.series('all'))}<div class="chart-tip"></div></div>
        </div>
      </section>

      <section class="card stack" style="margin-top:clamp(16px,1.5vw,22px)">
        <div class="card-h" data-a><h2 class="h2 serif">Questões por matéria</h2><span class="muted" style="font-size:15px">Clica numa matéria pra ver cada conteúdo</span></div>
        <div class="subj-table" data-a>
          <div class="st-row st-th"><span>Matéria</span><span class="r">Feitas</span><span class="r">Acertos</span><span class="r">Erros</span><span>Taxa de acerto</span><span></span></div>
          <div data-k="subj">${subjTable(p)}</div>
          <div class="st-foot"><span>Total no período</span><span data-k="foot"><b>${p.done}</b> feitas · <b>${p.right}</b> acertos · <b>${p.wrong}</b> erros</span></div>
        </div>
      </section>

      <section class="grid2 stack">
        <div class="card">
          <h2 class="h2 serif" data-a>Tópicos com mais erros</h2>
          <ol class="topics" data-k="topics">${topicsList(p)}</ol>
          <a href="#/revisao" class="link-ne" data-a><span>Treinar esses tópicos</span>${NE}</a>
        </div>
        <div class="card">
          <div class="card-h" data-a><h2 class="h2 serif">UFRGS e PUCRS</h2><div class="pair-legend"><span><i></i>UFRGS</span><span><i class="p"></i>PUCRS</span></div></div>
          <div class="pairs">${pr.length ? pairsHTML(pr) : ''}</div>
          <p class="note" data-a>${gap && pct(gap.u) !== pct(gap.p) ? `A maior diferença está em ${gap.name}: ${pct(gap.u)}% na UFRGS e ${pct(gap.p)}% na PUCRS.` : 'Responde questões das duas provas pra comparar as matérias.'}</p>
        </div>
      </section>
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    const st = { v: 'all' };
    const $ = k => root.querySelector(`[data-k="${k}"]`);
    const chartBox = $('chart');
    const series = () => Perf.series(st.v);

    /* chart: draw, hover, morph */
    ctx.onEnter(chartBox, () => {
      gsap.fromTo(chartBox.querySelector('.line'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: 'power3.inOut' });
      gsap.from(chartBox.querySelector('.area'), { autoAlpha: 0, duration: 1.4, delay: .6 });
      gsap.from(chartBox.querySelectorAll('.pt'), { scale: 0, transformOrigin: 'center', transformBox: 'fill-box', duration: .5, stagger: .08, ease: 'back.out(3)', delay: .2 });
      gsap.from(chartBox.querySelectorAll('.end, .goal, .goal-lab'), { autoAlpha: 0, duration: .8, delay: 1.4 });
    });
    const tip = chartBox.querySelector('.chart-tip');
    ctx.on(chartBox, 'pointermove', e => {
      const svg = chartBox.querySelector('svg'), r = svg.getBoundingClientRect();
      const vx = (e.clientX - r.left) / r.width * CH.W;
      const s = series(), n = s.length;
      const i = Math.max(0, Math.min(n - 1, Math.round((vx - CH.x0) / (CH.x1 - CH.x0) * (n - 1))));
      if (s[i] === null) return;
      const pts = svg.querySelectorAll('.pt, .end'), pt = pts[i];
      const cx = +pt.getAttribute('cx'), cy = +pt.getAttribute('cy');
      const hl = svg.querySelector('.hover-line');
      hl.setAttribute('x1', cx); hl.setAttribute('x2', cx); hl.style.opacity = 1;
      tip.textContent = `${lastDays[i]} · ${s[i]}% de acerto`;
      tip.style.left = (cx / CH.W * r.width) + 'px';
      tip.style.top = (cy / CH.H * r.height) + 'px';
      tip.style.opacity = 1;
      pts.forEach((c, j) => gsap.to(c, { attr: { r: j === i ? 6.5 : (j === n - 1 ? 5.5 : 3) }, duration: .3, ease: 'power3.out' }));
    });
    ctx.on(chartBox, 'pointerleave', () => {
      const svg = chartBox.querySelector('svg');
      svg.querySelector('.hover-line').style.opacity = 0; tip.style.opacity = 0;
      svg.querySelectorAll('.pt, .end').forEach((c, j, all) => gsap.to(c, { attr: { r: j === all.length - 1 ? 5.5 : 3 }, duration: .3 }));
    });
    const morph = () => {
      const tmp = document.createElement('div'); tmp.innerHTML = lineChart(series());
      chartBox.querySelector('svg').replaceWith(tmp.querySelector('svg'));
      gsap.fromTo(chartBox.querySelector('.line'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power3.inOut' });
    };

    /* subject table: open and close */
    const subjBox = $('subj');
    const toggle = el => {
      const open = !el.classList.contains('open');
      const box = el.querySelector('.st-topics');
      el.classList.toggle('open', open);
      el.querySelector('.st-main').setAttribute('aria-expanded', String(open));
      gsap.killTweensOf(box);
      if (open) {
        box.hidden = false;
        gsap.fromTo(box, { height: 0 }, { height: 'auto', duration: .7, ease: 'expo.out', onComplete: () => ctx.refresh() });
        gsap.from(box.querySelectorAll('.st-topic'), { autoAlpha: 0, x: -10, duration: .5, stagger: .05, ease: 'expo.out', delay: .1 });
        box.querySelectorAll('.bar>i').forEach((b, i) => gsap.fromTo(b, { '--v': 0 }, { '--v': parseFloat(b.style.getPropertyValue('--v')) || b.dataset.v || 0, duration: 1.1, ease: 'expo.out', delay: .15 + i * .05 }));
      } else {
        gsap.to(box, { height: 0, duration: .5, ease: 'expo.inOut', onComplete() { box.hidden = true; gsap.set(box, { clearProps: 'height' }); ctx.refresh(); } });
      }
    };
    ctx.on(subjBox, 'click', e => { const b = e.target.closest('.st-main'); if (b && !b.parentElement.classList.contains('empty')) toggle(b.parentElement); });
    const openFirst = () => { const first = subjBox.querySelector('[data-subj]:not(.empty)'); if (first && !first.classList.contains('open')) toggle(first); };
    ctx.onEnter(subjBox, () => setTimeout(openFirst, 500));

    /* filters */
    ctx.on(root.querySelector('[data-f]'), 'click', e => {
      const b = e.target.closest('.chip');
      if (!b || b.classList.contains('on')) return;
      b.parentElement.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
      st.v = b.dataset.v;
      update();
    });

    function update() {
      const p = Perf.perf(st.v);
      ctx.countFromTo($('rate'), pct(p.rate), '%');
      ctx.countFromTo($('done'), p.done, '');
      ctx.swapText($('delta'), perfSub(p));
      ctx.swapText($('sub'), st.v === 'all' ? `${p.ufrgsDone} UFRGS&nbsp; / &nbsp;${p.pucrsDone} PUCRS` : st.v === 'ufrgs' ? 'Só provas da UFRGS' : 'Só provas da PUCRS');
      ctx.swapText($('best'), p.best ? p.best.name : '—');
      ctx.swapText($('bestv'), p.best ? `${pct(p.best.rate)}% de acerto` : 'Aparece depois das primeiras questões');
      ctx.swapText($('worst'), p.worst ? p.worst.name : '—');
      ctx.swapText($('worstv'), p.worst ? `${pct(p.worst.rate)}% de acerto` : 'Aparece com duas matérias ou mais');
      /* area bars: retarget and reorder by rate (FLIP) */
      const box = $('areas');
      const rows = new Map([...box.children].map(r => [r.dataset.id, r]));
      const first = new Map([...rows].map(([k, r]) => [k, r.getBoundingClientRect().top]));
      p.subjects.slice().sort((a, b) => b.rate - a.rate).forEach(s => {
        const r = rows.get(s.id);
        box.appendChild(r);
        gsap.to(r.querySelector('.bar>i'), { '--v': s.rate, duration: 1, ease: 'expo.out' });
        ctx.countFromTo(r.querySelector('span'), pct(s.rate), '%');
      });
      rows.forEach((r, k) => { const dy = first.get(k) - r.getBoundingClientRect().top; if (dy) gsap.fromTo(r, { y: dy }, { y: 0, duration: .9, ease: 'expo.out' }); });
      morph();
      /* subject table: rebuilt, keeping open rows open */
      const open = [...subjBox.querySelectorAll('.st-subj.open')].map(el => el.dataset.subj);
      subjBox.innerHTML = subjTable(p);
      open.forEach(id => { const el = subjBox.querySelector(`[data-subj="${id}"]`); if (el && !el.classList.contains('empty')) toggle(el); });
      ctx.swapText($('foot'), `<b>${p.done}</b> feitas · <b>${p.right}</b> acertos · <b>${p.wrong}</b> erros`);
      /* worst topics */
      const tl = $('topics');
      gsap.to(tl.children, { autoAlpha: 0, y: 8, duration: .22, stagger: .03, ease: 'power2.in', onComplete() {
        tl.innerHTML = topicsList(p);
        gsap.from(tl.children, { autoAlpha: 0, y: 10, duration: .6, stagger: .05, ease: 'expo.out' });
      } });
    }
  },
};

/* ═════════════════════════ Questões ═════════════════════════ */
const LETTERS = 'ABCDE';
const NUM_WORD = ['', 'Um', 'Dois', 'Três', 'Quatro', 'Cinco', 'Seis', 'Sete', 'Oito', 'Nove', 'Dez', 'Onze', 'Doze', 'Treze', 'Catorze', 'Quinze', 'Dezesseis', 'Dezessete', 'Dezoito', 'Dezenove', 'Vinte'];
const runWord = n => n > 20 ? `${n} acertos seguidos!` : `${NUM_WORD[n]} acertos seguidos!`;

/* ── the real bank (provas/banco.js) ── */
const BANK = window.ZBank || { provas: [], textos: {}, questoes: [] };
const MAT_ORDER = ['Português', 'Literatura', 'Espanhol', 'Inglês', 'Alemão', 'Matemática', 'Física', 'Química', 'Biologia', 'História', 'Geografia'];
const bankMats = () => MAT_ORDER.filter(m => BANK.questoes.some(q => q.materia === m));
const bankConts = m => [...new Set(BANK.questoes.filter(q => m === 'all' || q.materia === m).map(q => q.conteudo))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
const YEARS = BANK.questoes.length ? [Math.min(...BANK.questoes.map(q => q.ano)), Math.max(...BANK.questoes.map(q => q.ano))] : [today.getFullYear(), today.getFullYear()];
const examOf = id => BANK.provas.find(e => e.id === id);
const examName = e => `${e.vestibular} ${e.ano}`;
const LANG_NAME = { es: 'Espanhol', en: 'Inglês', de: 'Alemão' };
const LANGS = [...new Set(BANK.provas.flatMap(e => e.linguas || []))].sort((a, b) => Object.keys(LANG_NAME).indexOf(a) - Object.keys(LANG_NAME).indexOf(b));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plain = s => String(s).replace(/<[^>]+>/g, ' ');
const norm = s => plain(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const qText = q => norm(q.enunciado.map(b => b.x || (b.l || []).join(' ')).join(' ') + ' ' + q.alternativas.join(' '));

/* one statement paragraph: items like "I." or "( )" go on their own line */
const parHTML = x => x.split('\n').map(l => `<p>${l}</p>`).join('');
function blockHTML(b) {
  if (b.t === 'p') return `<div class="q-par">${parHTML(b.x)}</div>`;
  if (b.t === 'html') return `<div class="q-html">${b.x}</div>`;
  if (b.t === 'img') return `<figure class="q-fig"><img src="${b.src}" alt="" loading="lazy">${b.cap ? `<figcaption>${b.cap}</figcaption>` : ''}</figure>`;
  if (b.t === 'q') return `<blockquote class="q-quote">${b.title ? `<b>${b.title}</b>` : ''}${b.l.map(l => `<p>${l}</p>`).join('')}${b.src ? `<cite>${b.src}</cite>` : ''}</blockquote>`;
  return '';
}
function textHTML(t, open) {
  const n2 = i => String(i + 1).padStart(2, '0');
  return `<section class="q-text${open ? ' open' : ''}" data-text>
    <button class="q-text-h" data-text-toggle aria-expanded="${open}"><span class="eyebrow">${t.label}</span><b>${t.title || (t.lang ? LANG_NAME[t.lang] : 'Texto de apoio')}</b>${CHEV}</button>
    <div class="q-text-b" data-lenis-prevent>
      ${t.intro ? `<p class="q-text-intro">${t.intro}</p>` : ''}
      ${t.author ? `<p class="q-text-by">${t.author}</p>` : ''}
      ${t.img ? `<img src="${t.img}" alt="" loading="lazy">` : ''}
      <ol class="q-lines${t.numbered ? '' : t.verse ? ' verse' : ' prose'}">${t.lines.map((l, i) => `<li>${t.numbered ? `<i>${n2(i)}</i>` : ''}<span>${l}</span></li>`).join('')}</ol>
      ${t.nota ? `<p class="q-text-note">${t.nota}</p>` : ''}
      ${t.src ? `<cite>${t.src}</cite>` : ''}
    </div>
  </section>`;
}

Pages.questoes = {
  title: 'Banco de questões — Zênite',
  html: () => `
  <div class="page">
    ${appHeader('questoes')}
    <main class="wrap">
      <section class="p-head line">
        <div>
          <p class="eyebrow" data-a>${[...new Set(BANK.provas.map(e => e.vestibular))].join(' e ') || 'UFRGS e PUCRS'}${SEP}${YEARS[0]} – ${YEARS[1]}${SEP}${BANK.questoes.length} questões</p>
          <h1 class="p-title serif" data-split>Banco de <em>questões</em></h1>
        </div>
        <label class="search" data-a>${SEARCH}<span class="sr">Buscar no enunciado</span><input type="search" placeholder="Buscar no enunciado" data-search></label>
      </section>

      <div class="qb">
        <button class="qb-filters-toggle" data-ftoggle aria-expanded="false">Filtros <span>${CHEV.replace('<svg', '<svg style="width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6"')}</span></button>
        <aside class="card qb-filters" aria-label="Filtros" data-a>
          <div class="fl-head"><h2 class="serif">Filtros</h2><button data-clear>Limpar</button></div>
          <div class="fl-group"><p>Vestibular</p>
            <div class="fl-two"><button class="check-chip on" data-vest="UFRGS" aria-pressed="true">${CHECK}UFRGS</button><button class="check-chip on" data-vest="PUCRS" aria-pressed="true">${CHECK}PUCRS</button></div>
          </div>
          <div class="fl-group"><p>Disciplina</p>
            <div class="select"><select aria-label="Disciplina" data-disc><option value="all">Todas as disciplinas</option>${bankMats().map(m => `<option>${m}</option>`).join('')}</select>${CHEV}</div>
          </div>
          <div class="fl-group"><p>Conteúdo</p>
            <div class="select"><select aria-label="Conteúdo" data-cont></select>${CHEV}</div>
          </div>
          <div class="fl-group"><p>Ano da prova</p>
            <div class="range" data-range><span class="trk"></span><span class="fill"></span>
              <input type="range" min="${YEARS[0]}" max="${YEARS[1]}" value="${YEARS[0]}" aria-label="Ano inicial" data-min>
              <input type="range" min="${YEARS[0]}" max="${YEARS[1]}" value="${YEARS[1]}" aria-label="Ano final" data-max>
            </div>
            <div class="range-labels"><span data-minl>${YEARS[0]}</span><span data-maxl>${YEARS[1]}</span></div>
          </div>
          <div class="fl-group"><p>Dificuldade</p>
            <div class="seg chips" role="group" aria-label="Dificuldade" data-dif>${['Fácil', 'Média', 'Difícil'].map(d => `<button class="chip" data-d="${d}" aria-pressed="false">${d}</button>`).join('')}</div>
          </div>
          <div class="fl-group"><p>Língua estrangeira</p>
            <div class="seg chips" role="group" aria-label="Língua estrangeira" data-lang>${LANGS.map(l => `<button class="chip" data-l="${l}">${LANG_NAME[l]}</button>`).join('')}</div>
          </div>
          <div class="checks">
            ${[['novas', 'Só não respondidas'], ['erradas', 'Só as que errei'], ['salvas', 'Questões salvas']].map(([k, t]) => `<label class="cb"><input type="checkbox" data-chk="${k}"><span class="box">${CHECK}</span>${t}</label>`).join('')}
          </div>
          <button class="btn btn-dark fl-save" data-save>Salvar este filtro ${ARR}</button>
        </aside>
        <section class="card qs" aria-live="polite" data-a>
          <div class="qs-head"><b data-sess></b><span data-count-ans></span></div>
          <div class="qs-focus" data-focus hidden></div>
          <div class="pager" aria-label="Questões da sessão"></div>
          <div class="q-wrap"></div>
        </section>
      </div>
    </main>
    ${appFoot()}
  </div>`,
  mount(root, ctx) {
    const S = Store.state;
    if (!S.saved) Store.set('saved', {});
    const F0 = () => ({ vest: ['UFRGS', 'PUCRS'], mat: 'all', cont: 'all', y0: YEARS[0], y1: YEARS[1], dif: [], chk: [], q: '' });
    const F = Object.assign(F0(), S.filt || {});
    F.y0 = Math.max(YEARS[0], Math.min(F.y0, YEARS[1])); F.y1 = Math.max(F.y0, Math.min(F.y1, YEARS[1]));
    let list = [], cur = 0, sel = null;
    const wrapEl = root.querySelector('.q-wrap');
    const pager = root.querySelector('.pager');
    const countEl = root.querySelector('[data-count-ans]');
    const sessEl = root.querySelector('[data-sess]');
    const focusEl = root.querySelector('[data-focus]');
    const $ = s => root.querySelector(s);
    const keep = () => Store.set('filt', Object.assign({}, F, { q: '' }));

    /* which questions are in the session */
    const build = () => {
      const lang = q => !q.lingua || q.lingua === Store.langFor(q.prova);
      if (S.focus && examOf(S.focus)) return Store.examQs(S.focus);
      const words = norm(F.q).split(/\s+/).filter(Boolean);
      return BANK.questoes.filter(q => lang(q)
        && F.vest.includes(q.vest)
        && (F.mat === 'all' || q.materia === F.mat)
        && (F.cont === 'all' || q.conteudo === F.cont)
        && q.ano >= F.y0 && q.ano <= F.y1
        && (!F.dif.length || F.dif.includes(q.dif))
        && (!F.chk.includes('novas') || S.answers[q.id] === undefined)
        && (!F.chk.includes('erradas') || (S.answers[q.id] !== undefined && !Store.isRight(q, S.answers[q.id])))
        && (!F.chk.includes('salvas') || S.saved[q.id])
        && (!words.length || (t => words.every(w => t.includes(w)))(qText(q))));
    };

    const paintPager = () => {
      pager.querySelectorAll('button').forEach((b, i) => {
        const q = list[i], a = S.answers[q.id];
        b.className = (a === undefined ? '' : Store.isRight(q, a) ? 'ok' : 'bad') + (i === cur ? ' cur' : '');
        b.setAttribute('aria-current', i === cur ? 'step' : 'false');
      });
      const st = Store.stats(list);
      countEl.textContent = `${st.answered} de ${list.length} respondidas`;
    };

    const feedbackHTML = (q, ok, run) => {
      const st = Store.stats(list);
      const L = LETTERS[q.resposta], e = examOf(q.prova), off = e && e.gabarito === 'oficial';
      const src = q.anulada ? `Questão anulada pela ${q.vest}: vale como acerto pra todo mundo.` : `Letra ${L}, pelo gabarito ${off ? 'oficial' : 'do Zênite'}.`;
      const next = `<button class="btn btn-blue" data-next>${cur < list.length - 1 ? 'Próxima questão' : S.focus ? 'Ver as provas' : 'Ver desempenho'} ${ARR}</button>`;
      return ok
        ? `<div class="feedback right"><div class="tx"><h3>${q.anulada ? 'Questão anulada' : run >= 2 ? runWord(run) : 'Acertou!'}</h3><p>${src}</p></div><div class="who"><img src="${IMG.comemora}" alt="" width="1100" height="1100"></div><span class="xp">+${Store.XP.acerto} XP</span></div>
           <div class="q-act">${next}<span class="side">${st.right} acertos em ${st.answered} questões</span></div>`
        : `<div class="feedback wrong"><div class="tx"><h3>Onde foi a confusão?</h3><p>A resposta é a letra ${L}, pelo gabarito ${off ? 'oficial' : 'do Zênite'}. Vale rever ${q.conteudo.toLowerCase()}.</p></div><div class="who"><img src="${IMG.pensando}" alt="" width="1100" height="1100"></div></div>
           <div class="q-act">${next}<button class="side link" data-save-q>${S.saved[q.id] ? 'Salva na revisão' : 'Salvar pra revisão'}</button></div>`;
    };

    const emptyHTML = () => {
      return `<div class="q-empty"><h2 class="serif">Nenhuma questão com esses filtros.</h2>
        <p>Tira algum filtro ou limpa a busca pra ver mais questões.</p>
        <button class="btn btn-blue" data-clear2>Limpar filtros ${ARR}</button></div>`;
    };

    const render = () => {
      sel = null;
      if (!list.length) { wrapEl.innerHTML = emptyHTML(); return; }
      const q = list[cur], a = S.answers[q.id], answered = a !== undefined, e = examOf(q.prova);
      const texts = q.texto.map(id => BANK.textos[id]).filter(Boolean);
      wrapEl.innerHTML = `
        <div class="q-meta"><p class="eyebrow">${q.materia}${SEP}${q.conteudo}</p><span>${q.dif}<i>/</i>${e ? `${examName(e)} · ${e.edicao}` : q.vest}</span></div>
        <h2 class="q-title serif">Questão ${q.n}${q.lingua ? `<small>${LANG_NAME[q.lingua]}</small>` : ''}</h2>
        ${texts.length ? `<div class="q-texts">${texts.map(t => textHTML(t, texts.length === 1)).join('')}</div>` : ''}
        <div class="q-stem">${q.enunciado.map(blockHTML).join('')}</div>
        <div class="opts" role="radiogroup" aria-label="Alternativas">
          ${q.alternativas.map((t, i) => {
            let cls = '', msg = '';
            if (answered) {
              if (q.anulada) { if (i === a) { cls = ' right'; msg = 'Anulada'; } }
              else if (i === q.resposta) { cls = ' right'; msg = a === q.resposta ? 'Acertou!' : 'Correta'; }
              else if (i === a) { cls = ' wrong'; msg = 'Tua resposta'; }
            }
            return `<button class="opt${cls}${t.startsWith('<img') ? ' opt-img' : ''}" data-i="${i}" role="radio" aria-checked="${answered && i === a}"${answered ? ' disabled' : ''}><span class="l">${LETTERS[i]}</span><span class="t">${t}</span><span class="msg">${msg}</span></button>`;
          }).join('')}
        </div>
        <div class="q-after">${answered ? feedbackHTML(q, Store.isRight(q, a), Store.isRight(q, a) ? Math.max(1, S.run) : 0) : `
          <div class="q-hint"><span>Confirma a alternativa pra ver a resposta. ${e && e.gabarito === 'oficial' ? 'Gabarito oficial.' : 'Gabarito do Zênite, ainda sem o oficial.'}</span><span>${cur + 1} de ${list.length}</span></div>
          <div class="q-act"><button class="btn btn-blue" data-confirm disabled>Confirmar resposta ${ARR}</button></div>`}</div>`;
      paintPager();
      ctx.refresh && ctx.refresh();
    };

    /* rebuild the session after a filter change */
    const reload = (keepCur = true, animate = true) => {
      const was = list[cur] && list[cur].id;
      list = build();
      let i = keepCur ? list.findIndex(q => q.id === (was || S.cur)) : -1;
      if (i < 0 && S.focus) i = Math.max(0, list.findIndex(q => S.answers[q.id] === undefined));
      cur = Math.max(0, i);
      const ex = S.focus && examOf(S.focus);
      sessEl.textContent = ex ? `${ex.titulo}` : list.length ? `Sessão de ${list.length} ${list.length === 1 ? 'questão' : 'questões'}` : 'Sessão vazia';
      focusEl.hidden = !ex;
      if (ex) focusEl.innerHTML = `<span>Prova completa, na ordem do caderno, ${(l => l ? `com ${LANG_NAME[l].toLowerCase()} de língua estrangeira` : 'sem língua estrangeira')(Store.langFor(ex.id))}. Termina as ${list.length} e ganha +${Store.XP.prova} XP.</span><button class="link" data-unfocus>Voltar aos filtros</button>`;
      root.querySelector('.qb-filters').classList.toggle('dim', !!ex);
      pager.innerHTML = list.map((q, k) => `<button data-q="${k}" aria-label="Questão ${q.n}${q.lingua ? ' de ' + LANG_NAME[q.lingua] : ''}, ${examName(examOf(q.prova))}">${ex ? q.n : k + 1}</button>`).join('');
      if (list[cur]) Store.setCur(list[cur].id);
      if (!animate) return render();
      gsap.to(wrapEl, { autoAlpha: 0, y: 8, duration: .18, onComplete() {
        render();
        gsap.fromTo(wrapEl, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .6, ease: 'expo.out' });
      } });
    };

    const go = n => {
      if (n === cur || n < 0 || n >= list.length) return;
      const dir = n > cur ? 1 : -1;
      gsap.to(wrapEl, { autoAlpha: 0, x: -24 * dir, filter: 'blur(4px)', duration: .26, ease: 'power2.in', onComplete() {
        cur = n; Store.setCur(list[n].id); render();
        gsap.fromTo(wrapEl, { autoAlpha: 0, x: 24 * dir, filter: 'blur(4px)' }, { autoAlpha: 1, x: 0, filter: 'blur(0px)', duration: .7, ease: 'expo.out', clearProps: 'filter' });
        gsap.from(wrapEl.querySelectorAll('.opt'), { y: 10, autoAlpha: 0, duration: .6, stagger: .04, ease: 'expo.out', delay: .1 });
        const top = root.querySelector('.qs').getBoundingClientRect().top;
        if (top < 0) ctx.scrollTo(root.querySelector('.qs'), -110);
      } });
    };

    const select = i => {
      const q = list[cur];
      if (!q || S.answers[q.id] !== undefined || i >= q.alternativas.length) return;
      sel = i;
      wrapEl.querySelectorAll('.opt').forEach(o => {
        const on = +o.dataset.i === i;
        o.classList.toggle('sel', on);
        o.setAttribute('aria-checked', String(on));
        o.querySelector('.msg').textContent = on ? 'Selecionada' : '';
      });
      const btn = wrapEl.querySelector('[data-confirm]');
      if (btn && btn.disabled) { btn.disabled = false; gsap.fromTo(btn, { scale: .94 }, { scale: 1, duration: .7, ease: 'elastic.out(1,.5)' }); }
    };

    const confirm = () => {
      const q = list[cur];
      if (sel === null || !q || S.answers[q.id] !== undefined) return;
      const res = Store.answer(q, sel);
      const opts = wrapEl.querySelectorAll('.opt');
      opts.forEach(o => { o.disabled = true; o.classList.remove('sel'); o.querySelector('.msg').textContent = ''; });
      const right = q.anulada ? opts[sel] : opts[q.resposta], picked = opts[sel];
      if (res.ok) {
        right.classList.add('right'); right.querySelector('.msg').textContent = q.anulada ? 'Anulada' : 'Acertou!';
        gsap.fromTo(right, { scale: .98 }, { scale: 1, duration: .9, ease: 'elastic.out(1,.45)' });
      } else {
        picked.classList.add('wrong'); picked.querySelector('.msg').textContent = 'Tua resposta';
        gsap.fromTo(picked, { x: -7 }, { x: 0, duration: .7, ease: 'elastic.out(1,.3)' });
        setTimeout(() => { right.classList.add('right'); right.querySelector('.msg').textContent = 'Correta'; }, 380);
      }
      const after = wrapEl.querySelector('.q-after');
      gsap.to(after, { autoAlpha: 0, y: 8, duration: .2, onComplete() {
        after.innerHTML = feedbackHTML(q, res.ok, res.run);
        gsap.fromTo(after, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .8, ease: 'expo.out' });
        const fb = after.querySelector('.feedback');
        gsap.from(fb, { clipPath: 'inset(0 0 100% 0 round 14px)', duration: .9, ease: 'expo.out' });
        gsap.from(fb.querySelector('.who img'), { yPercent: 40, autoAlpha: 0, duration: 1.1, ease: 'expo.out', delay: .15 });
        gsap.from(fb.querySelectorAll('h3, p, .xp'), { y: 12, autoAlpha: 0, duration: .7, stagger: .07, ease: 'expo.out', delay: .1 });
        if (res.events.length) ctx.reward(res.events, res.ok ? right : picked);
      } });
      paintPager();
    };

    const toggleText = h => {
      const box = h.closest('[data-text]'), open = !box.classList.contains('open');
      box.classList.toggle('open', open); h.setAttribute('aria-expanded', String(open));
      if (open) gsap.fromTo(box.querySelector('.q-text-b'), { autoAlpha: 0, y: -6 }, { autoAlpha: 1, y: 0, duration: .5, ease: 'expo.out' });
      ctx.refresh && ctx.refresh();
    };

    ctx.on(pager, 'click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.q); });
    ctx.on(wrapEl, 'click', e => {
      const o = e.target.closest('.opt');
      if (o && !o.disabled) return select(+o.dataset.i);
      const h = e.target.closest('[data-text-toggle]');
      if (h) return toggleText(h);
      if (e.target.closest('[data-confirm]')) return confirm();
      if (e.target.closest('[data-clear2]')) return clear();
      if (e.target.closest('[data-next]')) return cur < list.length - 1 ? go(cur + 1) : ctx.go(S.focus ? '#/provas' : '#/desempenho');
      const sv = e.target.closest('[data-save-q]');
      if (sv) {
        const q = list[cur], on = !S.saved[q.id];
        S.saved[q.id] = on || undefined; Store.set('saved', S.saved);
        sv.textContent = on ? 'Salva na revisão' : 'Salvar pra revisão';
        ctx.toast(on ? 'Guardada na tua revisão' : 'Tirada da revisão');
      }
    });
    ctx.on(focusEl, 'click', e => { if (e.target.closest('[data-unfocus]')) { Store.set('focus', null); reload(false); } });
    ctx.on(document, 'keydown', e => {
      if (e.target.closest('input, select, textarea') || e.metaKey || e.ctrlKey) return;
      const k = e.key.toUpperCase();
      const i = LETTERS.indexOf(k);
      if (i >= 0 && k.length === 1) { select(i); return; }
      if (k >= '1' && k <= '5') { select(+k - 1); return; }
      const q = list[cur];
      if (e.key === 'Enter' && sel !== null) { e.preventDefault(); confirm(); }
      if (e.key === 'ArrowRight' && q && S.answers[q.id] !== undefined) go(cur + 1);
      if (e.key === 'ArrowLeft') go(cur - 1);
    });

    /* filters */
    const leaveFocus = () => { if (S.focus) Store.set('focus', null); };
    const changed = () => { leaveFocus(); keep(); reload(); };
    const vestBtns = [...root.querySelectorAll('[data-vest]')];
    const disc = $('[data-disc]'), cont = $('[data-cont]');
    const fillCont = () => {
      const cs = bankConts(F.mat);
      if (!cs.includes(F.cont)) F.cont = 'all';
      cont.innerHTML = `<option value="all">Todos os conteúdos</option>${cs.map(c => `<option${c === F.cont ? ' selected' : ''}>${c}</option>`).join('')}`;
    };
    const difSeg = $('[data-dif]'), langSeg = $('[data-lang]');
    const rmin = $('[data-min]'), rmax = $('[data-max]');
    const fill = root.querySelector('.range .fill');
    const span = Math.max(1, YEARS[1] - YEARS[0]);
    const paintRange = e => {
      if (+rmin.value > +rmax.value) { if (e && e.target === rmin) rmin.value = rmax.value; else rmax.value = rmin.value; }
      const a = (rmin.value - YEARS[0]) / span, b = (rmax.value - YEARS[0]) / span;
      fill.style.left = `calc(6px + (100% - 12px) * ${a})`;
      fill.style.width = `calc((100% - 12px) * ${b - a})`;
      $('[data-minl]').textContent = rmin.value;
      $('[data-maxl]').textContent = rmax.value;
    };
    const paintFilters = () => {
      vestBtns.forEach(c => { const on = F.vest.includes(c.dataset.vest); c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on)); });
      disc.value = F.mat; fillCont();
      rmin.value = F.y0; rmax.value = F.y1; paintRange();
      difSeg.querySelectorAll('.chip').forEach(x => { const on = F.dif.includes(x.dataset.d); x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
      langSeg.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x.dataset.l === S.lang));
      root.querySelectorAll('[data-chk]').forEach(i => (i.checked = F.chk.includes(i.dataset.chk)));
    };
    vestBtns.forEach(c => ctx.on(c, 'click', () => {
      const v = c.dataset.vest, on = !F.vest.includes(v);
      if (!on && F.vest.length === 1) { ctx.toast('Deixa pelo menos um vestibular marcado'); return; }
      F.vest = on ? [...F.vest, v] : F.vest.filter(x => x !== v);
      paintFilters(); changed();
    }));
    ctx.on(disc, 'change', () => { F.mat = disc.value; fillCont(); changed(); });
    ctx.on(cont, 'change', () => { F.cont = cont.value; changed(); });
    ctx.on(rmin, 'input', paintRange); ctx.on(rmax, 'input', paintRange);
    const yearsDone = () => { F.y0 = +rmin.value; F.y1 = +rmax.value; changed(); };
    ctx.on(rmin, 'change', yearsDone); ctx.on(rmax, 'change', yearsDone);
    ctx.on(difSeg, 'click', e => {
      const b = e.target.closest('.chip'); if (!b) return;
      const d = b.dataset.d;
      F.dif = F.dif.includes(d) ? F.dif.filter(x => x !== d) : [...F.dif, d];
      paintFilters(); changed();
    });
    ctx.on(langSeg, 'click', e => {
      const b = e.target.closest('.chip'); if (!b || b.dataset.l === S.lang) return;
      Store.set('lang', b.dataset.l); paintFilters(); keep(); reload();
      ctx.toast(`Língua estrangeira: ${LANG_NAME[S.lang].toLowerCase()}`);
    });
    root.querySelectorAll('[data-chk]').forEach(i => ctx.on(i, 'change', () => {
      F.chk = i.checked ? [...F.chk, i.dataset.chk] : F.chk.filter(x => x !== i.dataset.chk);
      changed();
    }));
    const clear = () => {
      Object.assign(F, F0()); $('[data-search]').value = '';
      paintFilters(); changed();
      ctx.toast('Filtros limpos');
    };
    ctx.on($('[data-clear]'), 'click', clear);
    ctx.on($('[data-save]'), 'click', () => { keep(); ctx.toast('Filtro salvo'); });
    const ft = $('[data-ftoggle]'), fl = root.querySelector('.qb-filters');
    ctx.on(ft, 'click', () => { const o = !fl.classList.contains('open'); fl.classList.toggle('open', o); ft.setAttribute('aria-expanded', String(o)); if (o) gsap.fromTo(fl, { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: .5, ease: 'expo.out' }); });
    let tSearch = 0;
    ctx.on($('[data-search]'), 'input', e => { clearTimeout(tSearch); tSearch = setTimeout(() => { F.q = e.target.value.trim(); leaveFocus(); reload(); }, 220); });

    paintFilters();
    reload(true, false);
  },
};

/* ═════════════════════════ Provas ═════════════════════════ */
const examRow = e => {
  const pr = Store.examProgress(e.id);
  return { id: e.id, y: e.ano, v: e.vestibular, ed: `${e.edicao}<i>/</i>${e.curso}`, p: pr.p, pr };
};
Pages.provas = {
  title: 'Provas anteriores — Zênite',
  html: () => {
    const rows = BANK.provas.map(examRow);
    const now = rows.find(r => r.p > 0 && r.p < 1) || rows.find(r => r.p === 0) || rows[0];
    const e = now && examOf(now.id);
    return `
  <div class="page">
    ${appHeader('provas')}
    <main class="wrap">
      <section class="p-head">
        <div>
          <p class="eyebrow" data-a>Acervo${SEP}${YEARS[0]} – ${YEARS[1]}</p>
          <h1 class="p-title serif" data-split>Provas <em>anteriores</em></h1>
        </div>
        <div class="p-right" data-a>
          <div class="chips" data-f role="group" aria-label="Vestibular"><button class="chip on" data-v="all">Todas</button><button class="chip" data-v="UFRGS">UFRGS</button><button class="chip" data-v="PUCRS">PUCRS</button></div>
        </div>
      </section>

      <section class="exam-banner tear-host" data-tearable data-frame aria-label="${now && now.p > 0 ? 'Prova em andamento' : 'Próxima prova'}">
        <canvas class="tear" aria-hidden="true"></canvas>
        <div class="exam-copy">
          ${e ? `<p class="eyebrow" data-a>${now.p > 0 && now.p < 1 ? 'Em andamento' : now.p >= 1 ? 'Concluída' : 'Pra começar'}</p>
          <h2 class="serif" data-split>${examName(e)}</h2>
          <p data-a>${e.edicao}<i>/</i>${e.curso}<i>/</i>${now.p > 0 ? `${now.pr.answered} de ${now.pr.total} questões` : `${now.pr.total} questões`}</p>
          <button class="btn btn-white" data-a data-open="${e.id}">${now.p > 0 && now.p < 1 ? 'Continuar' : now.p >= 1 ? 'Revisar' : 'Começar'} ${ARR}</button>` : ''}
        </div>
      </section>

      <section class="card ed-card">
        <div class="card-h">
          <h2 class="h2 serif" data-a>Por edição</h2>
          <button class="sort" data-sort data-a>Mais recentes primeiro ${SORT}</button>
        </div>
        <div class="ed-table" role="table" aria-label="Provas por edição">
          <div class="ed-row ed-th" role="row" data-a><span role="columnheader">ANO</span><span role="columnheader">VESTIBULAR</span><span role="columnheader">EDIÇÃO</span><span role="columnheader">PROGRESSO</span><span role="columnheader">SITUAÇÃO</span><span></span></div>
          <div class="ed-rows" role="rowgroup"></div>
        </div>
        <p class="note" data-a>As provas da PUCRS usam o gabarito oficial; as anuladas contam como acerto. As da UFRGS usam o gabarito do Zênite até sair o oficial.</p>
      </section>
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    ctx.scene(root.querySelector('.exam-banner'), {
      mode: 2, paper: IMG.athena(), paper2: IMG.sky(), under: IMG.stars, zoom: 1.02, anchor: [.5, 1], sweep: true, sweepDelay: 450, fallbackBg: IMG.athena(),
    });
    const st = { f: 'all', asc: false };
    const rowsEl = root.querySelector('.ed-rows');
    const sortBtn = root.querySelector('[data-sort]');
    const rowHTML = e => {
      const s = e.p >= 1 ? ['done', 'Concluída', 'Revisar'] : e.p > 0 ? ['going', 'Em andamento', 'Continuar'] : ['', 'Não iniciada', 'Começar'];
      return `<div class="ed-row" role="row"><span class="ed-y" role="cell">${e.y}</span><span class="ed-v" role="cell">${e.v}</span><span class="ed-e" role="cell">${e.ed}</span>
        <span class="ed-p" role="cell">${bar(e.p, e.p >= 1 ? 'done' : '')}<span>${e.pr.answered}/${e.pr.total}</span></span>
        <span class="ed-s ${s[0]}" role="cell">${s[1]}${e.p < 1 ? `<small>+${Store.XP.prova} XP ao concluir</small>` : `<small>${e.pr.right} acertos</small>`}</span>
        <button class="link-ne" role="cell" data-open="${e.id}"><span>${s[2]}</span>${NE}</button></div>`;
    };
    const list = () => { let l = BANK.provas.map(examRow).filter(r => st.f === 'all' || r.v === st.f); if (st.asc) l = l.slice().reverse(); return l; };
    const render = animate => {
      const l = list();
      rowsEl.innerHTML = l.length ? l.map(rowHTML).join('') : `<div class="ed-empty"><b>As provas da ${st.f} entram no banco em breve.</b><span>Por enquanto tem UFRGS 2027 e PUCRS Verão 2026 e 2027.</span></div>`;
      if (animate) {
        gsap.from(rowsEl.children, { autoAlpha: 0, y: 14, duration: .7, stagger: .045, ease: 'expo.out' });
        rowsEl.querySelectorAll('.bar>i').forEach((b, i) => gsap.fromTo(b, { '--v': 0 }, { '--v': parseFloat(b.style.getPropertyValue('--v')), duration: 1.2, ease: 'expo.out', delay: .1 + i * .04 }));
      }
    };
    render(false);
    rowsEl.querySelectorAll('.ed-row').forEach(r => r.setAttribute('data-a', ''));
    const swap = () => gsap.to(rowsEl.children, { autoAlpha: 0, y: -8, duration: .22, stagger: .02, ease: 'power2.in', onComplete: () => render(true) });
    ctx.on(root.querySelector('[data-f]'), 'click', e => {
      const b = e.target.closest('.chip');
      if (!b || b.classList.contains('on')) return;
      b.parentElement.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
      st.f = b.dataset.v; swap();
    });
    ctx.on(sortBtn, 'click', () => {
      st.asc = !st.asc;
      sortBtn.classList.toggle('asc', st.asc);
      sortBtn.firstChild.textContent = st.asc ? 'Mais antigas primeiro ' : 'Mais recentes primeiro ';
      swap();
    });
    ctx.on(root, 'click', e => {
      const b = e.target.closest('[data-open]');
      if (!b) return;
      Store.set('focus', b.dataset.open);
      const q = Store.examQs(b.dataset.open).find(x => Store.state.answers[x.id] === undefined);
      if (q) Store.setCur(q.id);
      ctx.go('#/questoes');
    });
  },
};

/* ═════════════════════════ Simulados ═════════════════════════ */
const pad2 = n => String(n).padStart(2, '0');
const clock = s => `${Math.floor(s / 3600)}:${pad2(Math.floor(s / 60) % 60)}:${pad2(s % 60)}`;
const DOWN = '<svg class="dl" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v9M4 7.5L8 11.5l4-4M2.5 14h11"/></svg>';
/* "01 a 07 e 15" */
const ranges = ns => {
  const out = [];
  ns.forEach(n => { const r = out[out.length - 1]; if (r && n === r[1] + 1) r[1] = n; else out.push([n, n]); });
  const t = out.map(([a, b]) => a === b ? pad2(a) : `${pad2(a)} a ${pad2(b)}`);
  return t.length > 1 ? t.slice(0, -1).join(', ') + ' e ' + t[t.length - 1] : t[0];
};
const simStatus = e => {
  const m = Store.state.sims[e.id], total = Store.examQs(e.id).length;
  if (!m || (!m.done && !Object.keys(m.marks).length && !m.time)) return { k: '', t: 'Não iniciado', s: `${total} questões`, go: 'Fazer simulado' };
  if (m.done) return { k: 'done', t: `${m.right} de ${m.total}`, s: `Entregue · ${clock(m.time)}`, go: 'Ver resultado' };
  const n = Object.keys(m.marks).length;
  return { k: 'going', t: 'Em andamento', s: `${n} de ${total} marcadas · ${clock(m.time)}`, go: 'Continuar' };
};

Pages.simulados = {
  title: 'Simulados — Zênite',
  html: () => `
  <div class="page">
    ${appHeader('simulados')}
    <main class="wrap">
      <section class="banner sim-banner tear-host" data-tearable data-frame>
        <canvas class="tear" aria-hidden="true"></canvas>
        <div class="kid" data-kid><img src="${IMG.pensando}" alt="Estudante pensando" width="1100" height="1100"></div>
        <div class="b-copy">
          <p class="eyebrow" data-a>Simulados</p>
          <h1 class="b-title serif" data-split>A prova, como <em>no caderno.</em></h1>
          <p class="b-sub" data-a>Duas colunas, linhas numeradas e cartão-resposta. Ou baixa o PDF original.</p>
        </div>
      </section>

      <section class="card cad-list">
        <div class="card-h">
          <h2 class="h2 serif" data-a>Cadernos</h2>
          <p class="cad-list-sub" data-a>O tempo corre enquanto o caderno está aberto. A correção só aparece quando tu entrega.</p>
        </div>
        <div class="cad-rows">
          ${BANK.provas.map(e => {
            const st = simStatus(e), ls = e.linguas || [];
            return `<article class="cad-row" data-a>
              <span class="pill vest-${e.vestibular.toLowerCase()}">${e.vestibular}</span>
              <div class="cad-row-t"><h3>${e.vestibular} ${e.ano}<span>${e.edicao}</span></h3><p>${e.curso}<i>/</i>${new Date(e.data + 'T12:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}</p></div>
              <div class="cad-row-l">${ls.length > 1 ? `<div class="chips" role="group" aria-label="Língua estrangeira" data-lang-of="${e.id}">${ls.map(l => `<button class="chip${Store.langFor(e.id) === l ? ' on' : ''}" data-l="${l}" aria-pressed="${Store.langFor(e.id) === l}">${LANG_NAME[l]}</button>`).join('')}</div>` : ls.length ? `<span class="cad-lang">${LANG_NAME[ls[0]]}</span>` : ''}</div>
              <div class="cad-row-s ${st.k}"><b>${st.t}</b><small>${st.s}</small></div>
              <div class="cad-row-a">
                ${e.pdf ? `<a class="cad-pdf" href="${e.pdf}" download>${DOWN}<span>Baixar PDF</span></a>` : ''}
                <button class="btn btn-blue" data-sim="${e.id}">${st.go} ${ARR}</button>
              </div>
            </article>`;
          }).join('')}
        </div>
        <p class="note" data-a>Ao entregar, as marcações entram no teu banco: +${Store.XP.acerto} XP por acerto novo e +${Store.XP.prova} XP quando a prova inteira fica respondida.</p>
      </section>
    </main>
    ${appFoot()}
  </div>`,
  mount(root, ctx) {
    ctx.scene(root.querySelector('.sim-banner'), { mode: 0, paper: IMG.sky(), under: IMG.stars, zoom: 1.5, anchor: [.97, .98], fallbackBg: IMG.sky() });
    ctx.on(root.querySelector('.cad-rows'), 'click', e => {
      const l = e.target.closest('[data-lang-of] .chip');
      if (l) {
        if (l.classList.contains('on')) return;
        Store.set('lang', l.dataset.l);
        root.querySelectorAll('[data-lang-of]').forEach(g => g.querySelectorAll('.chip').forEach(c => { const on = Store.langFor(g.dataset.langOf) === c.dataset.l; c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on)); }));
        gsap.fromTo(l, { scale: .92 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.5)' });
        ctx.toast(`Língua estrangeira: ${LANG_NAME[l.dataset.l].toLowerCase()}`);
        return;
      }
      const b = e.target.closest('[data-sim]');
      if (b) { Store.set('simId', b.dataset.sim); ctx.go('#/caderno'); }
    });
  },
};

/* ── the caderno: the exam laid out like the printed booklet ── */
const cadExam = () => examOf(Store.state.simId) || BANK.provas.find(e => Store.state.sims[e.id] && !Store.state.sims[e.id].done) || BANK.provas[0];

/* every piece of the booklet, in reading order; k = keep with the next piece */
function cadUnits(e, qs) {
  const U = [], put = (h, k) => U.push({ h, k: !!k });
  const uses = {};
  qs.forEach(q => q.texto.forEach(t => (uses[t] = uses[t] || []).push(q.n)));
  const seen = new Set();
  let mat = null;
  qs.forEach(q => {
    if (q.materia !== mat) { mat = q.materia; put(`<h3 class="cad-sec">${mat}</h3>`, 1); }
    q.texto.forEach(id => {
      const t = BANK.textos[id];
      if (!t || seen.has(id)) return;
      seen.add(id);
      const ns = uses[id];
      put(`<p class="cad-instr"><b>Instrução:</b> ${ns.length > 1 ? `As questões ${ranges(ns)} estão relacionadas` : `A questão ${pad2(ns[0])} está relacionada`} ao texto abaixo.</p>`, 1);
      const key = x => norm(x).replace(/[^a-z0-9]/g, '').slice(0, 24);
      if (t.title && !(t.lines[0] && key(t.lines.slice(0, 2).join(' ')).startsWith(key(t.title)))) put(`<p class="cad-ttl">${t.title}</p>`, 1);
      if (t.intro) put(`<p class="cad-intro">${t.intro}</p>`, 1);
      if (t.author) put(`<p class="cad-by">${t.author}</p>`, 1);
      if (t.img) put(`<figure class="cad-fig"><img src="${t.img}" alt=""></figure>`);
      t.lines.forEach((l, i) => {
        if (t.numbered) put(`<div class="cad-ln"><i>${(i + 1) % 5 === 0 ? pad2(i + 1) : ''}</i><span>${l}</span></div>`, i === 0);
        else if (t.verse) put(`<p class="cad-vs">${l || '&nbsp;'}</p>`, i === 0);
        else put(`<p class="cad-pr">${l}</p>`, i === 0);
      });
      if (t.nota) put(`<p class="cad-note">${t.nota}</p>`);
      if (t.src) put(`<p class="cad-src">${t.src}</p>`);
    });
    const [b0, ...bs] = q.enunciado;
    put(`<div class="cad-q" id="cq-${q.id}"><b class="cad-n">${pad2(q.n)}.</b>${b0 ? blockHTML(b0) : ''}</div>`, 1);
    bs.forEach(b => put(`<div class="cad-qb">${blockHTML(b)}</div>`, 1));
    put(`<div class="cad-opts" data-q="${q.id}">${q.alternativas.map((t, i) => `<button class="cad-opt${t.startsWith('<img') ? ' img' : ''}" data-i="${i}" aria-pressed="false"><span class="bub">${LETTERS[i]}</span><span class="t">${t}</span></button>`).join('')}</div>`);
  });
  return U;
}

Pages.caderno = {
  title: 'Simulado — Zênite',
  html: () => {
    const e = cadExam();
    if (!e) return `<div class="page">${appHeader('simulados')}<main class="wrap"><p class="cad-wait">Nenhuma prova no banco ainda.</p></main>${appFoot()}</div>`;
    const qs = Store.examQs(e.id), lg = Store.langFor(e.id);
    return `
  <div class="page cad-page">
    ${appHeader('simulados')}
    <main class="wrap">
      <section class="p-head cad-head">
        <div>
          <p class="eyebrow" data-a><a href="#/simulados">Simulados</a>${SEP}${e.vestibular} ${e.ano}${SEP}${e.edicao}</p>
          <h1 class="p-title serif" data-split>${e.vestibular} <em>${e.ano}</em></h1>
        </div>
        <p class="cad-head-r" data-a>${qs.length} questões${lg ? `<i>/</i>${LANG_NAME[lg]}` : ''}<i>/</i>${e.gabarito === 'oficial' ? 'gabarito oficial' : 'gabarito do Zênite'}</p>
      </section>
      <div class="cad">
        <div class="cad-sheets" data-sheets aria-label="Caderno de questões"><p class="cad-wait">Montando o caderno…</p></div>
        <aside class="cad-side" data-side aria-label="Cartão-resposta">
          <div class="cad-card">
            <div class="cad-time"><span>Tempo de prova</span><b data-clock>0:00:00</b></div>
            <div class="cad-count"><span data-cnt></span><div class="cad-prog"><i></i></div></div>
            <div class="cad-res" data-res hidden></div>
            <p class="cad-card-h">Cartão-resposta</p>
            <div class="cad-grid" data-grid>${qs.map(q => `<button data-go="${q.id}" aria-label="Questão ${q.n}"><i>${pad2(q.n)}</i><b></b></button>`).join('')}</div>
            <div class="cad-acts">
              <button class="btn btn-blue btn-full" data-hand>Entregar prova ${ARR}</button>
              <div class="cad-links">${e.pdf ? `<a href="${e.pdf}" download>${DOWN}<span>Baixar PDF</span></a>` : ''}<a href="#/simulados">Sair do caderno</a></div>
            </div>
          </div>
        </aside>
        <button class="cad-fab" data-fab aria-expanded="false"><span data-fab-t></span><b data-fab-c></b></button>
      </div>
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    const e = cadExam();
    if (!e) return;
    Store.set('simId', e.id);
    const S = Store.state, qs = Store.examQs(e.id), byId = Object.fromEntries(qs.map(q => [q.id, q]));
    let m = Store.sim(e.id);
    const $ = s => root.querySelector(s);
    const sheets = $('[data-sheets]'), side = $('[data-side]'), grid = $('[data-grid]'), clockEl = $('[data-clock]'), resEl = $('[data-res]'), hand = $('[data-hand]'), fab = $('[data-fab]');
    const units = cadUnits(e, qs);
    const head = `<span><b>${e.vestibular}</b> – Vestibular ${e.ano}</span><span>${e.edicao}</span>`;

    /* ── lay the pieces out on A4 sheets with two columns (one column on phones) ── */
    let laid = 0;
    const layout = () => {
      const anchor = [...sheets.querySelectorAll('.cad-q')].find(x => x.getBoundingClientRect().bottom > 90);
      const keepY = anchor && anchor.getBoundingClientRect().top;
      const W = sheets.clientWidth;
      laid = W;
      sheets.innerHTML = '';
      const nodes = units.map(u => { const d = document.createElement('div'); d.innerHTML = u.h; return d.firstElementChild; });
      if (W < 700) {
        const one = document.createElement('div');
        one.className = 'cad-sheet flow';
        one.innerHTML = `<header class="cad-ph">${head}</header><div class="cad-col"></div>`;
        sheets.appendChild(one);
        nodes.forEach(n => one.lastChild.appendChild(n));
      } else {
        const H = Math.round(W * 1.414);
        let page = 0, col = null, cols = [];
        const newPage = () => {
          page++;
          const p = document.createElement('section');
          p.className = 'cad-sheet';
          p.style.height = H + 'px';
          p.innerHTML = `<header class="cad-ph">${head}</header><div class="cad-cols"><div class="cad-col"></div><div class="cad-col"></div></div><footer class="cad-pf">${page}</footer>`;
          sheets.appendChild(p);
          cols = [...p.querySelectorAll('.cad-col')];
          col = cols[0];
        };
        const next = () => { if (col === cols[0]) col = cols[1]; else newPage(); };
        const over = () => col.scrollHeight > col.clientHeight + 1;
        newPage();
        /* groups: a piece marked k stays with the one after it */
        const groups = [];
        let g = [];
        units.forEach((u, i) => { g.push(nodes[i]); if (!u.k) { groups.push(g); g = []; } });
        if (g.length) groups.push(g);
        groups.forEach(gr => {
          const had = col.children.length;
          gr.forEach(n => col.appendChild(n));
          if (!over()) return;
          if (had) { next(); gr.forEach(n => col.appendChild(n)); if (!over()) return; }
          /* too tall for one column: let it run piece by piece */
          gr.forEach(n => { col.appendChild(n); if (over() && col.children.length > 1) { next(); col.appendChild(n); } });
        });
      }
      paint();
      if (anchor) { const a = document.getElementById(anchor.id); if (a) window.scrollBy(0, a.getBoundingClientRect().top - keepY); }
      ctx.refresh();
    };

    /* ── marks, answer sheet, result ── */
    const right = q => q.anulada ? -1 : q.resposta;
    function paint() {
      const done = m.done, n = Object.keys(m.marks).length;
      sheets.querySelectorAll('.cad-opts').forEach(box => {
        const q = byId[box.dataset.q], a = m.marks[q.id];
        box.classList.toggle('graded', done);
        box.querySelectorAll('.cad-opt').forEach(o => {
          const i = +o.dataset.i, on = a === i;
          o.classList.toggle('on', on);
          o.setAttribute('aria-pressed', String(on));
          o.classList.toggle('ok', done && (q.anulada ? on : i === q.resposta));
          o.classList.toggle('bad', done && on && !Store.isRight(q, i));
          o.disabled = done;
        });
        const q0 = document.getElementById('cq-' + q.id);
        if (q0) q0.dataset.st = done ? (a === undefined ? 'blank' : Store.isRight(q, a) ? 'ok' : 'bad') : '';
      });
      grid.querySelectorAll('[data-go]').forEach(b => {
        const q = byId[b.dataset.go], a = m.marks[q.id];
        b.querySelector('b').textContent = a === undefined ? '' : LETTERS[a];
        b.className = a === undefined ? (done ? 'blank' : '') : done ? (Store.isRight(q, a) ? 'ok' : 'bad') : 'on';
        b.title = done && a === undefined ? `Em branco · gabarito ${q.anulada ? 'anulada' : LETTERS[right(q)]}` : done && !Store.isRight(q, a) ? `Gabarito ${LETTERS[right(q)]}` : '';
      });
      $("[data-cnt]").textContent = done ? `${n} de ${qs.length} marcadas · entregue` : `${n} de ${qs.length} marcadas`;
      side.querySelector('.cad-prog>i').style.transform = `scaleX(${n / qs.length})`;
      $('[data-fab-t]').textContent = done ? `${m.right} de ${m.total} acertos` : `${n} de ${qs.length} marcadas`;
      $('[data-fab-c]').textContent = clock(m.time);
      hand.hidden = done;
      resEl.hidden = !done;
      if (done) resEl.innerHTML = resultHTML();
    }
    const resultHTML = () => {
      const mats = [...new Set(qs.map(q => q.materia))].map(mt => {
        const l = qs.filter(q => q.materia === mt), r = l.filter(q => Store.isRight(q, m.marks[q.id])).length;
        return `<li><span>${mt}</span>${bar(r / l.length, r / l.length >= .6 ? 'done' : '')}<b>${r}/${l.length}</b></li>`;
      }).join('');
      return `<p class="eyebrow">Resultado</p><p class="cad-score serif"><b>${m.right}</b> de ${m.total}</p>
        <p class="cad-score-s">${pct(m.right / m.total)}% de acerto · ${m.total - m.answered} em branco · ${clock(m.time)}</p>
        <ul class="cad-mats">${mats}</ul>
        <p class="cad-legend"><i class="ok"></i>certa<i class="bad"></i>errada<i class="blank"></i>em branco</p>
        <button class="btn btn-dark btn-full" data-redo>Refazer o simulado ${ARR}</button>`;
    };

    ctx.on(sheets, 'click', ev => {
      const o = ev.target.closest('.cad-opt');
      if (!o || m.done) return;
      const q = o.closest('.cad-opts').dataset.q;
      m = Store.mark(e.id, q, +o.dataset.i);
      paint();
      if (o.classList.contains('on')) gsap.fromTo(o.querySelector('.bub'), { scale: .6 }, { scale: 1, duration: .55, ease: 'back.out(3)' });
      disarm();
    });
    const goTo = id => { const el = document.getElementById('cq-' + id); if (el) ctx.scrollTo(el, -110); };
    ctx.on(grid, 'click', ev => { const b = ev.target.closest('[data-go]'); if (b) { goTo(b.dataset.go); closeSide(); } });

    /* handing in asks twice when there are blanks */
    let armed = 0;
    const disarm = () => { if (armed) { clearTimeout(armed); armed = 0; hand.firstChild.textContent = 'Entregar prova '; hand.classList.remove('armed'); } };
    ctx.on(hand, 'click', () => {
      const blank = qs.length - Object.keys(m.marks).length;
      if (blank && !armed) {
        hand.firstChild.textContent = `${blank} em branco. Entregar? `;
        hand.classList.add('armed');
        armed = setTimeout(disarm, 4000);
        return;
      }
      disarm();
      const res = Store.finishSim(e.id);
      m = Store.sim(e.id);
      paint();
      gsap.from(resEl, { autoAlpha: 0, y: 14, duration: .8, ease: 'expo.out' });
      gsap.from(sheets.querySelectorAll('.cad-opt.ok, .cad-opt.bad'), { scale: .97, duration: .6, stagger: .004, ease: 'expo.out' });
      ctx.toast(`Prova entregue: ${res.right} de ${res.total}`);
      if (res.events.length) ctx.reward(res.events, resEl);
    });
    ctx.on(side, 'click', ev => {
      if (!ev.target.closest('[data-redo]')) return;
      m = Store.resetSim(e.id);
      paint();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      ctx.toast('Caderno limpo. Boa prova!');
    });

    /* phones: the answer sheet opens from a button at the bottom */
    const closeSide = () => { side.classList.remove('open'); fab.setAttribute('aria-expanded', 'false'); };
    ctx.on(fab, 'click', () => { const o = !side.classList.contains('open'); side.classList.toggle('open', o); fab.setAttribute('aria-expanded', String(o)); if (o) gsap.fromTo(side, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, ease: 'expo.out' }); });

    /* the clock runs while the caderno is open and the tab is visible */
    let tick = 0;
    const iv = setInterval(() => {
      if (m.done || document.hidden) return;
      m.time++;
      clockEl.textContent = clock(m.time);
      $('[data-fab-c]').textContent = clock(m.time);
      if (++tick % 15 === 0) Store.save();
      if (m.time % 60 === 0) { const ev = Store.bumpMission('foco'); if (ev) ctx.reward([ev], clockEl); }
    }, 1000);
    ctx.cleanup.push(() => { clearInterval(iv); Store.save(); });
    clockEl.textContent = clock(m.time);

    /* wait for the figures, so the sheets are measured with them */
    const imgs = [...new Set(units.flatMap(u => [...u.h.matchAll(/src="([^"]+)"/g)].map(x => x[1])))];
    Promise.all(imgs.map(src => new Promise(r => { const im = new Image(); im.onload = im.onerror = r; im.src = src; }))).then(() => {
      if (!root.isConnected) return;
      layout();
      gsap.from(sheets.children, { autoAlpha: 0, y: 24, duration: .8, stagger: .06, ease: 'expo.out' });
    });
    let rt = 0;
    ctx.on(window, 'resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (Math.abs(sheets.clientWidth - laid) > 2) layout(); }, 200); });
  },
};

/* ═════════════════════════ Revisão ═════════════════════════ */
const DIF_TONE = { 'Fácil': 'green', 'Média': 'orange', 'Difícil': 'red' };
Pages.revisao = {
  title: 'Revisão — Zênite',
  html: () => {
    const [top, ...rest] = D.REVIEW;
    const done = Store.state.missions.erros || 0;
    return `
  <div class="page">
    ${appHeader('revisao')}
    <main class="wrap">
      <section class="p-head">
        <div>
          <p class="eyebrow" data-a>Revisão${SEP}${dateLong}</p>
          <h1 class="p-title serif" data-split>O que revisar <em>hoje?</em></h1>
        </div>
        <a href="#/desempenho" class="btn btn-dark" style="width:219px;margin-bottom:8px" data-a>Ver desempenho ${ARR}</a>
      </section>

      <section class="rev-banner" data-frame>
        <div class="navy-panel">
          <p class="eyebrow">${top.d}${SEP}${top.e} erros</p>
          <h2 class="serif">${top.t}</h2>
          <p>Refaz cinco questões sobre as funções das organelas.</p>
          <div class="acts"><a href="#/questoes" class="btn btn-navy">Revisar agora ${ARR}</a><span class="xp">+${Store.XP.revisao * 5} XP</span></div>
        </div>
        <div class="tear-host rev-img" data-tearable>
          <canvas class="tear" aria-hidden="true"></canvas>
          <div class="kid" data-kid><img src="${IMG.lendo}" alt="Estudante lendo um livro" width="1100" height="1100"></div>
        </div>
      </section>

      <section class="card next-card">
        <div class="next-head">
          <h2 class="h2 serif" data-a>Próximos assuntos</h2>
          <div class="goal" data-a><div class="row"><span>Meta do dia</span><span>${done} de 5 erros revisados</span></div>${bar(done / 5)}</div>
        </div>
        <ol class="next-list">
          ${rest.map((r, i) => `<li data-a><span class="n">0${i + 2}</span><h3>${r.t}</h3><span class="d">${r.d}</span><span class="pill dif tone t-${DIF_TONE[r.dif]}">${r.dif}</span><span class="e">${r.e} erros</span><a href="#/questoes" class="link-ne"><span>Revisar</span>${NE}</a></li>`).join('')}
        </ol>
      </section>
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    ctx.scene(root.querySelector('.rev-img'), { mode: 1, paper: IMG.sky(), under: IMG.stars, zoom: 1.04, anchor: [.62, .5], fallbackBg: IMG.sky() });
  },
};

window.Pages = Pages;
window.ZIcons = { ARR, NE, GLYPH, CHECK, MOON, SUN, NAV, I, themeBtn };
})();
