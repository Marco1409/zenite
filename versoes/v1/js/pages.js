/* ═══════════════════════════════════════════════════════════
   Zênite — pages: markup + behaviour for every screen
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const IMG = {
  ceu: 'assets/ceu.webp',
  noite: 'assets/noite.webp',
  atena: 'assets/atena.webp',
  pensando: 'assets/aluno-pensando.webp',
  lendo: 'assets/aluno-lendo.webp',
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
const THEME_ICONS = '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.6A8.4 8.4 0 0 1 9.4 4a8.4 8.4 0 1 0 10.6 10.6z"/></svg><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
const themeBtn = () => `<button class="theme-btn" data-theme-toggle aria-label="Alternar modo escuro" title="Modo claro / escuro">${THEME_ICONS}</button>`;
const SEP = '<span class="sep">/</span>';

const NAV = [['inicio', 'Início'], ['questoes', 'Questões'], ['provas', 'Provas'], ['simulados', 'Simulados'], ['desempenho', 'Desempenho'], ['revisao', 'Revisão']];

function appHeader(active) {
  return `
  <header class="a-head" data-head>
    <div class="wrap a-head-in">
      <a href="#/" class="logo a-logo" aria-label="Zênite, página inicial">${GLYPH}<span>Zênite</span></a>
      <nav class="a-nav" aria-label="Principal">
        ${NAV.map(([id, l]) => `<a href="#/${id}"${id === active ? ' class="on" aria-current="page"' : ''}>${l}</a>`).join('')}
        <i class="a-nav-bar" aria-hidden="true"></i>
      </nav>
      <div class="a-right">
        <span class="streak" title="Sequência de dias estudando"><i class="dot"></i>27 dias</span>
        ${themeBtn()}
        <a href="#/perfil" class="avatar${active === 'perfil' ? ' on' : ''}" aria-label="Teu perfil"><img src="${IMG.avatar}" alt="" width="240" height="240"></a>
        <button class="menu-btn a-menu-btn" data-menu aria-label="Abrir menu" aria-expanded="false"><i></i><i></i></button>
      </div>
    </div>
  </header>`;
}

const appFoot = () => `
  <footer class="a-foot"><div class="wrap">
    <a href="#/" class="serif foot-logo">Zênite</a>
    <span>Banco de questões<i>/</i>UFRGS e PUC-RS</span>
  </div></footer>`;

const stat = (k, v, s, o = {}) => `
  <div class="stat" data-a>
    <p class="stat-k">${k}</p>
    <p class="stat-v serif${o.word ? ' word' : ''}"${o.count !== undefined ? ` data-count="${o.count}" data-suffix="${o.suffix || ''}"` : ''}>${v}</p>
    <p class="stat-s${o.blue ? ' blue' : ''}">${s}</p>
  </div>`;

const bar = (v, cls = '') => `<div class="bar ${cls}"><i style="--v:${v}"></i></div>`;

/* dates in pt-BR, always today's */
const today = new Date();
const dateLong = today.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).replace('-feira', '');
const greet = (() => { const h = today.getHours(); return h < 5 ? 'Boa noite' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; })();

const Pages = {};

/* ═════════════════════════ Landing ═════════════════════════ */
Pages.landing = {
  title: 'Zênite — Banco de questões da UFRGS e da PUC-RS',
  html: () => `
  <div class="page page-landing">
    <header class="l-hero tear-host" data-tearable>
      <canvas class="tear" aria-hidden="true"></canvas>
      <div class="l-kid" data-kid><img src="${IMG.pensando}" alt="Estudante com a mão no queixo, pensando" width="1100" height="1100"></div>
      <p class="l-thought serif" data-chars>Por qual prova eu começo?</p>
      <nav class="l-nav" aria-label="Principal">
        <div class="logo-box" data-drop>
          <a href="#/" class="logo" aria-label="Zênite, página inicial">${GLYPH}<span>Zênite</span></a>
          <button class="menu-btn" data-menu aria-label="Abrir menu" aria-expanded="false"><i></i><i></i></button>
        </div>
        <div class="l-nav-r" data-drop>
          <a href="#/questoes" class="txt">O banco</a>
          ${themeBtn()}
          <a href="#/inicio" class="btn btn-white">Entrar ${ARR}</a>
        </div>
      </nav>
    </header>

    <main class="l-intro wrap">
      <p class="eyebrow l-eyebrow" data-a>Banco de questões${SEP}2011 – 2026</p>
      <h1 class="l-title serif" data-split>UFRGS e PUC-RS,<br><em>num céu só.</em></h1>
      <p class="l-sub" data-a>Escolhe um assunto, resolve questões de provas anteriores e vê o que revisar.</p>
      <a href="#/inicio" class="btn btn-blue l-cta" data-a>Começar a estudar ${ARR}</a>
      <nav class="l-links" aria-label="Seções">
        ${[['questoes', 'Banco de questões'], ['provas', 'Provas anteriores'], ['simulados', 'Simulados'], ['desempenho', 'Desempenho']]
          .map(([id, l], i) => `<a href="#/${id}" class="l-link" data-a><span class="n">0${i + 1}</span><span class="t">${l}</span>${NE}</a>`).join('')}
      </nav>
    </main>

    <section class="l-band tear-host" data-tearable aria-label="Revisão do dia">
      <canvas class="tear" aria-hidden="true"></canvas>
      <div class="band-copy">
        <h2 class="serif" data-split>O que revisar<br><em>hoje?</em></h2>
        <p data-a>Revê os assuntos com mais erros.</p>
        <a href="#/desempenho" class="btn btn-white" data-a>Ver desempenho ${ARR}</a>
      </div>
    </section>
  </div>`,
  mount(root, ctx) {
    const hero = root.querySelector('.l-hero');
    const kid = hero.querySelector('.l-kid img');
    const qx = ctx.quick(kid, 'x', .9), qr = ctx.quick(kid, 'rotation', 1.1);
    ctx.scene(hero, {
      mode: 1, paper: IMG.ceu, under: IMG.noite, zoom: 1.03, anchor: [.5, .5], drift: 1, introZoom: 1,
      fallbackBg: IMG.ceu,
      onMove: x => { qx(-x * 22); qr(-x * 1.6); },
    });
    ctx.on(hero, 'pointerleave', () => { qx(0); qr(0); });
    ctx.scene(root.querySelector('.l-band'), {
      mode: 2, paper: IMG.atena, paper2: IMG.ceu, under: IMG.noite, zoom: 1.02, anchor: [.5, 1],
      sweep: true, sweepDelay: 350, life: 3.6, fallbackBg: IMG.atena,
    });
  },
};

