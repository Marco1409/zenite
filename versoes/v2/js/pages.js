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
        <span class="streak" title="Dias seguidos estudando"><i class="dot"></i><span data-live="streak">${Store.state.streak} dias</span></span>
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
        ${statCard('green', 'Taxa de acerto', 'check', '85%', '437 acertos em 515 questões', { count: 85, suffix: '%' })}
        ${statCard('purple', 'Questões feitas', 'list', '515', '312 UFRGS&nbsp; / &nbsp;203 PUCRS', { count: 515 })}
        ${statCard('orange', 'Sequência', 'flame', `${S.streak} dias`, `Recorde pessoal · estuda hoje pra manter`, { count: S.streak, suffix: ' dias' })}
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
const BADGES = [
  { id: 'primeira', t: 'Primeira prova completa', s: 'PUCRS 2021 · Verão', icon: 'medal', tone: 'orange' },
  { id: 'dez', t: 'Dez acertos seguidos', s: 'Citologia, sem errar', icon: 'flame', tone: 'red' },
  { id: 'cem-bio', t: '100 questões de Biologia', s: '215 feitas', icon: 'book', tone: 'green' },
  { id: 'seq30', t: 'Um mês sem parar', s: '30 dias de sequência', icon: 'sun', tone: 'blue', goal: 30, key: 'streak' },
  { id: 'todas', t: 'Passou por tudo', s: 'Uma prova de cada ano', icon: 'target', tone: 'purple', goal: 32, have: 6 },
  { id: 'n30', t: 'Chegou ao Zênite', s: 'Nível 30', icon: 'apex', tone: 'blue', goal: 30, key: 'level' },
];
const LADDER = [['Aurora', '1 a 9', 'sun', 'orange'], ['Cometa', '10 a 19', 'comet', 'purple'], ['Constelação', '20 a 29', 'const', 'blue'], ['Zênite', '30 em diante', 'apex', 'green']];

Pages.perfil = {
  title: 'Marco Antonio — Zênite',
  html: () => {
    const L = Store.level(), S = Store.state;
    const badge = b => {
      const unlocked = S.badges.includes(b.id);
      let have = b.have || 0;
      if (b.key === 'streak') have = S.streak;
      if (b.key === 'level') have = L.n;
      return `<div class="badge t-${b.tone}${unlocked ? '' : ' locked'}"><span class="ic">${unlocked ? I[b.icon] : I.lock}</span><div><b>${b.t}</b><span>${unlocked ? b.s : `${have} de ${b.goal} · ${b.s}`}</span>${unlocked ? '' : bar(have / b.goal, 't-' + b.tone)}</div></div>`;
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
          ${statCard('orange', 'Sequência', 'flame', `${S.streak} dias`, 'Recorde pessoal', { count: S.streak, suffix: ' dias' })}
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
                  <svg viewBox="0 0 200 200" aria-hidden="true"><circle class="bad" cx="100" cy="100" r="86"/><circle class="val" cx="100" cy="100" r="86" pathLength="100" stroke-dasharray="85 100" data-donut/></svg>
                  <b><span data-count="515">515</span><small>questões</small></b>
                </div>
                <ul class="legend">
                  <li><i class="d"></i><span>Acertos</span><em>437    /    85%</em></li>
                  <li><i class="d b"></i><span>Erros</span><em>78    /    15%</em></li>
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
            <div class="card-h"><h2 class="h2 serif">Conquistas</h2><span class="xp-goal">${S.badges.length} de ${BADGES.length}</span></div>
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
    ctx.onEnter(donut, () => gsap.fromTo(donut, { strokeDasharray: '0 100' }, { strokeDasharray: '85 100', duration: 1.8, ease: 'expo.out' }));
  },
};

/* ═════════════════════════ Desempenho ═════════════════════════ */
const lastDays = (() => { const out = []; for (let i = 12; i >= 0; i--) { const d = new Date(today); d.setDate(d.getDate() - i); out.push(d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })); } return out; })();
const CH = { W: 600, H: 250, x0: 46, x1: 590, yTop: 14, yBot: 212, lo: 70, hi: 90 };