/* ═════════════════════════ Início ═════════════════════════ */
Pages.inicio = {
  title: 'Início — Zênite',
  html: () => `
  <div class="page">
    ${appHeader('inicio')}
    <main class="wrap">
      <section class="banner home-banner tear-host" data-tearable data-frame>
        <canvas class="tear" aria-hidden="true"></canvas>
        <div class="kid" data-kid><img src="${IMG.lendo}" alt="Estudante lendo um livro" width="1100" height="1100"></div>
        <div class="b-copy">
          <p class="eyebrow" data-a>${dateLong}</p>
          <h1 class="b-title serif" data-split>${greet}, <em>Marco.</em></h1>
          <p class="b-sub" data-a>Hoje é dia de Biologia. São 20 questões da UFRGS e 10 da PUC-RS pra resolver.</p>
          <div class="b-actions" data-a>
            <a href="#/questoes" class="btn btn-white">Começar sessão ${ARR}</a>
            <a href="#/simulados" class="btn btn-ghost"><span>Fazer simulado</span>${NE}</a>
          </div>
        </div>
      </section>

      <section class="stats" aria-label="Resumo">
        ${stat('Nível', '24', '530 de 690 XP', { count: 24 })}
        ${stat('Taxa de acerto', '85%', '437 acertos&nbsp; / &nbsp;78 erros', { count: 85, suffix: '%', blue: true })}
        ${stat('Questões feitas', '515', '312 UFRGS&nbsp; / &nbsp;203 PUC-RS', { count: 515 })}
        ${stat('Ranking', '532º', 'Liga Prata&nbsp; · &nbsp;Subiu 14 posições', { count: 532, suffix: 'º' })}
      </section>

      <section class="continue">
        <div>
          <p class="eyebrow" data-a>Continuar de onde parou${SEP}UFRGS 2024</p>
          <h2 class="serif" data-split>Biologia — Citologia e Moléculas da Vida</h2>
          <div class="prog-row" data-a>${bar(.48)}<span>Questão 12 de 25</span></div>
        </div>
        <a href="#/questoes" class="btn btn-blue" data-a>Continuar estudando ${ARR}</a>
      </section>

      <section class="home-grid">
        <div>
          <div class="sec-head" data-a><h2 class="h2 serif">Missões de hoje</h2><span class="blue">60 de 225 XP</span></div>
          <div class="missions">
            ${[['Questões UFRGS', '8 / 20', .4], ['Questões PUC-RS', '3 / 10', .3], ['Tempo de foco', '1h10 / 3h', .39], ['Erros revisados', '0 / 5', 0]]
              .map(([l, v, p]) => `<div class="mission" data-a><div class="row"><b>${l}</b><span>${v}</span></div>${bar(p)}</div>`).join('')}
          </div>
        </div>
        <div>
          <div class="sec-head" data-a><h2 class="h2 serif">UFRGS e PUC-RS</h2><a href="#/desempenho" aria-label="Ver desempenho por vestibular">${NE}</a></div>
          <div class="compare">
            <div class="cmp-row" data-a><b>UFRGS</b>${bar(.87)}<span>87%</span></div>
            <div class="cmp-row" data-a><b>PUC-RS</b>${bar(.81, 'navy')}<span>81%</span></div>
          </div>
          <p class="note" data-a>Na PUC-RS, vale revisar Química Inorgânica.</p>
        </div>
      </section>
    </main>
    ${appFoot()}
  </div>`,
  mount(root, ctx) {
    ctx.scene(root.querySelector('.home-banner'), { mode: 0, paper: IMG.ceu, under: IMG.noite, zoom: 1.52, anchor: [.97, .98], fallbackBg: IMG.ceu });
  },
};

/* ═════════════════════════ Perfil ═════════════════════════ */
Pages.perfil = {
  title: 'Marco Antonio — Zênite',
  html: () => `
  <div class="page">
    ${appHeader('perfil')}
    <main class="wrap">
      <section class="prof-head">
        <div class="prof-ava" data-pop><img src="${IMG.avatar}" alt="Avatar do Marco" width="240" height="240"></div>
        <div>
          <p class="eyebrow" data-a>Medicina${SEP}UFRGS e PUC-RS</p>
          <h1 class="prof-name serif" data-split>Marco Antonio</h1>
          <p class="prof-league" data-a>Liga Prata</p>
        </div>
        <div class="prof-stats">
          ${stat('Nível', '24', '530 de 690 XP', { count: 24 })}
          ${stat('Ranking', '532º', 'Subiu 14 posições', { count: 532, suffix: 'º' })}
          ${stat('Sequência', '27 dias', 'Recorde pessoal', { count: 27, suffix: ' dias' })}
        </div>
      </section>

      <div class="tabs" role="tablist" aria-label="Perfil" data-a>
        ${['Visão geral', 'Desempenho', 'Metas', 'Ranking'].map((t, i) => `<button class="tab${i ? '' : ' on'}" role="tab" aria-selected="${!i}" data-tab="${i}">${t}</button>`).join('')}
        <i class="tabs-bar" aria-hidden="true"></i>
      </div>

      <div class="tab-panels">
        <section class="tab-panel" data-panel="0">
          <div class="prof-banner" data-frame>
            <div class="navy-panel">
              <p class="eyebrow">Prova completa${SEP}PUC-RS 2023${SEP}Verão</p>
              <h2 class="serif">Química Inorgânica</h2>
              <p class="q">Questão 7 de 12</p>
              <div class="row">${bar(.58)}<span>58%</span><a href="#/questoes" class="btn btn-white">Continuar ${ARR}</a></div>
            </div>
            <div class="tear-host prof-img" data-tearable><canvas class="tear" aria-hidden="true"></canvas></div>
          </div>
          <div class="prof-bottom">
            <div>
              <h2 class="h2 serif" data-a>Questões feitas</h2>
              <div class="donut-wrap" data-a>
                <div class="donut">
                  <svg viewBox="0 0 178 178" aria-hidden="true"><circle class="trk" cx="89" cy="89" r="77"/><circle class="val" cx="89" cy="89" r="77" pathLength="100" stroke-dasharray="85 100" data-donut="85"/></svg>
                  <b data-count="515">515</b>
                </div>
                <ul class="legend">
                  <li><i class="d"></i><span>Acertos</span><em>437    /    85%</em></li>
                  <li><i class="d l"></i><span>Erros</span><em>78    /    15%</em></li>
                </ul>
              </div>
            </div>
            <div>
              <h2 class="h2 serif" data-a>Revisar hoje</h2>
              <ul class="rev-list">
                ${[['Citologia', 25], ['Química Inorgânica', 10], ['Brasil República', 8]].map(([t, n]) => `<li data-a><a href="#/revisao">${t}<em>${n} erros</em>${NE}</a></li>`).join('')}
              </ul>
            </div>
          </div>
        </section>

        <section class="tab-panel" data-panel="1" hidden>
          <div class="perf-grid last" style="padding-top:8px">
            <div>
              <h2 class="h2 serif">Acerto por área</h2>
              <div class="area-bars">${PERF_BASE.areas.map(([a, v]) => `<div class="area-row"><b>${a}</b>${bar(v / 100)}<span>${v}%</span></div>`).join('')}</div>
            </div>
            <div>
              <h2 class="h2 serif">Tópicos com mais erros</h2>
              <ol class="topics">${PERF_BASE.topics.map(([t, n], i) => `<li><span class="n">0${i + 1}</span><b>${t}</b><em>${n}</em></li>`).join('')}</ol>
              <a href="#/desempenho" class="link-ne"><span>Ver desempenho completo</span>${NE}</a>
            </div>
          </div>
        </section>

        <section class="tab-panel" data-panel="2" hidden>
          <div class="perf-grid last" style="padding-top:8px">
            <div>
              <div class="sec-head"><h2 class="h2 serif">Missões de hoje</h2><span class="blue">60 de 225 XP</span></div>
              <div class="missions">
                ${[['Questões UFRGS', '8 / 20', .4], ['Questões PUC-RS', '3 / 10', .3], ['Tempo de foco', '1h10 / 3h', .39], ['Erros revisados', '0 / 5', 0]]
                  .map(([l, v, p]) => `<div class="mission"><div class="row"><b>${l}</b><span>${v}</span></div>${bar(p)}</div>`).join('')}
              </div>
            </div>
            <div>
              <div class="sec-head"><h2 class="h2 serif">Meta da semana</h2><span class="blue">4 de 6 dias</span></div>
              <div class="missions">
                ${[['Questões resolvidas', '138 / 200', .69], ['Simulados', '1 / 2', .5], ['Provas completas', '0 / 1', 0], ['Horas de foco', '9h / 15h', .6]]
                  .map(([l, v, p]) => `<div class="mission"><div class="row"><b>${l}</b><span>${v}</span></div>${bar(p)}</div>`).join('')}
              </div>
            </div>
          </div>
        </section>

        <section class="tab-panel" data-panel="3" hidden>
          <div class="perf-grid last" style="padding-top:8px">
            <div>
              <div class="sec-head"><h2 class="h2 serif">Liga Prata</h2><span class="blue">Sobe quem fizer mais XP na semana</span></div>
              <ol class="league">
                ${[[530, 'Júlia R.', '1.240 XP'], [531, 'Pedro H.', '1.215 XP'], [532, 'Marco Antonio', '1.198 XP'], [533, 'Ana L.', '1.190 XP'], [534, 'Rafael M.', '1.172 XP']]
                  .map(([p, n, x]) => `<li${p === 532 ? ' class="me"' : ''}><b>${p}º</b><span>${n}</span><em>${x}</em></li>`).join('')}
              </ol>
            </div>
            <div>
              <h2 class="h2 serif">Esta semana</h2>
              <p class="note" style="font-size:19px;max-width:24em">Tu subiu 14 posições. Mais 42 XP e tu passa a Júlia. Uma sessão de Biologia resolve.</p>
              <a href="#/questoes" class="btn btn-blue" style="margin-top:30px;width:250px">Começar sessão ${ARR}</a>
            </div>
          </div>
        </section>
      </div>
    </main>
    ${appFoot()}
  </div>`,
  mount(root, ctx) {
    ctx.scene(root.querySelector('.prof-img'), {
      mode: 2, paper: IMG.atena, paper2: IMG.ceu, under: IMG.noite, zoom: 1.02, anchor: [0, .5], sweep: true, sweepDelay: 500, fallbackBg: IMG.atena,
    });
    ctx.tabs(root.querySelector('.tabs'), root.querySelectorAll('.tab-panel'));
    const donut = root.querySelector('[data-donut]');
    ctx.onEnter(donut, () => gsap.fromTo(donut, { strokeDasharray: '0 100' }, { strokeDasharray: '85 100', duration: 1.8, ease: 'expo.out' }));
  },
};

/* ═════════════════════════ Desempenho ═════════════════════════ */
const PERF_BASE = {
  areas: [['Matemática', 91], ['Biologia', 86], ['Física', 85], ['Linguagens', 84], ['Química', 81], ['Humanas', 76]],
  series: [79, 80, 79, 82, 82, 83, 83, 84, 85, 85, 85],
  topics: [['Citologia e Moléculas da Vida', 25], ['Química Inorgânica', 10], ['Brasil República', 8], ['Eletrodinâmica', 6]],
  pairs: [['Matemática', 94, 90], ['Biologia', 91, 84], ['Física', 88, 85], ['Linguagens', 87, 84], ['Química', 87, 76], ['Humanas', 82, 77]],
};

function perfData(v, per) {
  const vOff = { todas: 0, ufrgs: 2, puc: -4 }[v];
  const pOff = { total: 0, 90: 0, 30: 1, 7: 3 }[per];
  const sc = { total: 1, 90: .91, 30: .42, 7: .12 }[per];
  const cl = n => Math.max(40, Math.min(99, Math.round(n)));
  const u = Math.round(312 * sc), p = Math.round(203 * sc);
  const total = v === 'todas' ? u + p : v === 'ufrgs' ? u : p;
  const sub = v === 'todas' ? `${u} UFRGS&nbsp; / &nbsp;${p} PUC-RS` : v === 'ufrgs' ? 'Só provas da UFRGS' : 'Só provas da PUC-RS';
  const delta = { total: '+3 pontos no mês', 90: '+5 pontos em 90 dias', 30: '+3 pontos no mês', 7: '+1 ponto na semana' }[per];
  const pucQ = v === 'puc' ? -5 : 0;
  const areas = PERF_BASE.areas.map(([a, x], i) => [a, cl(x + vOff + pOff + (a === 'Química' ? pucQ : 0) + (v === 'ufrgs' && i % 2 ? -1 : 0))]).sort((a, b) => b[1] - a[1]);
  const labels = {
    total: ['02/12', '04/12', '06/12', '08/12', '10/12', '12/12'],
    90: ['14/09', '02/10', '20/10', '07/11', '25/11', '12/12'],
    30: ['13/11', '19/11', '25/11', '01/12', '07/12', '12/12'],
    7: ['06/12', '07/12', '08/12', '09/12', '10/12', '12/12'],
  }[per];
  const shape = {
    total: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], 90: [-5, -4, -4, -3, -2, -2, -1, -1, 0, 0, 0],
    30: [-2, -1, -1, 0, 0, 0, 1, 1, 1, 1, 1], 7: [1, 2, 1, 3, 2, 3, 3, 3, 3, 3, 3],
  }[per];
  const series = PERF_BASE.series.map((x, i) => cl(x + shape[i] + vOff));
  const rate = series[series.length - 1];
  const topics = PERF_BASE.topics.map(([t, n], i) => [t, Math.max(1, Math.round(n * sc * (v === 'puc' && i === 1 ? 1.6 : v === 'todas' ? 1 : .62)))]).sort((a, b) => b[1] - a[1]);
  return { rate, delta, total, sub, areas, labels, series, topics, best: areas[0], worst: ['História', cl(64 + vOff + pOff)] };
}