function lineChart(series) {
  const { W, H, x0, x1, yTop, yBot, lo, hi } = CH;
  const ys = v => yBot - (v - lo) / (hi - lo) * (yBot - yTop);
  const xs = i => x0 + (x1 - x0) * i / (series.length - 1);
  const pts = series.map((v, i) => [xs(i), ys(v)]);
  const path = 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
  const area = path + ` L${x1} ${yBot} L${x0} ${yBot} Z`;
  return `
  <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Taxa de acerto: ${series[0]}% no começo do período, ${series[series.length - 1]}% agora">
    <defs><linearGradient id="perfFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--blue)" stop-opacity=".16"/><stop offset="1" stop-color="var(--blue)" stop-opacity="0"/></linearGradient></defs>
    <g class="grid">${[90, 85, 80, 75, 70].map(v => `<line x1="${x0}" x2="${x1}" y1="${ys(v)}" y2="${ys(v)}"/><text class="ylab" x="0" y="${ys(v) + 4}">${v}%</text>`).join('')}</g>
    ${lastDays.map((l, i) => i % 2 ? '' : `<text class="xlab" x="${xs(i)}" y="${H - 4}" text-anchor="middle">${l}</text>`).join('')}
    <line class="goal" x1="${x0}" x2="${x1}" y1="${ys(85)}" y2="${ys(85)}"/>
    <text class="goal-lab" x="${x1}" y="${ys(85) - 14}">Meta 85%</text>
    <path class="area" d="${area}"/>
    <path class="line" d="${path}" pathLength="1"/>
    ${pts.map((p, i) => `<circle class="${i === pts.length - 1 ? 'end' : 'pt'}" cx="${p[0]}" cy="${p[1]}" r="${i === pts.length - 1 ? 5.5 : 3}"/>`).join('')}
    <line class="hover-line" x1="0" x2="0" y1="${yTop}" y2="${yBot}"/>
  </svg>`;
}

function subjTable(p) {
  const row = (s, cls) => `
    <span class="nm">${cls === 'main' ? '<i class="dot"></i>' : ''}${s.name}</span>
    <span class="num r">${s.done}</span><span class="num r">${s.right}</span><span class="num r${s.wrong ? ' bad' : ''}">${s.wrong}</span>
    <span class="st-rate">${bar(s.rate, 't-' + s.tone)}<span>${pct(s.rate)}%</span></span>`;
  return p.subjects.map(s => `
    <div class="st-subj t-${s.tone}" data-subj="${s.id}">
      <button class="st-main st-row" aria-expanded="false">${row(s, 'main')}<span class="st-chev">${CHEV}</span></button>
      <div class="st-topics" hidden><div class="st-topics-in">
        ${s.topics.slice().sort((a, b) => b.done - a.done).map(t => `<div class="st-topic st-row">${row(t, 'sub')}<span></span></div>`).join('')}
      </div></div>
    </div>`).join('');
}

function topicsList(p) {
  const tones = ['red', 'orange', 'purple', 'blue', 'teal', 'green'];
  return p.worstTopics.slice(0, 6).map((t, i) => `<li class="t-${tones[i]}"><span class="n">0${i + 1}</span><b>${t.name}<small>${t.subject}</small></b><em>${t.wrong} erros<small>de ${t.done} feitas</small></em></li>`).join('');
}

function pairsHTML(list) {
  return list.map(x => `<div class="pair" data-a title="${x.name}: UFRGS ${pct(x.u)}%, PUCRS ${pct(x.p)}%"><b>${x.name}</b><div class="bars">${bar(x.u, 'u')}${bar(x.p, 'p')}</div><span class="v u">${pct(x.u)}%</span><span class="v p">${pct(x.p)}%</span></div>`).join('');
}