function lineChart(d) {
  const W = 560, H = 236, x0 = 52, x1 = 548, yTop = 12, yBot = 196;
  const ys = v => yBot - (v - 60) / 40 * (yBot - yTop);
  const xs = i => x0 + (x1 - x0) * i / (d.series.length - 1);
  const pts = d.series.map((v, i) => [xs(i), ys(v)]);
  const path = 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
  const area = path + ` L${x1} ${yBot} L${x0} ${yBot} Z`;
  const last = pts[pts.length - 1];
  return `
  <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Taxa de acerto: ${d.series[0]}% no início do período, ${d.rate}% agora">
    <defs><linearGradient id="perfFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--blue)" stop-opacity=".14"/><stop offset="1" stop-color="var(--blue)" stop-opacity="0"/></linearGradient></defs>
    <g class="grid">${[100, 90, 80, 70, 60].map(v => `<line x1="${x0}" x2="${x1 + 4}" y1="${ys(v)}" y2="${ys(v)}"/><text class="ylab" x="0" y="${ys(v) + 4}">${v}%</text>`).join('')}</g>
    ${d.labels.map((l, i) => `<text class="xlab" x="${xs(i * 2)}" y="${H - 6}" text-anchor="${i === 5 ? 'end' : 'middle'}" ${i === 5 ? `dx="14"` : ''}>${l}</text>`).join('')}
    <path class="area" d="${area}"/>
    <path class="line" d="${path}" pathLength="1"/>
    ${pts.map((p, i) => i < pts.length - 1 ? `<circle class="pt" cx="${p[0]}" cy="${p[1]}" r="3"/>` : '').join('')}
    <circle class="end" cx="${last[0]}" cy="${last[1]}" r="5.5"/>
    <text class="endlab" x="${last[0] + 4}" y="${last[1] - 17}">${d.rate}%</text>
    <line class="hover-line" x1="0" x2="0" y1="${yTop}" y2="${yBot}"/>
  </svg>`;
}

Pages.desempenho = {
  title: 'Desempenho — Zênite',
  html: () => {
    const d = perfData('todas', 'total');
    return `
  <div class="page">
    ${appHeader('desempenho')}
    <main class="wrap">
      <section class="p-head">
        <div>
          <p class="eyebrow" data-a>Desempenho</p>
          <h1 class="p-title serif" data-split>Acertos e <em>dificuldades.</em></h1>
        </div>
        <div class="filters" data-a>
          <div class="chips" data-f="v" role="group" aria-label="Vestibular">
            <button class="chip on" data-v="todas">Todas</button><button class="chip" data-v="ufrgs">UFRGS</button><button class="chip" data-v="puc">PUC-RS</button>
          </div>
          <div class="chips" data-f="per" role="group" aria-label="Período">
            <button class="chip on" data-v="total">Total</button><button class="chip" data-v="7">7 dias</button><button class="chip" data-v="30">30 dias</button><button class="chip" data-v="90">90 dias</button>
          </div>
        </div>
      </section>

      <section class="stats perf-stats">
        <div class="stat" data-a><p class="stat-k">Taxa de acerto</p><p class="stat-v serif" data-k="rate" data-count="${d.rate}" data-suffix="%">${d.rate}%</p><p class="stat-s" data-k="delta">${d.delta}</p></div>
        <div class="stat" data-a><p class="stat-k">Questões no período</p><p class="stat-v serif" data-k="total" data-count="${d.total}">${d.total}</p><p class="stat-s blue" data-k="sub">${d.sub}</p></div>
        <div class="stat" data-a><p class="stat-k">Melhor área</p><p class="stat-v serif word" data-k="best">${d.best[0]}</p><p class="stat-s" data-k="bestv">${d.best[1]}% de acerto</p></div>
        <div class="stat" data-a><p class="stat-k">Ponto de atenção</p><p class="stat-v serif word" data-k="worst">${d.worst[0]}</p><p class="stat-s" data-k="worstv">${d.worst[1]}% de acerto</p></div>
      </section>

      <section class="perf-grid">
        <div>
          <h2 class="h2 serif" data-a>Acerto por área</h2>
          <div class="area-bars" data-k="areas">${d.areas.map(([a, v]) => `<div class="area-row" data-a><b>${a}</b>${bar(v / 100)}<span>${v}%</span></div>`).join('')}</div>
        </div>
        <div>
          <h2 class="h2 serif" data-a>Evolução da taxa de acerto</h2>
          <div class="chart" data-a data-k="chart">${lineChart(d)}<div class="chart-tip"></div></div>
        </div>
      </section>

      <section class="perf-grid last">
        <div>
          <h2 class="h2 serif" data-a>Tópicos com mais erros</h2>
          <ol class="topics" data-k="topics">${d.topics.map(([t, n], i) => `<li data-a><span class="n">0${i + 1}</span><b>${t}</b><em>${n}</em></li>`).join('')}</ol>
          <a href="#/revisao" class="link-ne" data-a><span>Treinar esses tópicos</span>${NE}</a>
        </div>
        <div>
          <div class="pair-head" data-a><h2 class="h2 serif">UFRGS e PUC-RS</h2><div class="pair-legend"><span><i></i>UFRGS</span><span><i class="n"></i>PUC-RS</span></div></div>
          <div class="pairs">${PERF_BASE.pairs.map(([a, u, p]) => `<div class="pair" data-a title="${a}: UFRGS ${u}%, PUC-RS ${p}%"><b>${a}</b><div class="bars">${bar(u / 100)}${bar(p / 100, 'navy')}</div></div>`).join('')}</div>
          <p class="note" data-a>A maior diferença está em Química. Na PUC-RS, são 11 pontos a menos.</p>
        </div>
      </section>
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    const st = { v: 'todas', per: 'total' };
    const $ = k => root.querySelector(`[data-k="${k}"]`);
    const chartBox = $('chart');
    ctx.chartHover(chartBox, () => perfData(st.v, st.per));
    ctx.onEnter(chartBox, () => ctx.drawChart(chartBox));

    root.querySelectorAll('[data-f]').forEach(group => {
      ctx.on(group, 'click', e => {
        const b = e.target.closest('.chip');
        if (!b || b.classList.contains('on')) return;
        group.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
        st[group.dataset.f] = b.dataset.v;
        update();
      });
    });

    function update() {
      const d = perfData(st.v, st.per);
      ctx.countFromTo($('rate'), d.rate, '%');
      ctx.countFromTo($('total'), d.total, '');
      ctx.swapText($('delta'), d.delta);
      ctx.swapText($('sub'), d.sub);
      ctx.swapText($('best'), d.best[0]);
      ctx.swapText($('bestv'), `${d.best[1]}% de acerto`);
      ctx.swapText($('worstv'), `${d.worst[1]}% de acerto`);
      // area bars: reorder with FLIP, retarget widths
      const box = $('areas');
      const rows = new Map([...box.children].map(r => [r.querySelector('b').textContent, r]));
      const first = new Map([...rows].map(([k, r]) => [k, r.getBoundingClientRect().top]));
      d.areas.forEach(([a, v]) => {
        const r = rows.get(a);
        box.appendChild(r);
        gsap.to(r.querySelector('.bar>i'), { '--v': v / 100, duration: 1, ease: 'expo.out' });
        ctx.countFromTo(r.querySelector('span'), v, '%');
      });
      rows.forEach((r, k) => {
        const dy = first.get(k) - r.getBoundingClientRect().top;
        if (dy) gsap.fromTo(r, { y: dy }, { y: 0, duration: .9, ease: 'expo.out' });
      });
      // chart: morph the line
      ctx.morphChart(chartBox, lineChart(d));
      // topics
      const tl = $('topics');
      gsap.to(tl.children, { autoAlpha: 0, y: 8, duration: .25, stagger: .03, ease: 'power2.in', onComplete() {
        tl.innerHTML = d.topics.map(([t, n], i) => `<li><span class="n">0${i + 1}</span><b>${t}</b><em>${n}</em></li>`).join('');
        gsap.from(tl.children, { autoAlpha: 0, y: 10, duration: .6, stagger: .05, ease: 'expo.out' });
      } });
    }
  },
};

/* ═════════════════════════ Questões ═════════════════════════ */
const QUESTIONS = {
  1: { tag: 'UFRGS 2023', dif: 'Fácil', stem: 'O núcleo das células eucarióticas é delimitado por uma estrutura chamada', opts: ['parede celular.', 'carioteca.', 'membrana plasmática simples.', 'glicocálix.', 'citoesqueleto.'], ans: 1, res: 'A carioteca, ou envelope nuclear, é uma membrana dupla com poros que controlam a passagem de moléculas entre o núcleo e o citoplasma.', hit: 81, done: 1 },
  2: { tag: 'PUC-RS 2022', dif: 'Fácil', stem: 'Os ribossomos, responsáveis pela síntese de proteínas, são formados por', opts: ['DNA e lipídios.', 'RNA ribossômico e proteínas.', 'apenas proteínas.', 'celulose e glicoproteínas.', 'glicogênio e RNA mensageiro.'], ans: 1, res: 'Ribossomos são complexos de RNA ribossômico e proteínas. Não têm membrana e aparecem livres no citoplasma ou presos ao retículo rugoso.', hit: 77, done: 1 },
  3: { tag: 'UFRGS 2021', dif: 'Média', stem: 'A síntese de lipídios e a desintoxicação de substâncias nas células do fígado ocorrem principalmente no', opts: ['retículo endoplasmático liso.', 'retículo endoplasmático rugoso.', 'complexo golgiense.', 'lisossomo.', 'nucléolo.'], ans: 0, res: 'O retículo liso não tem ribossomos e está ligado à produção de lipídios e à desintoxicação, por isso é bem desenvolvido nas células do fígado.', hit: 63, done: 0 },
  4: { tag: 'PUC-RS 2023', dif: 'Média', stem: 'Células procarióticas se diferenciam das eucarióticas porque', opts: ['não têm material genético.', 'não têm núcleo organizado.', 'não têm ribossomos.', 'não têm membrana plasmática.', 'são sempre multicelulares.'], ans: 1, res: 'Procariontes têm DNA, ribossomos e membrana, mas o material genético fica disperso no citoplasma, sem carioteca.', hit: 72, done: 1 },
  5: { tag: 'UFRGS 2024', dif: 'Média', example: true, stem: 'Considere as afirmações abaixo sobre as organelas de uma célula eucariótica animal.',
       items: ['A mitocôndria possui DNA próprio e ribossomos.', 'O retículo endoplasmático liso é o principal local de síntese de proteínas de exportação.', 'O complexo golgiense participa da formação do acrossomo do espermatozoide.'],
       ask: 'Quais estão corretas?', opts: ['Apenas I.', 'Apenas II.', 'Apenas I e III.', 'Apenas II e III.', 'I, II e III.'], ans: 2,
       res: 'A II está errada. Os ribossomos do retículo rugoso sintetizam proteínas de exportação.<br>O retículo liso participa da síntese de lipídios e da desintoxicação celular.', hit: 68, done: 2 },
  6: { tag: 'UFRGS 2022', dif: 'Média', stem: 'Sobre o transporte através da membrana plasmática, é correto afirmar que', opts: ['a difusão facilitada gasta ATP.', 'a osmose é o movimento do soluto para o meio mais concentrado.', 'a bomba de sódio e potássio é um exemplo de transporte ativo.', 'o transporte passivo ocorre contra o gradiente de concentração.', 'a endocitose dispensa gasto de energia.'], ans: 2, res: 'A bomba de sódio e potássio usa ATP pra mover íons contra o gradiente, por isso é transporte ativo. Difusão facilitada e osmose são passivas.', hit: 59 },
  7: { tag: 'PUC-RS 2021', dif: 'Fácil', stem: 'A organela em que ocorrem o ciclo de Krebs e a cadeia respiratória é o(a)', opts: ['lisossomo.', 'ribossomo.', 'mitocôndria.', 'complexo golgiense.', 'centríolo.'], ans: 2, res: 'Na matriz mitocondrial acontece o ciclo de Krebs, e nas cristas, a cadeia respiratória, que produz a maior parte do ATP da célula.', hit: 84 },
  8: { tag: 'UFRGS 2020', dif: 'Fácil', stem: 'Os lisossomos são organelas que', opts: ['armazenam amido.', 'realizam fotossíntese.', 'contêm enzimas digestivas.', 'sintetizam lipídios.', 'produzem ribossomos.'], ans: 2, res: 'Lisossomos guardam enzimas hidrolíticas que fazem a digestão intracelular e a reciclagem de organelas velhas.', hit: 79 },
  25: { tag: 'PUC-RS 2024', dif: 'Difícil', stem: 'Na mitose, a separação das cromátides-irmãs, que migram para polos opostos da célula, acontece na', opts: ['prófase.', 'metáfase.', 'anáfase.', 'telófase.', 'intérfase.'], ans: 2, res: 'Na anáfase, as fibras do fuso encurtam e puxam as cromátides-irmãs, agora cromossomos independentes, para os polos da célula.', hit: 46 },
};
const ROMAN = ['I.', 'II.', 'III.', 'IV.'];
const LETTERS = 'ABCDE';
const PAGE_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 25];

function questionHTML(n, q) {
  const answered = q.done !== undefined;
  return `
    <div class="q-meta"><p class="eyebrow">${q.tag}${SEP}Biologia${SEP}Citologia</p><span>Dificuldade ${q.dif.toLowerCase()}</span></div>
    <div class="q-title"><h2 class="serif">Questão ${n}</h2>${q.example ? '<span>Exemplo</span>' : ''}</div>
    <div class="q-body">
      <p class="q-stem">${q.stem}</p>
      ${q.items ? `<ol class="q-items">${q.items.map((t, i) => `<li><b>${ROMAN[i]}</b><span>${t}</span></li>`).join('')}</ol>` : ''}
      ${q.ask ? `<p class="q-ask">${q.ask}</p>` : ''}
      <div class="opts" role="radiogroup" aria-label="Alternativas">
        ${q.opts.map((t, i) => {
          let cls = '', msg = '';
          if (answered) {
            if (i === q.ans) { cls = ' right'; msg = q.done === q.ans ? 'Tua resposta está correta&nbsp; ✓' : 'Resposta correta'; }
            else if (i === q.done) { cls = ' wrong'; msg = 'Tua resposta'; }
          }
          return `<button class="opt${cls}" data-i="${i}" role="radio" aria-checked="${answered && i === q.done}"${answered ? ' disabled' : ''}><span class="l">${LETTERS[i]}</span><span class="t">${t}</span><span class="msg">${msg}</span></button>`;
        }).join('')}
      </div>
      <div class="resol"${answered ? '' : ' style="height:0"'}><div class="resol-in"><h3>Resolução</h3><p>${q.res}</p></div></div>
    </div>`;
}

Pages.questoes = {
  title: 'Banco de questões — Zênite',
  html: () => `
  <div class="page">
    ${appHeader('questoes')}
    <main class="wrap">
      <section class="p-head">
        <div>
          <p class="eyebrow" data-a>UFRGS e PUC-RS${SEP}2011 – 2026</p>
          <h1 class="p-title serif" data-split>Banco de <em>questões</em></h1>
        </div>
        <label class="search" data-a>${SEARCH}<span class="sr">Buscar no enunciado</span><input type="search" placeholder="Buscar no enunciado" data-search></label>
      </section>

      <div class="qb">
        <button class="qb-filters-toggle" data-ftoggle aria-expanded="false">Filtros <span>${CHEV.replace('<svg', '<svg style="width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6"')}</span></button>
        <aside class="qb-filters" aria-label="Filtros">
          <div class="fl-head" data-a><h2 class="serif">Filtros</h2><button data-clear>Limpar</button></div>
          <div class="fl-group" data-a><p>Vestibular</p>
            <div class="fl-two"><button class="check-chip on" data-vest="ufrgs" aria-pressed="true">${CHECK}UFRGS</button><button class="check-chip on" data-vest="puc" aria-pressed="true">${CHECK}PUC-RS</button></div>
          </div>
          <div class="fl-group" data-a><p>Disciplina</p>
            <div class="select"><select aria-label="Disciplina" data-disc><option>Biologia</option><option>Química</option><option>Física</option><option>Matemática</option><option>História</option><option>Geografia</option><option>Linguagens</option></select>${CHEV}</div>
          </div>
          <div class="fl-group" data-a><p>Conteúdo</p>
            <div class="select"><select aria-label="Conteúdo" data-cont><option>Citologia</option><option>Genética</option><option>Ecologia</option><option>Fisiologia humana</option><option>Evolução</option><option>Botânica</option></select>${CHEV}</div>
          </div>
          <div class="fl-group" data-a><p>Ano da prova</p>
            <div class="range" data-range><span class="trk"></span><span class="fill"></span>
              <input type="range" min="2011" max="2026" value="2016" aria-label="Ano inicial" data-min>
              <input type="range" min="2011" max="2026" value="2026" aria-label="Ano final" data-max>
            </div>
            <div class="range-labels"><span data-minl>2016</span><span data-maxl>2026</span></div>
          </div>
          <div class="fl-group" data-a><p>Dificuldade</p>
            <div class="seg" role="group" aria-label="Dificuldade"><button class="chip">Fácil</button><button class="chip on">Média</button><button class="chip">Difícil</button></div>
          </div>
          <div class="checks" data-a>
            ${['Só não respondidas', 'Só as que errei', 'Questões salvas'].map(t => `<label class="cb"><input type="checkbox"><span class="box">${CHECK}</span>${t}</label>`).join('')}
          </div>
          <button class="btn btn-dark fl-save" data-save data-a>Salvar este filtro ${ARR}</button>
        </aside>
        <span class="qb-rule" aria-hidden="true"></span>
        <section class="qs" aria-live="polite">
          <div class="qs-head" data-a>
            <b>Sessão de 25 questões</b>
            <div class="pager" aria-label="Questões da sessão">
              ${PAGE_IDS.map(n => `${n === 25 ? '<span aria-hidden="true">…</span>' : ''}<button data-q="${n}" aria-label="Questão ${n}">${n}</button>`).join('')}
            </div>
          </div>
          <div class="q-wrap" data-a></div>
          <div class="q-foot" data-a>
            <span data-hit></span>
            <button class="prev" data-prev>${ARR}Anterior</button>
            <button class="btn btn-blue" data-next>Próxima ${ARR}</button>
          </div>
        </section>
      </div>
    </main>
    ${appFoot()}
  </div>`,
  mount(root, ctx) {
    const qs = JSON.parse(JSON.stringify(QUESTIONS));
    let cur = 5;
    const wrapEl = root.querySelector('.q-wrap');
    const hitEl = root.querySelector('[data-hit]');
    const pager = root.querySelector('.pager');
    const prev = root.querySelector('[data-prev]');
    const next = root.querySelector('[data-next]');

    const paintPager = () => pager.querySelectorAll('button').forEach(b => {
      const n = +b.dataset.q, q = qs[n];
      b.className = n === cur ? 'cur' : q.done === undefined ? '' : q.done === q.ans ? 'ok' : 'bad';
      b.setAttribute('aria-current', n === cur ? 'step' : 'false');
    });
    const render = () => {
      wrapEl.innerHTML = questionHTML(cur, qs[cur]);
      hitEl.textContent = `${qs[cur].hit}% dos alunos acertaram`;
      const i = PAGE_IDS.indexOf(cur);
      prev.disabled = i === 0;
      next.disabled = i === PAGE_IDS.length - 1;
      paintPager();
    };
    const go = n => {
      if (n === cur || !qs[n]) return;
      const dir = PAGE_IDS.indexOf(n) > PAGE_IDS.indexOf(cur) ? 1 : -1;
      gsap.to(wrapEl, { autoAlpha: 0, x: -24 * dir, filter: 'blur(4px)', duration: .28, ease: 'power2.in', onComplete() {
        cur = n; render();
        gsap.fromTo(wrapEl, { autoAlpha: 0, x: 24 * dir, filter: 'blur(4px)' }, { autoAlpha: 1, x: 0, filter: 'blur(0px)', duration: .7, ease: 'expo.out', clearProps: 'filter' });
        gsap.from(wrapEl.querySelectorAll('.opt'), { y: 10, autoAlpha: 0, duration: .6, stagger: .04, ease: 'expo.out', delay: .1 });
        const top = root.querySelector('.qs').getBoundingClientRect().top;
        if (top < 0) ctx.scrollTo(root.querySelector('.qs'), -110);
      } });
    };
    render();

    ctx.on(pager, 'click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.q); });
    ctx.on(prev, 'click', () => go(PAGE_IDS[PAGE_IDS.indexOf(cur) - 1]));
    ctx.on(next, 'click', () => go(PAGE_IDS[PAGE_IDS.indexOf(cur) + 1]));
    ctx.on(wrapEl, 'click', e => {
      const b = e.target.closest('.opt');
      if (!b || b.disabled) return;
      const q = qs[cur], i = +b.dataset.i;
      q.done = i;
      const opts = wrapEl.querySelectorAll('.opt');
      opts.forEach(o => { o.disabled = true; o.setAttribute('aria-checked', String(+o.dataset.i === i)); });
      const right = opts[q.ans];
      if (i === q.ans) {
        right.querySelector('.msg').innerHTML = 'Tua resposta está correta&nbsp; ✓';
        right.classList.add('right');
        gsap.fromTo(right, { scale: .985 }, { scale: 1, duration: .8, ease: 'elastic.out(1,.5)' });
        ctx.toast('Boa! +10 XP');
      } else {
        b.querySelector('.msg').textContent = 'Tua resposta';
        b.classList.add('wrong');
        gsap.fromTo(b, { x: -6 }, { x: 0, duration: .6, ease: 'elastic.out(1,.3)' });
        setTimeout(() => { right.querySelector('.msg').textContent = 'Resposta correta'; right.classList.add('right'); }, 350);
      }
      const res = wrapEl.querySelector('.resol');
      gsap.fromTo(res, { height: 0 }, { height: 'auto', duration: .9, ease: 'expo.out', delay: .25 });
      gsap.from(res.querySelector('.resol-in'), { y: 16, autoAlpha: 0, duration: .8, ease: 'expo.out', delay: .35 });
      paintPager();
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
    ctx.on(ft, 'click', () => { const o = !fl.classList.contains('open'); fl.classList.toggle('open', o); ft.setAttribute('aria-expanded', String(o)); if (o) gsap.from(fl, { autoAlpha: 0, y: -10, duration: .5, ease: 'expo.out' }); });
    ctx.on(root.querySelector('[data-search]'), 'keydown', e => { if (e.key === 'Enter' && e.target.value.trim()) ctx.toast(`Buscando “${e.target.value.trim()}”`); });
  },
};

/* ═════════════════════════ Provas ═════════════════════════ */
const EXAMS = [];
for (let y = 2026; y >= 2011; y--) { EXAMS.push([y, 'UFRGS', 'Vestibular']); EXAMS.push([y, 'PUC-RS', 'Verão']); }

Pages.provas = {
  title: 'Provas anteriores — Zênite',
  html: () => `
  <div class="page">
    ${appHeader('provas')}
    <main class="wrap">
      <section class="p-head no-line">
        <div>
          <p class="eyebrow" data-a>Acervo${SEP}2011 – 2026</p>
          <h1 class="p-title serif" data-split>Provas <em>anteriores</em></h1>
        </div>
        <div class="filters" data-a>
          <div class="chips" data-f role="group" aria-label="Vestibular"><button class="chip on" data-v="all">Todas</button><button class="chip" data-v="UFRGS">UFRGS</button><button class="chip" data-v="PUC-RS">PUC-RS</button></div>
        </div>
      </section>

      <section class="exam-banner tear-host" data-tearable data-frame aria-label="Prova em andamento">
        <canvas class="tear" aria-hidden="true"></canvas>
        <div class="exam-copy">
          <p class="eyebrow" data-a>Em andamento</p>
          <h2 class="serif" data-split>PUC-RS 2023</h2>
          <p data-a>Verão<i>/</i>Química Inorgânica</p>
          <a href="#/questoes" class="btn btn-white" data-a>Continuar ${ARR}</a>
        </div>
      </section>

      <div class="ed-head">
        <h2 class="h2 serif" data-a>Por edição</h2>
        <button class="sort" data-sort data-a>Mais recentes primeiro ${SORT}</button>
      </div>
      <div class="ed-table" role="table" aria-label="Provas por edição">
        <div class="ed-row ed-th" role="row" data-a><span role="columnheader">ANO</span><span role="columnheader">VESTIBULAR</span><span role="columnheader">EDIÇÃO</span><span></span></div>
        <div class="ed-rows" role="rowgroup"></div>
      </div>
    </main>
    ${appFoot()}
  </div>`,
  mount(root, ctx) {
    ctx.scene(root.querySelector('.exam-banner'), {
      mode: 2, paper: IMG.atena, paper2: IMG.ceu, under: IMG.noite, zoom: 1.02, anchor: [.5, 1], sweep: true, sweepDelay: 450, fallbackBg: IMG.atena,
    });
    const st = { f: 'all', asc: false, limit: 4 };
    const rowsEl = root.querySelector('.ed-rows');
    const sortBtn = root.querySelector('[data-sort]');
    const rowHTML = ([y, v, e]) => `<div class="ed-row" role="row"><span class="ed-y" role="cell">${y}</span><span class="ed-v" role="cell">${v}</span><span class="ed-e" role="cell">${e}</span><a href="#/questoes" class="link-ne" role="cell"><span>Ver questões</span>${NE}</a></div>`;
    const list = () => {
      let l = EXAMS.filter(r => st.f === 'all' || r[1] === st.f);
      if (st.asc) l = l.slice().reverse();
      return l;
    };
    const more = document.createElement('button');
    more.className = 'link-ne';
    more.style.cssText = 'margin-top:28px';
    more.innerHTML = `<span>Ver mais edições</span>${SORT.replace('<svg', '<svg class="ne" style="width:11px;height:14px"')}`;
    rowsEl.after(more);
    const render = (animate) => {
      const l = list();
      rowsEl.innerHTML = l.slice(0, st.limit).map(rowHTML).join('');
      more.style.display = st.limit >= l.length ? 'none' : '';
      if (animate) gsap.from(rowsEl.children, { autoAlpha: 0, y: 14, duration: .7, stagger: .045, ease: 'expo.out' });
    };
    render(false);
    rowsEl.querySelectorAll('.ed-row').forEach(r => r.setAttribute('data-a', ''));
    const swap = () => gsap.to(rowsEl.children, { autoAlpha: 0, y: -8, duration: .22, stagger: .02, ease: 'power2.in', onComplete: () => render(true) });
    ctx.on(root.querySelector('[data-f]'), 'click', e => {
      const b = e.target.closest('.chip');
      if (!b || b.classList.contains('on')) return;
      b.parentElement.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
      st.f = b.dataset.v; st.limit = 4; swap();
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
      gsap.from([...rowsEl.children].slice(from), { autoAlpha: 0, y: 14, duration: .7, stagger: .04, ease: 'expo.out' });
      more.style.display = st.limit >= l.length ? 'none' : '';
      ctx.refresh();
    });
  },
};

/* ═════════════════════════ Simulados ═════════════════════════ */
const SIM = {
  vest: [['UFRGS', 'UFRGS'], ['PUC-RS', 'PUC-RS'], ['As duas', 'UFRGS e PUC-RS']],
  disc: [['Todas', 'Todas as matérias'], ['Biologia', 'Biologia'], ['Química', 'Química'], ['Outras', 'Outras matérias']],
  qtd: [['10', '10 questões'], ['25', '25 questões'], ['45', '45 questões'], ['60', '60 questões']],
  dur: [['30 min', '30 minutos de prova'], ['1 hora', '1 hora de prova'], ['2 horas', '2 horas de prova'], ['Livre', 'Sem limite de tempo']],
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
          <h1 class="b-title serif" data-split>Monta o teu <em>treino.</em></h1>
          <p class="b-sub" data-a>Escolhe a prova, o tempo e a quantidade de questões.</p>
        </div>
      </section>

      <div class="sim-grid">
        <section>
          <h2 class="h2 serif" data-a>Configuração</h2>
          <div class="cfg">
            ${[['vest', 'Vestibular', 0], ['disc', 'Disciplina', 1], ['qtd', 'Questões', 1], ['dur', 'Duração', 1]].map(([k, l, d]) =>
              `<div class="cfg-row" data-a><b id="cfg-${k}">${l}</b><div class="chips" role="radiogroup" aria-labelledby="cfg-${k}" data-g="${k}">${SIM[k].map(([t], i) => `<button class="chip${i === d ? ' on' : ''}" role="radio" aria-checked="${i === d}" data-i="${i}">${t}</button>`).join('')}</div></div>`).join('')}
          </div>
        </section>
        <aside class="sum" data-a aria-live="polite">
          <p class="eyebrow">Teu simulado</p>
          <h2 class="serif"><span class="swap" data-s="disc">Biologia</span></h2>
          <p class="v"><span class="swap" data-s="vest">UFRGS</span></p>
          <hr>
          <ul><li><span class="swap" data-s="qtd">25 questões</span></li><li><span class="swap" data-s="dur">1 hora de prova</span></li></ul>
          <button class="btn btn-blue btn-full" data-start>Começar simulado ${ARR}</button>
        </aside>
      </div>
    </main>
    ${appFoot()}
  </div>`,
  mount(root, ctx) {
    ctx.scene(root.querySelector('.sim-banner'), { mode: 0, paper: IMG.ceu, under: IMG.noite, zoom: 1.5, anchor: [.97, .98], fallbackBg: IMG.ceu });
    root.querySelectorAll('[data-g]').forEach(g => ctx.on(g, 'click', e => {
      const b = e.target.closest('.chip');
      if (!b || b.classList.contains('on')) return;
      g.querySelectorAll('.chip').forEach(c => { c.classList.toggle('on', c === b); c.setAttribute('aria-checked', String(c === b)); });
      gsap.fromTo(b, { scale: .94 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.5)' });
      ctx.swapText(root.querySelector(`[data-s="${g.dataset.g}"]`), SIM[g.dataset.g][+b.dataset.i][1]);
    }));
    ctx.on(root.querySelector('[data-start]'), 'click', () => { ctx.toast('Simulado pronto. Boa prova!'); setTimeout(() => ctx.go('#/questoes'), 700); });
  },
};

/* ═════════════════════════ Revisão ═════════════════════════ */
Pages.revisao = {
  title: 'Revisão — Zênite',
  html: () => `
  <div class="page">
    ${appHeader('revisao')}
    <main class="wrap">
      <section class="p-head no-line">
        <div>
          <p class="eyebrow" data-a>Revisão${SEP}${dateLong}</p>
          <h1 class="p-title serif" data-split>O que revisar <em>hoje?</em></h1>
        </div>
        <a href="#/desempenho" class="btn btn-dark" style="width:219px;margin-bottom:6px" data-a>Ver desempenho ${ARR}</a>
      </section>

      <section class="rev-banner" data-frame>
        <div class="navy-panel">
          <p class="eyebrow">Biologia${SEP}25 erros</p>
          <h2 class="serif">Citologia e Moléculas da Vida</h2>
          <p>Tenta resolver de novo cinco questões de Citologia.</p>
          <a href="#/questoes" class="btn btn-white">Revisar agora ${ARR}</a>
        </div>
        <div class="tear-host rev-img" data-tearable>
          <canvas class="tear" aria-hidden="true"></canvas>
          <div class="kid" data-kid><img src="${IMG.lendo}" alt="Estudante lendo um livro" width="1100" height="1100"></div>
        </div>
      </section>

      <div class="next-head">
        <h2 class="h2 serif" data-a>Próximos assuntos</h2>
        <div class="goal" data-a><div class="row"><span>Meta do dia</span><span data-goal>0 de 5 erros revisados</span></div>${bar(0)}</div>
      </div>
      <ol class="next-list">
        ${[['02', 'Química Inorgânica', 'Química', '10 erros'], ['03', 'Brasil República', 'História', '8 erros'], ['04', 'Eletrodinâmica', 'Física', '6 erros']]
          .map(([n, t, d, e]) => `<li data-a><span class="n">${n}</span><h3>${t}</h3><span class="d">${d}</span><span class="e">${e}</span><a href="#/questoes" class="link-ne"><span>Revisar</span>${NE}</a></li>`).join('')}
      </ol>
    </main>
    ${appFoot()}
  </div>`,
  mount(root, ctx) {
    ctx.scene(root.querySelector('.rev-img'), { mode: 1, paper: IMG.ceu, under: IMG.noite, zoom: 1.04, anchor: [.62, .5], fallbackBg: IMG.ceu });
    root.querySelector('.rev-img .kid').style.height = '91.3%';
  },
};

window.Pages = Pages;
window.ZIcons = { ARR, NE, GLYPH, CHECK, THEME_ICONS, NAV };
})();