Pages.desempenho = {
  title: 'Desempenho — Zênite',
  html: () => {
    const p = D.perf('all');
    const pr = D.pairs();
    const gap = pr.slice().sort((a, b) => (b.u - b.p) - (a.u - a.p))[0];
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
        ${statCard('green', 'Taxa de acerto', 'check', pct(p.rate) + '%', 'Subiu 3 pontos percentuais', { count: pct(p.rate), suffix: '%', k: 'rate', ks: 'delta' })}
        ${statCard('blue', 'Questões no período', 'bars', p.done, `${p.ufrgsDone} UFRGS&nbsp; / &nbsp;${p.pucrsDone} PUCRS`, { count: p.done, k: 'done', ks: 'sub' })}
        ${statCard('purple', 'Melhor área', 'list', p.best.name, `${pct(p.best.rate)}% de acerto`, { word: 1, k: 'best', ks: 'bestv' })}
        ${statCard('orange', 'Ponto de atenção', 'medal', p.worst.name, `${pct(p.worst.rate)}% de acerto`, { word: 1, k: 'worst', ks: 'worstv' })}
      </section>

      <section class="grid2">
        <div class="card">
          <h2 class="h2 serif" data-a>Acerto por área</h2>
          <div class="area-bars" data-k="areas">${p.subjects.map(s => `<div class="area-row" data-a data-id="${s.id}"><b>${s.name}</b>${bar(s.rate, 't-' + s.tone)}<span>${pct(s.rate)}%</span></div>`).join('')}</div>
        </div>
        <div class="card">
          <h2 class="h2 serif" data-a>Evolução da taxa de acerto</h2>
          <div class="chart" data-a data-k="chart">${lineChart(D.SERIES.all)}<div class="chart-tip"></div></div>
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
          <div class="pairs">${pairsHTML(pr)}</div>
          <p class="note" data-a>A maior diferença está em ${gap.name}. Na PUCRS, são ${pct(gap.u) - pct(gap.p)} pontos a menos.</p>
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
    const series = () => D.SERIES[st.v];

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
      const n = tmp.querySelector('svg'), o = chartBox.querySelector('svg');
      const dur = { duration: 1.1, ease: 'expo.inOut' };
      gsap.to(o.querySelector('.line'), { attr: { d: n.querySelector('.line').getAttribute('d') }, ...dur });
      gsap.to(o.querySelector('.area'), { attr: { d: n.querySelector('.area').getAttribute('d') }, ...dur });
      const op = o.querySelectorAll('.pt, .end'), np = n.querySelectorAll('.pt, .end');
      op.forEach((c, i) => gsap.to(c, { attr: { cy: np[i].getAttribute('cy') }, ...dur, delay: i * .015 }));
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
    ctx.on(subjBox, 'click', e => { const b = e.target.closest('.st-main'); if (b) toggle(b.parentElement); });
    const openFirst = () => { const first = subjBox.querySelector('[data-subj="bio"]'); if (first && !first.classList.contains('open')) toggle(first); };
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
      const p = D.perf(st.v);
      ctx.countFromTo($('rate'), pct(p.rate), '%');
      ctx.countFromTo($('done'), p.done, '');
      ctx.swapText($('delta'), { all: 'Subiu 3 pontos percentuais', ufrgs: 'Subiu 4 pontos percentuais', pucrs: 'Subiu 2 pontos percentuais' }[st.v]);
      ctx.swapText($('sub'), st.v === 'all' ? `${p.ufrgsDone} UFRGS&nbsp; / &nbsp;${p.pucrsDone} PUCRS` : st.v === 'ufrgs' ? 'Só provas da UFRGS' : 'Só provas da PUCRS');
      ctx.swapText($('best'), p.best.name);
      ctx.swapText($('bestv'), `${pct(p.best.rate)}% de acerto`);
      ctx.swapText($('worstv'), `${pct(p.worst.rate)}% de acerto`);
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
      /* subject table: keep open rows open, update every number */
      p.subjects.forEach(s => {
        const el = subjBox.querySelector(`[data-subj="${s.id}"]`);
        const nums = el.querySelectorAll('.st-main .num');
        ctx.countFromTo(nums[0], s.done, ''); ctx.countFromTo(nums[1], s.right, ''); ctx.countFromTo(nums[2], s.wrong, '');
        gsap.to(el.querySelector('.st-main .bar>i'), { '--v': s.rate, duration: 1, ease: 'expo.out' });
        ctx.countFromTo(el.querySelector('.st-main .st-rate>span'), pct(s.rate), '%');
        const sorted = s.topics.slice().sort((a, b) => b.done - a.done);
        el.querySelectorAll('.st-topic').forEach((row, i) => {
          const t = sorted.find(x => x.name === row.querySelector('.nm').textContent) || sorted[i];
          const n = row.querySelectorAll('.num');
          n[0].textContent = t.done; n[1].textContent = t.right; n[2].textContent = t.wrong; n[2].classList.toggle('bad', t.wrong > 0);
          gsap.to(row.querySelector('.bar>i'), { '--v': t.rate, duration: 1, ease: 'expo.out' });
          row.querySelector('.st-rate>span').textContent = pct(t.rate) + '%';
        });
      });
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

Pages.questoes = {
  title: 'Banco de questões — Zênite',
  html: () => `
  <div class="page">
    ${appHeader('questoes')}
    <main class="wrap">
      <section class="p-head line">
        <div>
          <p class="eyebrow" data-a>UFRGS e PUCRS${SEP}2011 – 2026</p>
          <h1 class="p-title serif" data-split>Banco de <em>questões</em></h1>
        </div>
        <label class="search" data-a>${SEARCH}<span class="sr">Buscar no enunciado</span><input type="search" placeholder="Buscar no enunciado" data-search></label>
      </section>

      <div class="qb">
        <button class="qb-filters-toggle" data-ftoggle aria-expanded="false">Filtros <span>${CHEV.replace('<svg', '<svg style="width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6"')}</span></button>
        <aside class="card qb-filters" aria-label="Filtros" data-a>
          <div class="fl-head"><h2 class="serif">Filtros</h2><button data-clear>Limpar</button></div>
          <div class="fl-group"><p>Vestibular</p>
            <div class="fl-two"><button class="check-chip on" data-vest="ufrgs" aria-pressed="true">${CHECK}UFRGS</button><button class="check-chip on" data-vest="pucrs" aria-pressed="true">${CHECK}PUCRS</button></div>
          </div>
          <div class="fl-group"><p>Disciplina</p>
            <div class="select"><select aria-label="Disciplina" data-disc><option>Biologia</option><option>Química</option><option>Física</option><option>Matemática</option><option>História</option><option>Geografia</option><option>Linguagens</option></select>${CHEV}</div>
          </div>
          <div class="fl-group"><p>Conteúdo</p>
            <div class="select"><select aria-label="Conteúdo" data-cont><option>Citologia</option><option>Genética</option><option>Ecologia</option><option>Fisiologia humana</option><option>Evolução</option><option>Botânica</option></select>${CHEV}</div>
          </div>
          <div class="fl-group"><p>Ano da prova</p>
            <div class="range" data-range><span class="trk"></span><span class="fill"></span>
              <input type="range" min="2011" max="2026" value="2016" aria-label="Ano inicial" data-min>
              <input type="range" min="2011" max="2026" value="2026" aria-label="Ano final" data-max>
            </div>
            <div class="range-labels"><span data-minl>2016</span><span data-maxl>2026</span></div>
          </div>
          <div class="fl-group"><p>Dificuldade</p>
            <div class="seg chips" role="group" aria-label="Dificuldade"><button class="chip">Fácil</button><button class="chip on">Média</button><button class="chip">Difícil</button></div>
          </div>
          <div class="checks">
            ${['Só não respondidas', 'Só as que errei', 'Questões salvas'].map(t => `<label class="cb"><input type="checkbox"><span class="box">${CHECK}</span>${t}</label>`).join('')}
          </div>
          <button class="btn btn-dark fl-save" data-save>Salvar este filtro ${ARR}</button>
        </aside>
        <section class="card qs" aria-live="polite" data-a>
          <div class="qs-head"><b>Sessão de 25 questões</b><span data-count-ans></span></div>
          <div class="pager" aria-label="Questões da sessão">${D.Q.map((q, i) => `<button data-q="${i + 1}" aria-label="Questão ${i + 1}">${i + 1}</button>`).join('')}</div>
          <div class="q-wrap"></div>
        </section>
      </div>
    </main>
    ${appFoot()}
  </div>`,
  mount(root, ctx) {
    const S = Store.state;
    let cur = S.cur || 5, sel = null;
    const wrapEl = root.querySelector('.q-wrap');
    const pager = root.querySelector('.pager');
    const countEl = root.querySelector('[data-count-ans]');

    const paintPager = () => {
      pager.querySelectorAll('button').forEach(b => {
        const n = +b.dataset.q, a = S.answers[n], q = D.Q[n - 1];
        b.className = (a === undefined ? '' : a === q.ans ? 'ok' : 'bad') + (n === cur ? ' cur' : '');
        b.setAttribute('aria-current', n === cur ? 'step' : 'false');
      });
      countEl.textContent = `${Object.keys(S.answers).length} respondidas`;
    };

    const feedbackHTML = (q, ok, run) => {
      const st = Store.stats();
      return ok
        ? `<div class="feedback right"><div class="tx"><h3>${run >= 2 ? runWord(run) : 'Acertou!'}</h3><p>${q.res}</p></div><div class="who"><img src="${IMG.comemora}" alt="" width="1100" height="1100"></div><span class="xp">+${Store.XP.acerto} XP</span></div>
           <div class="q-act"><button class="btn btn-blue" data-next>${cur < D.Q.length ? 'Próxima questão' : 'Ver desempenho'} ${ARR}</button><span class="side">${st.right} acertos em ${st.answered} questões</span></div>`
        : `<div class="feedback wrong"><div class="tx"><h3>Onde foi a confusão?</h3><p>${q.res}</p></div><div class="who"><img src="${IMG.pensando}" alt="" width="1100" height="1100"></div></div>
           <div class="q-act"><button class="btn btn-blue" data-next>${cur < D.Q.length ? 'Próxima questão' : 'Ver desempenho'} ${ARR}</button><button class="side link" data-save-q>Salvar pra revisão</button></div>`;
    };

    const render = () => {
      const q = D.Q[cur - 1], a = S.answers[cur], answered = a !== undefined;
      sel = null;
      wrapEl.innerHTML = `
        <div class="q-meta"><p class="eyebrow">Biologia${SEP}Citologia</p><span>${q.dif}<i>/</i>${q.tag}</span></div>
        <h2 class="q-title serif">Questão ${cur}</h2>
        <p class="q-stem">${q.stem}</p>
        <div class="opts" role="radiogroup" aria-label="Alternativas">
          ${q.opts.map((t, i) => {
            let cls = '', msg = '';
            if (answered) {
              if (i === q.ans) { cls = ' right'; msg = a === q.ans ? 'Acertou!' : 'Correta'; }
              else if (i === a) { cls = ' wrong'; msg = 'Tua resposta'; }
            }
            return `<button class="opt${cls}" data-i="${i}" role="radio" aria-checked="${answered && i === a}"${answered ? ' disabled' : ''}><span class="l">${LETTERS[i]}</span><span class="t">${t}</span><span class="msg">${msg}</span></button>`;
          }).join('')}
        </div>
        <div class="q-after">${answered ? feedbackHTML(q, a === q.ans, a === q.ans ? Math.max(1, S.run) : 0) : `
          <div class="q-hint"><span>Confirma a alternativa pra ver a resolução.</span><span>Questão ${cur} de ${D.Q.length}</span></div>
          <div class="q-act"><button class="btn btn-blue" data-confirm disabled>Confirmar resposta ${ARR}</button></div>`}</div>`;
      paintPager();
    };

    const go = n => {
      if (n === cur || n < 1 || n > D.Q.length) return;
      const dir = n > cur ? 1 : -1;
      gsap.to(wrapEl, { autoAlpha: 0, x: -24 * dir, filter: 'blur(4px)', duration: .26, ease: 'power2.in', onComplete() {
        cur = n; Store.setCur(n); render();
        gsap.fromTo(wrapEl, { autoAlpha: 0, x: 24 * dir, filter: 'blur(4px)' }, { autoAlpha: 1, x: 0, filter: 'blur(0px)', duration: .7, ease: 'expo.out', clearProps: 'filter' });
        gsap.from(wrapEl.querySelectorAll('.opt'), { y: 10, autoAlpha: 0, duration: .6, stagger: .04, ease: 'expo.out', delay: .1 });
        const top = root.querySelector('.qs').getBoundingClientRect().top;
        if (top < 0) ctx.scrollTo(root.querySelector('.qs'), -110);
      } });
    };

    const select = i => {
      if (S.answers[cur] !== undefined) return;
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
      if (sel === null || S.answers[cur] !== undefined) return;
      const q = D.Q[cur - 1];
      const res = Store.answer(cur, sel);
      const opts = wrapEl.querySelectorAll('.opt');
      opts.forEach(o => { o.disabled = true; o.classList.remove('sel'); o.querySelector('.msg').textContent = ''; });
      const right = opts[q.ans], picked = opts[sel];
      if (res.ok) {
        right.classList.add('right'); right.querySelector('.msg').textContent = 'Acertou!';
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
        if (res.ok) ctx.reward(res.events, right);
        else if (res.events.length) ctx.reward(res.events, picked);
      } });
      paintPager();
    };

    render();
    ctx.on(pager, 'click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.q); });
    ctx.on(wrapEl, 'click', e => {
      const o = e.target.closest('.opt');
      if (o && !o.disabled) return select(+o.dataset.i);
      if (e.target.closest('[data-confirm]')) return confirm();
      if (e.target.closest('[data-next]')) return cur < D.Q.length ? go(cur + 1) : ctx.go('#/desempenho');
      if (e.target.closest('[data-save-q]')) ctx.toast('Guardada na tua revisão');
    });
    ctx.on(document, 'keydown', e => {
      if (e.target.closest('input, select, textarea') || e.metaKey || e.ctrlKey) return;
      const k = e.key.toUpperCase();
      const i = LETTERS.indexOf(k);
      if (i >= 0 && k.length === 1) { select(i); return; }
      if (k >= '1' && k <= '5') { select(+k - 1); return; }
      if (e.key === 'Enter' && sel !== null) { e.preventDefault(); confirm(); }
      if (e.key === 'ArrowRight' && S.answers[cur] !== undefined) go(cur + 1);
      if (e.key === 'ArrowLeft') go(cur - 1);
    });

    /* filters */
    root.querySelectorAll('.check-chip').forEach(c => ctx.on(c, 'click', () => {
      const on = !c.classList.contains('on');
      const other = [...root.querySelectorAll('.check-chip')].find(x => x !== c);
      if (!on && !other.classList.contains('on')) { ctx.toast('Deixa pelo menos um vestibular marcado'); return; }
      c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on));
    }));
    const seg = root.querySelector('.seg');
    ctx.on(seg, 'click', e => { const b = e.target.closest('.chip'); if (!b) return; seg.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === b)); });
    const rmin = root.querySelector('[data-min]'), rmax = root.querySelector('[data-max]');
    const fill = root.querySelector('.range .fill');
    const paintRange = e => {
      if (+rmin.value > +rmax.value) { if (e && e.target === rmin) rmin.value = rmax.value; else rmax.value = rmin.value; }
      const a = (rmin.value - 2011) / 15, b = (rmax.value - 2011) / 15;
      fill.style.left = `calc(6px + (100% - 12px) * ${a})`;
      fill.style.width = `calc((100% - 12px) * ${b - a})`;
      root.querySelector('[data-minl]').textContent = rmin.value;
      root.querySelector('[data-maxl]').textContent = rmax.value;
    };
    ctx.on(rmin, 'input', paintRange); ctx.on(rmax, 'input', paintRange); paintRange();
    ctx.on(root.querySelector('[data-clear]'), 'click', () => {
      root.querySelectorAll('.check-chip').forEach(c => { c.classList.add('on'); c.setAttribute('aria-pressed', 'true'); });
      root.querySelector('[data-disc]').selectedIndex = 0;
      root.querySelector('[data-cont]').selectedIndex = 0;
      rmin.value = 2011; rmax.value = 2026; paintRange();
      seg.querySelectorAll('.chip').forEach(x => x.classList.remove('on'));
      root.querySelectorAll('.cb input').forEach(i => (i.checked = false));
      ctx.toast('Filtros limpos');
    });
    ctx.on(root.querySelector('[data-save]'), 'click', () => ctx.toast('Filtro salvo'));
    const ft = root.querySelector('[data-ftoggle]'), fl = root.querySelector('.qb-filters');
    ctx.on(ft, 'click', () => { const o = !fl.classList.contains('open'); fl.classList.toggle('open', o); ft.setAttribute('aria-expanded', String(o)); if (o) gsap.fromTo(fl, { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: .5, ease: 'expo.out' }); });
    ctx.on(root.querySelector('[data-search]'), 'keydown', e => { if (e.key === 'Enter' && e.target.value.trim()) ctx.toast(`Buscando “${e.target.value.trim()}”`); });
  },
};

/* ═════════════════════════ Provas ═════════════════════════ */
Pages.provas = {
  title: 'Provas anteriores — Zênite',
  html: () => `
  <div class="page">
    ${appHeader('provas')}
    <main class="wrap">
      <section class="p-head">
        <div>
          <p class="eyebrow" data-a>Acervo${SEP}2011 – 2026</p>
          <h1 class="p-title serif" data-split>Provas <em>anteriores</em></h1>
        </div>
        <div class="p-right" data-a>
          <div class="chips" data-f role="group" aria-label="Vestibular"><button class="chip on" data-v="all">Todas</button><button class="chip" data-v="UFRGS">UFRGS</button><button class="chip" data-v="PUCRS">PUCRS</button></div>
        </div>
      </section>

      <section class="exam-banner tear-host" data-tearable data-frame aria-label="Prova em andamento">
        <canvas class="tear" aria-hidden="true"></canvas>
        <div class="exam-copy">
          <p class="eyebrow" data-a>Em andamento</p>
          <h2 class="serif" data-split>PUCRS 2023</h2>
          <p data-a>Verão<i>/</i>Química Inorgânica<i>/</i>Questão 7 de 12</p>
          <a href="#/questoes" class="btn btn-white" data-a>Continuar ${ARR}</a>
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
      </section>
    </main>
    ${appFoot()}
  </div>`,
  mount(root, ctx) {
    ctx.scene(root.querySelector('.exam-banner'), {
      mode: 2, paper: IMG.athena(), paper2: IMG.sky(), under: IMG.stars, zoom: 1.02, anchor: [.5, 1], sweep: true, sweepDelay: 450, fallbackBg: IMG.athena(),
    });
    const st = { f: 'all', asc: false, limit: 5 };
    const rowsEl = root.querySelector('.ed-rows');
    const sortBtn = root.querySelector('[data-sort]');
    const rowHTML = e => {
      const s = e.p >= 1 ? ['done', 'Concluída', 'Revisar'] : e.p > 0 ? ['going', 'Em andamento', 'Continuar'] : ['', 'Não iniciada', 'Começar'];
      return `<div class="ed-row" role="row"><span class="ed-y" role="cell">${e.y}</span><span class="ed-v" role="cell">${e.v}</span><span class="ed-e" role="cell">${e.ed}</span>
        <span class="ed-p" role="cell">${bar(e.p, e.p >= 1 ? 'done' : '')}<span>${pct(e.p)}%</span></span>
        <span class="ed-s ${s[0]}" role="cell">${s[1]}${e.p < 1 ? `<small>+${Store.XP.prova} XP ao concluir</small>` : ''}</span>
        <a href="#/questoes" class="link-ne" role="cell"><span>${s[2]}</span>${NE}</a></div>`;
    };
    const list = () => { let l = D.EXAMS.filter(r => st.f === 'all' || r.v === st.f); if (st.asc) l = l.slice().reverse(); return l; };
    const more = document.createElement('button');
    more.className = 'link-ne';
    more.style.cssText = 'margin-top:22px';
    more.innerHTML = `<span>Ver mais edições</span>${SORT.replace('<svg', '<svg class="ne" style="width:11px;height:14px"')}`;
    rowsEl.parentElement.after(more);
    const render = animate => {
      const l = list();
      rowsEl.innerHTML = l.slice(0, st.limit).map(rowHTML).join('');
      more.style.display = st.limit >= l.length ? 'none' : '';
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
      st.f = b.dataset.v; st.limit = 5; swap();
    });
    ctx.on(sortBtn, 'click', () => {
      st.asc = !st.asc;
      sortBtn.classList.toggle('asc', st.asc);
      sortBtn.firstChild.textContent = st.asc ? 'Mais antigas primeiro ' : 'Mais recentes primeiro ';
      swap();
    });
    ctx.on(more, 'click', () => {
      const from = st.limit;
      st.limit += 8;
      const l = list();
      rowsEl.insertAdjacentHTML('beforeend', l.slice(from, st.limit).map(rowHTML).join(''));
      const added = [...rowsEl.children].slice(from);
      gsap.from(added, { autoAlpha: 0, y: 14, duration: .7, stagger: .04, ease: 'expo.out' });
      more.style.display = st.limit >= l.length ? 'none' : '';
      ctx.refresh();
    });
  },
};

/* ═════════════════════════ Simulados ═════════════════════════ */
const SIM = {
  vest: [['UFRGS', 'UFRGS'], ['PUCRS', 'PUCRS'], ['Ambos', 'UFRGS e PUCRS']],
  disc: [['Biologia', 'Biologia'], ['Química', 'Química'], ['Física', 'Física'], ['Todas', 'Todas as matérias']],
  qtd: [['10', 10], ['25', 25], ['45', 45], ['90', 90]],
  dur: [['30 min', 30], ['1 hora', 60], ['2 horas', 120], ['Livre', 0]],
  dif: [['Fácil', 'Só fáceis'], ['Média', 'Nível médio'], ['Difícil', 'Só difíceis'], ['Todas', 'Todos os níveis']],
};
const durText = m => m === 0 ? 'Sem limite de tempo' : m < 60 ? `${m} minutos de prova` : m === 60 ? '1 hora de prova' : `${m / 60} horas de prova`;
const avgText = (m, q) => { if (!m) return 'Livre'; const s = Math.round(m * 60 / q); return `${Math.floor(s / 60)}min${String(s % 60).padStart(2, '0')}s`; };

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
          <h1 class="b-title serif" data-split>Monta o teu <em>treino.</em></h1>
          <p class="b-sub" data-a>Escolhe a prova, o tempo e a quantidade de questões.</p>
        </div>
      </section>

      <div class="sim-grid">
        <section class="card">
          <h2 class="h2 serif" data-a>Configuração</h2>
          <div class="cfg">
            ${[['vest', 'Vestibular', 2], ['disc', 'Disciplina', 0], ['qtd', 'Questões', 1], ['dur', 'Duração', 1], ['dif', 'Dificuldade', 3]].map(([k, l, d]) =>
              `<div class="cfg-row" data-a><b id="cfg-${k}">${l}</b><div class="chips" role="radiogroup" aria-labelledby="cfg-${k}" data-g="${k}" data-sel="${d}">${SIM[k].map(([t], i) => `<button class="chip${i === d ? ' on' : ''}" role="radio" aria-checked="${i === d}" data-i="${i}">${t}</button>`).join('')}</div></div>`).join('')}
          </div>
        </section>
        <aside class="sum" data-a aria-live="polite">
          <p class="eyebrow">Teu simulado</p>
          <h2 class="serif"><span class="swap" data-s="disc">Biologia</span></h2>
          <p class="v"><span class="swap" data-s="vest">UFRGS e PUCRS</span></p>
          <hr>
          <ul><li><span class="swap" data-s="qtd">25 questões</span></li><li><span class="swap" data-s="dur">1 hora de prova</span></li><li><span class="swap" data-s="dif">Todos os níveis</span></li></ul>
          <hr>
          <p class="avg"><span>Tempo médio por questão</span><b class="swap" data-s="avg">2min24s</b></p>
          <button class="btn btn-blue btn-full" data-start>Começar simulado ${ARR}</button>
          <p class="reward">+${Store.XP.simulado} XP ao terminar</p>
        </aside>
      </div>
    </main>
    ${appFoot()}
  </div>`,
  mount(root, ctx) {
    ctx.scene(root.querySelector('.sim-banner'), { mode: 0, paper: IMG.sky(), under: IMG.stars, zoom: 1.5, anchor: [.97, .98], fallbackBg: IMG.sky() });
    const sel = { vest: 2, disc: 0, qtd: 1, dur: 1, dif: 3 };
    const text = k => k === 'qtd' ? `${SIM.qtd[sel.qtd][1]} questões` : k === 'dur' ? durText(SIM.dur[sel.dur][1]) : SIM[k][sel[k]][1];
    root.querySelectorAll('[data-g]').forEach(g => ctx.on(g, 'click', e => {
      const b = e.target.closest('.chip');
      if (!b || b.classList.contains('on')) return;
      g.querySelectorAll('.chip').forEach(c => { c.classList.toggle('on', c === b); c.setAttribute('aria-checked', String(c === b)); });
      gsap.fromTo(b, { scale: .92 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.5)' });
      const k = g.dataset.g;
      sel[k] = +b.dataset.i;
      ctx.swapText(root.querySelector(`[data-s="${k}"]`), text(k));
      if (k === 'qtd' || k === 'dur') ctx.swapText(root.querySelector('[data-s="avg"]'), avgText(SIM.dur[sel.dur][1], SIM.qtd[sel.qtd][1]));
    }));
    ctx.on(root.querySelector('[data-start]'), 'click', () => { ctx.toast('Simulado montado. Boa prova!'); setTimeout(() => ctx.go('#/questoes'), 700); });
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
