/* ═══════════════════════════════════════════════════════════
   Zênite v2 — pages: markup + behaviour for every screen
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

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

/* ═════════════════════════ Sessions ═════════════════════════
   Every button that sends the student to study opens a session with
   exactly its questions. Filters of the free bank never leak into them. */
const qLang = q => !q.lingua || q.lingua === Store.langFor(q.prova);
const usable = () => BANK.questoes.filter(qLang);
const dm = t => new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
const dayNum = k => Math.round(Date.UTC(...k.split('-').map((x, i) => i === 1 ? x - 1 : +x)) / 864e5);
const Sess = {
  /* one content (or a whole discipline): new questions first, then the missed ones */
  topic(mat, cont, plan = 10) {
    const A = Store.state.answers;
    const rank = q => A[q.id] === undefined ? 0 : !Store.isRight(q, A[q.id]) ? 1 : 2;
    const qs = usable().filter(q => q.materia === mat && (!cont || q.conteudo === cont)).sort((a, b) => rank(a) - rank(b));
    const qids = qs.slice(0, plan).map(q => q.id);
    return Store.openSession({ kind: 'rec', key: `rec:${mat}:${cont || '*'}`, title: cont ? `${mat} · ${cont}` : mat, sub: 'Sessão recomendada', qids, plan,
      note: qids.length < plan ? `A sessão ia ter ${plan} questões, mas o banco só tem ${qids.length} de ${cont || mat}.` : '' });
  },
  /* the topics with the most errors, together */
  topics(list) {
    const A = Store.state.answers, set = new Set(list.map(t => t.mat + '|' + t.cont));
    const rank = q => A[q.id] !== undefined && !Store.isRight(q, A[q.id]) ? 0 : A[q.id] === undefined ? 1 : 2;
    const qids = usable().filter(q => set.has(q.materia + '|' + q.conteudo)).sort((a, b) => rank(a) - rank(b)).slice(0, 15).map(q => q.id);
    return Store.openSession({ kind: 'rec', key: `rec:topicos:${[...set].sort().join(',')}`, title: list.map(t => t.cont).join(', '), sub: 'Tópicos com mais erros', qids, plan: 15 });
  },
  /* questions whose last attempt was wrong */
  review(mat, cont, plan = 5) {
    const items = Store.reviewItems().filter(i => (!mat || i.mat === mat) && (!cont || i.cont === cont)).sort((a, b) => b.erros - a.erros || b.last - a.last);
    if (!items.length) return null;
    const qids = items.slice(0, plan).map(i => i.qid);
    return Store.openSession({ kind: 'revisao', key: `rev:${mat || '*'}:${cont || '*'}`, title: `Revisão · ${cont || mat || 'todas as erradas'}`, sub: cont ? mat : 'Questões erradas', qids, plan,
      note: qids.length < plan ? `Eram ${plan} questões planejadas; só ${qids.length === 1 ? 'uma está' : qids.length + ' estão'} esperando revisão aqui, então a sessão ficou com ${qids.length}.` : '' });
  },
  saved() {
    const qids = Object.keys(Store.state.saved).filter(id => Store.byId(id));
    if (!qids.length) return null;
    return Store.openSession({ kind: 'salvas', key: 'salvas', title: 'Questões salvas', sub: `${qids.length} ${qids.length === 1 ? 'questão' : 'questões'}`, qids });
  },
  wrong() {
    const qids = Store.reviewItems().map(i => i.qid);
    if (!qids.length) return null;
    return Store.openSession({ kind: 'erradas', key: 'erradas', title: 'Questões erradas', sub: `${qids.length} ${qids.length === 1 ? 'questão' : 'questões'} com a última tentativa errada`, qids });
  },
  free(reset) { return Store.openSession({ kind: 'livre', reset }); },
};
function startSession(ctx, r, empty) {
  if (!r) { ctx.toast(empty || 'Nenhuma questão pra essa sessão'); return; }
  if (r.s.kind !== 'livre' && r.resumed) ctx.toast('Retomando de onde tu parou');
  else if (r.s.note) ctx.toast(r.s.note);
  if (location.hash === '#/questoes') { ctx.go('#/questoes?' + Date.now()); return; }
  ctx.go('#/questoes');
}
/* what to study now, from the history */
function recommend() {
  const an = Store.analyze(Store.query());
  const weak = Object.entries(an.byCont).map(([k, v]) => Object.assign({ mat: k.split('|')[0], cont: k.split('|')[1] }, v))
    .filter(c => c.n >= 3 && c.rate < .6).sort((a, b) => a.rate - b.rate || b.n - a.n)[0];
  if (weak) return { kind: 'weak', mat: weak.mat, cont: weak.cont, text: `Teu ponto mais fraco agora é ${weak.cont}, de ${weak.mat}: ${weak.right} de ${weak.n} na primeira tentativa. Vamos reforçar?`, cta: 'Começar sessão' };
  const pend = Store.reviewItems();
  if (pend.length >= 3) return { kind: 'review', text: `Tem ${pend.length} questões erradas esperando revisão. Que tal começar por elas?`, cta: 'Revisar agora' };
  const A = Store.state.answers;
  const mats = bankMats().map(m => { const t = usable().filter(q => q.materia === m), d = t.filter(q => A[q.id] !== undefined).length; return { m, left: t.length - d, p: t.length ? d / t.length : 1 }; }).filter(x => x.left > 0);
  if (!mats.length) return { kind: 'free', text: 'Tu já passou por todas as questões do banco. Dá pra refazer as que errou na revisão.', cta: 'Abrir o banco' };
  const lo = Math.min(...mats.map(x => x.p)), ties = mats.filter(x => x.p === lo);
  const pick = ties[dayNum(Store.dayKey()) % ties.length];
  return { kind: 'new', mat: pick.m, text: an.first ? `Que tal ${pick.m} hoje? Tem ${pick.left} questões que tu ainda não fez.` : `Começa por ${pick.m}: são ${pick.left} questões da UFRGS e da PUCRS esperando.`, cta: 'Começar sessão' };
}
function runRecommend(ctx, r) {
  if (r.kind === 'weak') return startSession(ctx, Sess.topic(r.mat, r.cont));
  if (r.kind === 'review') return startSession(ctx, Sess.review(null, null, 10));
  if (r.kind === 'new') return startSession(ctx, Sess.topic(r.mat, null));
  return startSession(ctx, Sess.free(true));
}
const KIND_NAME = { livre: 'Banco livre', rec: 'Recomendada', revisao: 'Revisão', prova: 'Prova', salvas: 'Salvas', erradas: 'Erradas' };
function sessProgress(s) {
  if (s.kind === 'livre') { const n = Object.keys(s.picks).length; return { n, total: null, p: null, text: `${n} ${n === 1 ? 'questão respondida' : 'questões respondidas'} no banco livre` }; }
  const n = s.qids.filter(id => s.picks[id]).length;
  return { n, total: s.qids.length, p: s.qids.length ? n / s.qids.length : 0, text: `${n} de ${s.qids.length} questões` };
}
const resumeSpec = s => s.kind === 'livre' ? { kind: 'livre' } : { kind: s.kind, key: s.key };
const nn = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const rateTxt = (s, o = {}) => s && s.n ? `${pct(s.rate)}%${o.count === false ? '' : ` (${s.right}/${s.n})`}` : (o.empty || 'Sem dados');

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
    ctx.scene(root.querySelector('.home-banner'), { mode: 0, paper: IMG.sky(), under: IMG.stars, zoom: 1.52, anchor: [.97, .98], fallbackBg: IMG.sky() });
    root.querySelectorAll('[data-rec]').forEach(b => ctx.on(b, 'click', () => runRecommend(ctx, recommend())));
    ctx.on(root.querySelector('[data-resume]'), 'click', () => { const s = Store.resumeTarget(); if (s) startSession(ctx, Store.openSession(resumeSpec(s))); });
  },
};

/* ═════════════════════════ Perfil ═════════════════════════ */
const LADDER = [['Aurora', '1 a 9', 'sun', 'orange'], ['Cometa', '10 a 19', 'comet', 'purple'], ['Constelação', '20 a 29', 'const', 'blue'], ['Zênite', '30 em diante', 'apex', 'green']];
const hm = min => `${Math.floor(min / 60)}h${min % 60 ? String(min % 60).padStart(2, '0') : ''}`;
function reviewGroups(by = 'cont') {
  const g = {};
  Store.reviewItems().forEach(i => {
    const k = by === 'mat' ? i.mat : i.mat + '|' + i.cont;
    const x = g[k] || (g[k] = { key: k, mat: i.mat, cont: by === 'mat' ? null : i.cont, n: 0, erros: 0, tries: 0, last: 0 });
    x.n++; x.erros += i.erros; x.tries += i.tries; x.last = Math.max(x.last, i.last);
  });
  return Object.values(g);
}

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

/* ── performance: everything from the attempts, through Store.analyze ── */
const TONES = ['blue', 'green', 'purple', 'teal', 'orange', 'red'];
const slug = s => norm(s).replace(/[^a-z]/g, '');
const MIN_SAMPLE = 5;
const rateSub = an => !an.first ? 'Nenhuma questão respondida ainda'
  : `${an.right} de ${an.first} na primeira tentativa${an.first < 10 ? ' · amostra pequena' : ''}`;
const PERIODS = [['hoje', 'Hoje'], ['7', '7 dias'], ['30', '30 dias'], ['90', '90 dias'], ['ano', 'Este ano'], ['tudo', 'Todo o histórico'], ['custom', 'Personalizado']];
function periodRange(p, c) {
  const t = Store.dayKey();
  if (p === 'hoje') return [t, t];
  if (p === 'ano') return [t.slice(0, 4) + '-01-01', t];
  if (p === 'custom') return [c.from || t, c.to || t].sort();
  if (p === 'tudo') { const a = Store.data.attempts; return [a.length ? a.reduce((m, x) => x.day < m ? x.day : m, t) : t, t]; }
  return [Store.addDays(t, -(+p - 1)), t];
}
const Perf = {
  perf(o) {
    const [from, to] = o.range;
    const list = Store.query({ from, to, vest: o.vest === 'all' ? null : o.vest });
    const an = Store.analyze(list);
    const subjects = bankMats().map((m, i) => {
      const s = an.byMat[m] || { n: 0, right: 0, wrong: 0, rate: null, tries: 0, wrongTries: 0 };
      const topics = Object.entries(an.byCont).filter(([k]) => k.startsWith(m + '|')).map(([k, v]) => Object.assign({ name: k.split('|')[1], subject: m }, v));
      return Object.assign({ id: slug(m), name: m, tone: TONES[i % TONES.length], topics }, s);
    });
    const sample = subjects.filter(s => s.n >= MIN_SAMPLE).sort((a, b) => b.rate - a.rate || b.n - a.n);
    const days = []; for (let k = from; k <= to && days.length < 400; k = Store.addDays(k, 1)) days.push(k);
    return Object.assign(an, {
      from, to, subjects, days,
      series: days.map(k => an.byDay[k] && an.byDay[k].n ? Math.round(an.byDay[k].rate * 100) : null),
      seriesN: days.map(k => an.byDay[k] ? an.byDay[k].n : 0),
      best: sample[0] || null, worst: sample.length > 1 ? sample[sample.length - 1] : null,
      worstTopics: subjects.flatMap(s => s.topics).filter(t => t.wrongTries > 0).sort((a, b) => b.wrongTries - a.wrongTries || a.rate - b.rate),
      pending: Store.reviewItems().length,
    });
  },
};

/* ═════════════════════════ Desempenho ═════════════════════════ */
const CH = { W: 600, H: 250, x0: 46, x1: 590, yTop: 14, yBot: 212, lo: 0, hi: 100 };
const dayLab = k => `${k.slice(8, 10)}/${k.slice(5, 7)}`;

function lineChart(p) {
  const series = p.series, { W, H, x0, x1, yTop, yBot, lo, hi } = CH, n = series.length;
  const ys = v => yBot - (v - lo) / (hi - lo) * (yBot - yTop);
  const xs = i => n === 1 ? (x0 + x1) / 2 : x0 + (x1 - x0) * i / (n - 1);
  const pts = series.map((v, i) => v === null ? null : [xs(i), ys(v)]);
  const live = pts.filter(Boolean);
  const path = live.length > 1 ? 'M' + live.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L') : '';
  const area = path ? path + ` L${live[live.length - 1][0].toFixed(1)} ${yBot} L${live[0][0].toFixed(1)} ${yBot} Z` : '';
  const step = Math.max(1, Math.ceil(n / 7));
  const last = live.length ? series.filter(v => v !== null).pop() : null;
  return `
  <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${!live.length ? 'Sem respostas no período' : `Taxa de acerto por dia no período; último dia com respostas: ${last}%`}">
    <defs><linearGradient id="perfFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--blue)" stop-opacity=".16"/><stop offset="1" stop-color="var(--blue)" stop-opacity="0"/></linearGradient></defs>
    <g class="grid">${[100, 75, 50, 25, 0].map(v => `<line x1="${x0}" x2="${x1}" y1="${ys(v)}" y2="${ys(v)}"/><text class="ylab" x="0" y="${ys(v) + 4}">${v}%</text>`).join('')}</g>
    ${p.days.map((k, i) => (n - 1 - i) % step ? '' : `<text class="xlab" x="${xs(i)}" y="${H - 4}" text-anchor="middle">${dayLab(k)}</text>`).join('')}
    <path class="area" d="${area}"/>
    <path class="line" d="${path}" pathLength="1"/>
    ${pts.map((q, i) => q ? `<circle class="pt" data-i="${i}" cx="${q[0]}" cy="${q[1]}" r="${n > 60 ? 2.2 : 3.4}"/>` : '').join('')}
    ${!live.length ? `<text class="empty-lab" x="${(x0 + x1) / 2}" y="${(yTop + yBot) / 2}" text-anchor="middle">Sem respostas nesse período</text>` : ''}
    <line class="hover-line" x1="0" x2="0" y1="${yTop}" y2="${yBot}"/>
  </svg>`;
}

function subjTable(p) {
  const row = (s, cls) => `
    <span class="nm">${cls === 'main' ? '<i class="dot"></i>' : ''}${s.name}</span>
    <span class="num r">${s.n}</span><span class="num r">${s.right}</span><span class="num r${s.wrong ? ' bad' : ''}">${s.wrong}</span>
    <span class="st-rate">${bar(s.n ? s.rate : 0, 't-' + s.tone)}<span>${s.n ? `${pct(s.rate)}%` : '—'}</span></span>`;
  return p.subjects.map(s => `
    <div class="st-subj t-${s.tone}${s.n ? '' : ' empty'}" data-subj="${s.id}">
      <button class="st-main st-row" aria-expanded="false">${row(s, 'main')}<span class="st-chev">${CHEV}</span></button>
      <div class="st-topics" hidden><div class="st-topics-in">
        ${s.topics.slice().sort((a, b) => b.n - a.n).map(t => `<div class="st-topic st-row">${row(Object.assign({ tone: s.tone }, t), 'sub')}<span>${t.n >= 2 ? `<button class="link st-go" data-topic="${esc(s.name)}|${esc(t.name)}">Treinar</button>` : ''}</span></div>`).join('')}
      </div></div>
    </div>`).join('');
}

function topicsList(p) {
  const tones = ['red', 'orange', 'purple', 'blue', 'teal', 'green'];
  if (!p.worstTopics.length) return `<li class="topics-empty">${p.attempts ? 'Nenhum erro nesse período.' : 'Os tópicos aparecem quando tu errar alguma questão.'}</li>`;
  return p.worstTopics.slice(0, 6).map((t, i) => `<li class="t-${tones[i]}"><span class="n">0${i + 1}</span><b>${t.name}<small>${t.subject}</small></b><em>${nn(t.wrongTries, 'erro', 'erros')}<small>em ${nn(t.tries, 'tentativa', 'tentativas')}</small></em></li>`).join('');
}

function pairsHTML(p) {
  const list = p.subjects.map(s => {
    const u = Store.analyze(Store.query({ from: p.from, to: p.to, vest: 'UFRGS', mat: s.name })), q = Store.analyze(Store.query({ from: p.from, to: p.to, vest: 'PUCRS', mat: s.name }));
    return { name: s.name, u, q };
  }).filter(x => x.u.first || x.q.first);
  if (!list.length) return { html: '', note: 'Responde questões das duas provas pra comparar as matérias.' };
  const both = list.filter(x => x.u.first >= MIN_SAMPLE && x.q.first >= MIN_SAMPLE);
  const gap = both.sort((a, b) => Math.abs(b.u.rate - b.q.rate) - Math.abs(a.u.rate - a.q.rate))[0];
  const cell = (a, k) => `<span class="v ${k}">${a.first ? `${pct(a.rate)}%<small> ${a.right}/${a.first}</small>` : '—'}</span>`;
  return {
    html: list.map(x => `<div class="pair" title="${x.name}"><b>${x.name}</b><div class="bars">${bar(x.u.rate || 0, 'u')}${bar(x.q.rate || 0, 'p')}</div>${cell(x.u, 'u')}${cell(x.q, 'p')}</div>`).join(''),
    note: gap && pct(gap.u.rate) !== pct(gap.q.rate) ? `A maior diferença está em ${gap.name}: ${pct(gap.u.rate)}% na UFRGS (${gap.u.right}/${gap.u.first}) e ${pct(gap.q.rate)}% na PUCRS (${gap.q.right}/${gap.q.first}).` : `A comparação por matéria só aparece com pelo menos ${MIN_SAMPLE} questões de cada prova.`,
  };
}
const fmtMs = ms => ms === null ? '—' : ms < 60000 ? `${Math.round(ms / 1000)} s` : `${Math.floor(ms / 60000)} min ${String(Math.round(ms % 60000 / 1000)).padStart(2, '0')} s`;
const areaRow = s => `<div class="area-row" data-id="${s.id}"><b>${s.name}</b>${bar(s.n ? s.rate : 0, 't-' + s.tone)}<span>${s.n ? `${pct(s.rate)}% <small>(${s.right}/${s.n})</small>` : '<small>Sem dados</small>'}</span></div>`;

function perfCards(p) {
  const ins = s => s && `${pct(s.rate)}% de acerto (${s.right}/${s.n})`;
  return [
    statCard('green', 'Taxa de acerto', 'check', p.first ? pct(p.rate) + '%' : '—', rateSub(p)),
    statCard('blue', 'Questões no período', 'bars', p.unique, p.attempts ? `${nn(p.attempts, 'tentativa', 'tentativas')} · ${p.redo} refeitas` : 'Nenhuma no período'),
    statCard('purple', 'Melhor área', 'list', p.best ? p.best.name : '—', p.best ? ins(p.best) : `Amostra insuficiente: precisa de ${MIN_SAMPLE} questões numa matéria`, { word: 1 }),
    statCard('orange', 'Ponto de atenção', 'medal', p.worst ? p.worst.name : '—', p.worst ? ins(p.worst) : `Amostra insuficiente: precisa de duas matérias com ${MIN_SAMPLE} questões`, { word: 1 }),
    statCard('teal', 'Revisões', 'star', p.redo ? `${pct(p.redoRate)}%` : '—', p.redo ? `${p.redoRight} de ${p.redo} refeitas certas · ${nn(p.laterRight, 'erro corrigido', 'erros corrigidos')}` : 'Nenhuma questão refeita no período'),
    statCard('red', 'Erros pendentes', 'target', p.pending, p.pending ? 'Esperando revisão, de todo o histórico' : 'Nada pra revisar'),
    statCard('blue', 'Tempo médio', 'clock', fmtMs(p.avgMs), p.timed ? `Por questão, em ${nn(p.timed, 'resposta cronometrada', 'respostas cronometradas')}` : 'Sem tempo registrado no período', { word: 1 }),
    statCard('green', 'UFRGS / PUCRS', 'bars', `${p.byVest.UFRGS ? pct(p.byVest.UFRGS.rate) + '%' : '—'} / ${p.byVest.PUCRS ? pct(p.byVest.PUCRS.rate) + '%' : '—'}`, `${p.byVest.UFRGS ? p.byVest.UFRGS.n : 0} UFRGS · ${p.byVest.PUCRS ? p.byVest.PUCRS.n : 0} PUCRS na 1ª tentativa`, { word: 1 }),
  ].join('');
}

Pages.desempenho = {
  title: 'Desempenho — Zênite',
  html: () => {
    const st = Pages.desempenho.st = Pages.desempenho.st || { v: 'all', per: 'tudo', c: {} };
    const p = Perf.perf({ vest: st.v, range: periodRange(st.per, st.c) });
    const pr = pairsHTML(p);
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
          <div class="chips" data-f role="group" aria-label="Vestibular">${[['all', 'Todas'], ['UFRGS', 'UFRGS'], ['PUCRS', 'PUCRS']].map(([k, l]) => `<button class="chip${st.v === k ? ' on' : ''}" data-v="${k}">${l}</button>`).join('')}</div>
        </div>
      </section>
      <div class="per-bar" data-a>
        <div class="chips per-chips" data-per role="group" aria-label="Período">${PERIODS.map(([k, l]) => `<button class="chip${st.per === k ? ' on' : ''}" data-p="${k}">${l}</button>`).join('')}</div>
        <div class="per-custom" data-custom${st.per === 'custom' ? '' : ' hidden'}><label>De <input type="date" data-from value="${p.from}"></label><label>até <input type="date" data-to value="${p.to}"></label></div>
        <span class="range-note" data-k="range">${dm(p.from + 'T12:00')}${p.from !== p.to ? ` a ${dm(p.to + 'T12:00')}` : ''}</span>
      </div>
      <p class="perf-note" data-k="note">${perfNote(p)}</p>

      <section class="stats stats8" aria-label="Resumo do período" data-k="cards">${perfCards(p)}</section>

      <section class="grid2">
        <div class="card">
          <h2 class="h2 serif" data-a>Acerto por área</h2>
          <div class="area-bars" data-k="areas">${p.subjects.map(areaRow).join('')}</div>
        </div>
        <div class="card">
          <h2 class="h2 serif" data-a>Evolução diária da taxa de acerto</h2>
          <div class="chart" data-a data-k="chart">${lineChart(p)}<div class="chart-tip"></div></div>
        </div>
      </section>

      <section class="card stack" style="margin-top:clamp(16px,1.5vw,22px)">
        <div class="card-h" data-a><h2 class="h2 serif">Questões por matéria</h2><span class="muted" style="font-size:15px">Primeira tentativa de cada questão. Clica numa matéria pra ver cada conteúdo</span></div>
        <div class="subj-table" data-a>
          <div class="st-row st-th"><span>Matéria</span><span class="r">Feitas</span><span class="r">Acertos</span><span class="r">Erros</span><span>Taxa de acerto</span><span></span></div>
          <div data-k="subj">${subjTable(p)}</div>
          <div class="st-foot"><span>Total no período</span><span data-k="foot">${footTxt(p)}</span></div>
        </div>
      </section>

      <section class="grid2 stack">
        <div class="card">
          <h2 class="h2 serif" data-a>Tópicos com mais erros</h2>
          <ol class="topics" data-k="topics">${topicsList(p)}</ol>
          <button class="link-ne" data-a data-train${p.worstTopics.length ? '' : ' hidden'}><span>Treinar esses tópicos</span>${NE}</button>
        </div>
        <div class="card">
          <div class="card-h" data-a><h2 class="h2 serif">UFRGS e PUCRS</h2><div class="pair-legend"><span><i></i>UFRGS</span><span><i class="p"></i>PUCRS</span></div></div>
          <div class="pairs" data-k="pairs">${pr.html}</div>
          <p class="note" data-a data-k="pnote">${pr.note}</p>
        </div>
      </section>
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    const st = Pages.desempenho.st;
    const $ = k => root.querySelector(`[data-k="${k}"]`);
    const chartBox = $('chart');
    let p = Perf.perf({ vest: st.v, range: periodRange(st.per, st.c) });

    ctx.onEnter(chartBox, () => {
      const l = chartBox.querySelector('.line');
      if (l.getAttribute('d')) gsap.fromTo(l, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: 'power3.inOut' });
      gsap.from(chartBox.querySelectorAll('.pt'), { scale: 0, transformOrigin: 'center', transformBox: 'fill-box', duration: .5, stagger: .03, ease: 'back.out(3)', delay: .2 });
    });
    const tip = chartBox.querySelector('.chart-tip');
    ctx.on(chartBox, 'pointermove', e => {
      const svg = chartBox.querySelector('svg'), r = svg.getBoundingClientRect();
      const vx = (e.clientX - r.left) / r.width * CH.W, n = p.series.length;
      const i = n === 1 ? 0 : Math.max(0, Math.min(n - 1, Math.round((vx - CH.x0) / (CH.x1 - CH.x0) * (n - 1))));
      const pt = svg.querySelector(`.pt[data-i="${i}"]`);
      if (!pt) { tip.style.opacity = 0; return; }
      const cx = +pt.getAttribute('cx'), cy = +pt.getAttribute('cy');
      const hl = svg.querySelector('.hover-line');
      hl.setAttribute('x1', cx); hl.setAttribute('x2', cx); hl.style.opacity = 1;
      tip.textContent = `${dayLab(p.days[i])} · ${p.series[i]}% (${Math.round(p.series[i] * p.seriesN[i] / 100)}/${p.seriesN[i]})`;
      tip.style.left = (cx / CH.W * r.width) + 'px';
      tip.style.top = (cy / CH.H * r.height) + 'px';
      tip.style.opacity = 1;
    });
    ctx.on(chartBox, 'pointerleave', () => { const hl = chartBox.querySelector('.hover-line'); if (hl) hl.style.opacity = 0; tip.style.opacity = 0; });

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
      } else {
        gsap.to(box, { height: 0, duration: .5, ease: 'expo.inOut', onComplete() { box.hidden = true; gsap.set(box, { clearProps: 'height' }); ctx.refresh(); } });
      }
    };
    ctx.on(subjBox, 'click', e => {
      const t = e.target.closest('[data-topic]');
      if (t) { const [m, c] = t.dataset.topic.split('|'); return startSession(ctx, Sess.topic(m, c)); }
      const b = e.target.closest('.st-main'); if (b && !b.parentElement.classList.contains('empty')) toggle(b.parentElement);
    });
    ctx.on(root.querySelector('[data-train]'), 'click', () => startSession(ctx, Sess.topics(p.worstTopics.slice(0, 3).map(t => ({ mat: t.subject, cont: t.name })))));

    /* filters: vestibular and period work together */
    ctx.on(root.querySelector('[data-f]'), 'click', e => {
      const b = e.target.closest('.chip');
      if (!b || b.classList.contains('on')) return;
      b.parentElement.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
      st.v = b.dataset.v; update();
    });
    const custom = root.querySelector('[data-custom]');
    ctx.on(root.querySelector('[data-per]'), 'click', e => {
      const b = e.target.closest('.chip');
      if (!b || b.classList.contains('on')) return;
      b.parentElement.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
      st.per = b.dataset.p;
      custom.hidden = st.per !== 'custom';
      if (st.per === 'custom') { st.c.from = root.querySelector('[data-from]').value; st.c.to = root.querySelector('[data-to]').value; }
      update();
    });
    custom.querySelectorAll('input').forEach(i => ctx.on(i, 'change', () => { st.c.from = root.querySelector('[data-from]').value; st.c.to = root.querySelector('[data-to]').value; update(); }));

    function update() {
      p = Perf.perf({ vest: st.v, range: periodRange(st.per, st.c) });
      const swap = (k, h) => { const el = $(k); if (!el) return; el.innerHTML = h; gsap.fromTo(el, { autoAlpha: .2 }, { autoAlpha: 1, duration: .5, ease: 'power2.out' }); };
      swap('cards', perfCards(p));
      swap('areas', p.subjects.map(areaRow).join(''));
      chartBox.querySelector('svg').outerHTML = lineChart(p);
      const l = chartBox.querySelector('.line');
      if (l.getAttribute('d')) gsap.fromTo(l, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power3.inOut' });
      const open = [...subjBox.querySelectorAll('.st-subj.open')].map(el => el.dataset.subj);
      subjBox.innerHTML = subjTable(p);
      open.forEach(id => { const el = subjBox.querySelector(`[data-subj="${id}"]`); if (el && !el.classList.contains('empty')) toggle(el); });
      swap('foot', footTxt(p));
      swap('topics', topicsList(p));
      root.querySelector('[data-train]').hidden = !p.worstTopics.length;
      const pr = pairsHTML(p);
      swap('pairs', pr.html); swap('pnote', pr.note);
      swap('note', perfNote(p));
      $('range').textContent = `${dm(p.from + 'T12:00')}${p.from !== p.to ? ` a ${dm(p.to + 'T12:00')}` : ''}`;
      ctx.refresh();
    }
  },
};
const footTxt = p => `<b>${p.first}</b> na 1ª tentativa · <b>${p.right}</b> acertos · <b>${p.wrong}</b> erros · <b>${p.redo}</b> refeitas`;
function perfNote(p) {
  const out = ['A taxa principal conta só a primeira tentativa de cada questão; o que tu refaz entra em “Revisões”. Questões em branco no simulado não contam como erro.'];
  if (p.first && p.first < 10) out.push(`Amostra pequena (${nn(p.first, 'questão', 'questões')}): os números ainda mudam bastante.`);
  if (p.legado) out.push(`${nn(p.legado, 'resposta veio', 'respostas vieram')} da versão anterior do Zênite, sem data exata: ${p.legado === 1 ? 'ficou' : 'ficaram'} no dia ${dm(Store.data.attempts.find(a => a.legado).day + 'T12:00')}.`);
  return out.join(' ');
}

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
          <p class="eyebrow" data-a>${[...new Set(BANK.provas.map(e => e.vestibular))].join(' e ') || 'UFRGS e PUCRS'}${SEP}Vestibular ${YEARS[0]}${YEARS[1] !== YEARS[0] ? ` – ${YEARS[1]}` : ''}${SEP}${BANK.questoes.length} questões</p>
          <h1 class="p-title serif" data-split>Banco de <em>questões</em></h1>
        </div>
        <label class="search" data-a>${SEARCH}<span class="sr">Buscar no enunciado</span><input type="search" placeholder="Buscar no enunciado" data-search></label>
      </section>

      <div class="qb">
        <button class="qb-filters-toggle" data-ftoggle aria-expanded="false">Filtros <span>${CHEV.replace('<svg', '<svg style="width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6"')}</span></button>
        <aside class="card qb-filters" aria-label="Filtros" data-a>
          <div class="fl-head"><h2 class="serif">Filtros</h2><button data-clear>Limpar</button></div>
          <p class="fl-lock" data-flock hidden></p>
          <div class="fl-group"><p>Vestibular</p>
            <div class="fl-two"><button class="check-chip on" data-vest="UFRGS" aria-pressed="true">${CHECK}UFRGS</button><button class="check-chip on" data-vest="PUCRS" aria-pressed="true">${CHECK}PUCRS</button></div>
          </div>
          <div class="fl-group"><p>Disciplina</p>
            <div class="select"><select aria-label="Disciplina" data-disc><option value="all">Todas as disciplinas</option>${bankMats().map(m => `<option>${m}</option>`).join('')}</select>${CHEV}</div>
          </div>
          <div class="fl-group"><p>Conteúdo</p>
            <div class="select"><select aria-label="Conteúdo" data-cont></select>${CHEV}</div>
          </div>
          <div class="fl-group"><p>Ano do vestibular</p>
            <div class="range" data-range><span class="trk"></span><span class="fill"></span>
              <input type="range" min="${YEARS[0]}" max="${YEARS[1]}" value="${YEARS[0]}" aria-label="Ano inicial" data-min>
              <input type="range" min="${YEARS[0]}" max="${YEARS[1]}" value="${YEARS[1]}" aria-label="Ano final" data-max>
            </div>
            <div class="range-labels"><span data-minl>${YEARS[0]}</span><span data-maxl>${YEARS[1]}</span></div>
            <p class="fl-hint">O ano é o do ingresso: o Vestibular 2027 foi aplicado no fim de 2026.</p>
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
        </aside>
        <section class="card qs" aria-live="polite" data-a>
          <div class="qs-sess" data-sessbar></div>
          <p class="qs-avail" data-avail></p>
          <div class="qs-nav">
            <div class="qs-nav-t"><b data-pos></b><span data-count-ans></span></div>
            <div class="qs-nav-bar"><i data-progbar></i></div>
            <button class="link qs-all" data-pager-toggle aria-expanded="false">Ver todas as questões</button>
          </div>
          <div class="pager" aria-label="Questões da sessão" hidden></div>
          <div class="q-wrap"></div>
        </section>
      </div>
    </main>
    ${appFoot()}
  </div>`,
  mount(root, ctx) {
    let s = Store.active();
    const F0 = () => ({ vest: ['UFRGS', 'PUCRS'], mat: 'all', cont: 'all', y0: YEARS[0], y1: YEARS[1], dif: [], chk: [], q: '' });
    const F = F0();
    const loadF = () => { Object.assign(F, F0(), s.kind === 'livre' ? (s.filt || {}) : {}, { q: '' }); F.y0 = Math.max(YEARS[0], Math.min(F.y0, YEARS[1])); F.y1 = Math.max(F.y0, Math.min(F.y1, YEARS[1])); };
    loadF();
    let list = [], cur = 0, sel = null, busy = false, lastRes = null;
    const $ = q => root.querySelector(q);
    const wrapEl = $('.q-wrap'), pager = $('.pager'), countEl = $('[data-count-ans]'), posEl = $('[data-pos]'), barEl = $('[data-progbar]');
    const sessEl = $('[data-sessbar]'), availEl = $('[data-avail]'), filters = $('.qb-filters'), ptog = $('[data-pager-toggle]');
    const free = () => s.kind === 'livre';
    const keep = () => { if (free()) Store.patchSession(s.id, { filt: Object.assign({}, F, { q: '' }) }); };
    const pickOf = q => (s.picks[q.id] && Store.attById(s.picks[q.id])) || null;

    /* filters of the free bank, and why a question is left out */
    const words = () => norm(F.q).split(/\s+/).filter(Boolean);
    const match = (q, skipLang) => (skipLang || qLang(q))
      && F.vest.includes(q.vest)
      && (F.mat === 'all' || q.materia === F.mat)
      && (F.cont === 'all' || q.conteudo === F.cont)
      && q.ano >= F.y0 && q.ano <= F.y1
      && (!F.dif.length || F.dif.includes(q.dif))
      && (!F.chk.includes('novas') || Store.state.answers[q.id] === undefined)
      && (!F.chk.includes('erradas') || (Store.state.answers[q.id] !== undefined && !Store.isRight(q, Store.state.answers[q.id])))
      && (!F.chk.includes('salvas') || Store.state.saved[q.id])
      && (!words().length || (t => words().every(w => t.includes(w)))(qText(q)));
    const build = () => free() ? BANK.questoes.filter(q => match(q)) : s.qids.map(id => Store.byId(id)).filter(Boolean);
    const availText = () => {
      if (!free()) return '';
      const all = BANK.questoes.filter(q => match(q, true)), byLang = all.length - list.length;
      const other = [...new Set(all.filter(q => !qLang(q)).map(q => LANG_NAME[q.lingua]))];
      return `<b>${list.length}</b> de ${BANK.questoes.length} questões disponíveis com os filtros atuais.`
        + (byLang ? ` ${nn(byLang, 'questão fica', 'questões ficam')} de fora por ser de ${other.join(' ou ').toLowerCase()}: cada prova usa uma língua estrangeira só, e a tua é ${LANG_NAME[Store.state.lang].toLowerCase()}${Store.state.lang !== 'de' && BANK.questoes.some(q => q.lingua === 'de') ? ' (a UFRGS 2027 só tem o caderno de alemão no banco, então ela entra com alemão)' : ''}.` : '');
    };

    /* the session bar: what this session is, and the other open ones */
    const paintSess = () => {
      const open = Store.openSessions();
      const opts = [Store.livre()].concat(open).map(x => `<option value="${x.id}"${x.id === s.id ? ' selected' : ''}>${esc(x.kind === 'livre' ? 'Banco livre' : `${KIND_NAME[x.kind]}: ${x.title}`)}${x.kind !== 'livre' ? ` (${sessProgress(x).n}/${x.qids.length})` : ''}</option>`).join('');
      sessEl.innerHTML = `<div class="qs-sess-t"><span class="pill tone t-${{ livre: 'blue', rec: 'purple', revisao: 'orange', prova: 'green', salvas: 'teal', erradas: 'red' }[s.kind]}">${KIND_NAME[s.kind]}</span><b>${esc(free() ? 'Banco livre' : s.title)}</b>${s.sub && !free() ? `<small>${esc(s.sub)}</small>` : ''}</div>
        <div class="qs-sess-a">
          ${open.length || !free() ? `<label class="select sess-sel"><span class="sr">Trocar de sessão</span><select data-switch>${opts}</select>${CHEV}</label>` : ''}
          ${free() ? '' : `<button class="link" data-free>Banco livre</button><button class="link" data-end>Encerrar sessão</button>`}
          <button class="link qs-pause" data-pause>${Store.clock.paused ? 'Retomar tempo' : 'Pausar tempo'}</button>
        </div>
        ${s.note && !free() ? `<p class="qs-note">${esc(s.note)}</p>` : ''}
        ${s.kind === 'prova' ? `<p class="qs-note">Prova completa, na ordem do caderno, ${(l => l ? `com ${LANG_NAME[l].toLowerCase()} de língua estrangeira` : 'sem língua estrangeira')(Store.langFor(s.eid))}. O progresso desta prova conta só o que tu responde aqui. Termina as ${s.qids.length} e ganha +${Store.XP.prova} XP.</p>` : ''}`;
      filters.classList.toggle('dim', !free());
      const lock = $('[data-flock]');
      lock.hidden = free();
      lock.textContent = 'Os filtros valem só no banco livre. Esta sessão tem as questões dela.';
    };

    const paintPager = () => {
      const done = list.filter(q => s.picks[q.id]).length;
      pager.querySelectorAll('button').forEach((b, i) => {
        const q = list[i], a = pickOf(q);
        b.className = (a ? (a.ok ? 'ok' : 'bad') : Store.latest(q.id) ? 'seen' : '') + (i === cur ? ' cur' : '');
        b.setAttribute('aria-current', i === cur ? 'step' : 'false');
      });
      posEl.textContent = list.length ? `Questão ${cur + 1} de ${list.length}` : 'Nenhuma questão';
      countEl.textContent = list.length ? `${done} ${done === 1 ? 'respondida' : 'respondidas'} nesta sessão` : '';
      barEl.style.transform = `scaleX(${list.length ? done / list.length : 0})`;
    };

    const feedbackHTML = (q, a, res) => {
      const ok = a.ok, L = LETTERS[q.resposta], e = examOf(q.prova), off = e && e.gabarito === 'oficial';
      const src = q.anulada ? `Questão anulada pela ${q.vest}: vale como acerto pra todo mundo.` : `Letra ${L}, pelo gabarito ${off ? 'oficial' : 'do Zênite'}.`;
      const last = cur >= list.length - 1, rest = list.filter(x => !s.picks[x.id]).length;
      const next = `<button class="btn btn-blue" data-next>${!last ? 'Próxima questão' : rest ? 'Ir pra que falta' : s.kind === 'prova' ? 'Ver as provas' : s.kind === 'revisao' || s.kind === 'erradas' ? 'Voltar pra revisão' : 'Ver desempenho'} ${ARR}</button>`;
      const xp = res && res.events.find(ev => ev.reason && ev.reason.startsWith('Acerto'));
      const xpTag = xp ? `<span class="xp">+${xp.amount} XP</span>` : '';
      const done = list.filter(x => s.picks[x.id]).map(pickOf), r = done.filter(x => x.ok).length;
      const redo = !a.first ? `<p class="redo">Tentativa ${Store.history(q.id).indexOf(a) + 1} nesta questão: conta como revisão, não muda a taxa principal${ok && !xp ? '; o XP dela já tinha sido ganho' : ''}.</p>` : '';
      return ok
        ? `<div class="feedback right"><div class="tx"><h3>${q.anulada ? 'Questão anulada' : res && res.run >= 2 ? runWord(res.run) : 'Acertou!'}</h3><p>${src}</p>${redo}</div><div class="who"><img src="${IMG.comemora}" alt="" width="1100" height="1100"></div>${xpTag}</div>
           <div class="q-act">${next}<span class="side">${r} de ${done.length} certas nesta sessão</span></div>`
        : `<div class="feedback wrong"><div class="tx"><h3>Onde foi a confusão?</h3><p>A resposta é a letra ${L}, pelo gabarito ${off ? 'oficial' : 'do Zênite'}. Vale rever ${q.conteudo.toLowerCase()}. Ela já está na tua revisão.</p>${redo}</div><div class="who"><img src="${IMG.pensando}" alt="" width="1100" height="1100"></div></div>
           <div class="q-act">${next}<button class="side link" data-save-q>${Store.state.saved[q.id] ? 'Salva' : 'Salvar questão'}</button></div>`;
    };

    const emptyHTML = () => free()
      ? `<div class="q-empty"><h2 class="serif">Nenhuma questão com esses filtros.</h2><p>Tira algum filtro ou limpa a busca pra ver mais questões.</p><button class="btn btn-blue" data-clear2>Limpar filtros ${ARR}</button></div>`
      : `<div class="q-empty"><h2 class="serif">Esta sessão ficou sem questões.</h2><p>Volta pro banco livre pra continuar.</p><button class="btn btn-blue" data-free>Banco livre ${ARR}</button></div>`;

    const render = () => {
      sel = null; busy = false;
      if (!list.length) { wrapEl.innerHTML = emptyHTML(); paintPager(); return; }
      const q = list[cur], a = pickOf(q), e = examOf(q.prova), hist = Store.history(q.id);
      const prevA = !a && hist.length ? hist[hist.length - 1] : null;
      const texts = q.texto.map(id => BANK.textos[id]).filter(Boolean);
      wrapEl.innerHTML = `
        <div class="q-meta"><p class="eyebrow">${q.materia}${SEP}${q.conteudo}${q.sub ? `<span class="q-sub"> › ${q.sub}</span>` : ''}</p><span>${q.dif}<i>/</i>${e ? `${examName(e)} · ${e.edicao}` : q.vest}</span></div>
        <h2 class="q-title serif">Questão ${q.n}${q.lingua ? `<small>${LANG_NAME[q.lingua]}</small>` : ''}</h2>
        ${prevA ? `<p class="q-prev">Tu já respondeu essa questão ${prevA.legado ? 'antes' : `em ${dm(prevA.at)}`} e ${prevA.ok ? 'acertou' : 'errou'}. Responder de novo vale como revisão: a primeira tentativa continua guardada.</p>` : ''}
        ${texts.length ? `<div class="q-texts">${texts.map(t => textHTML(t, texts.length === 1)).join('')}</div>` : ''}
        <div class="q-stem">${q.enunciado.map(blockHTML).join('')}</div>
        <div class="opts" role="radiogroup" aria-label="Alternativas">
          ${q.alternativas.map((t, i) => {
            let cls = '', msg = '';
            if (a) {
              if (q.anulada) { if (i === a.pick) { cls = ' right'; msg = 'Anulada'; } }
              else if (i === q.resposta) { cls = ' right'; msg = a.pick === q.resposta ? 'Acertou!' : 'Correta'; }
              else if (i === a.pick) { cls = ' wrong'; msg = 'Tua resposta'; }
            }
            return `<button class="opt${cls}${t.startsWith('<img') ? ' opt-img' : ''}" data-i="${i}" role="radio" aria-checked="${!!a && i === a.pick}"${a ? ' disabled' : ''}><span class="l">${LETTERS[i]}</span><span class="t">${t}</span><span class="msg">${msg}</span></button>`;
          }).join('')}
        </div>
        <div class="q-after">${a ? feedbackHTML(q, a, lastRes && lastRes.att === a ? lastRes : null) : `
          <div class="q-hint"><span>Confirma a alternativa pra ver a resposta. ${e && e.gabarito === 'oficial' ? 'Gabarito oficial.' : 'Gabarito do Zênite, ainda sem o oficial.'}</span><span>${cur + 1} de ${list.length}</span></div>
          <div class="q-act"><button class="btn btn-blue" data-confirm disabled>Confirmar resposta ${ARR}</button></div>`}</div>`;
      if (!a && s.sel && s.sel.qid === q.id) select(s.sel.i, true);
      paintPager();
      ctx.refresh && ctx.refresh();
    };

    /* rebuild the list (after a filter change, or a session switch) */
    const reload = (animate = true) => {
      list = build();
      let i = list.findIndex(q => q.id === s.curId);
      if (i < 0 && !free()) i = list.findIndex(q => !s.picks[q.id]);
      cur = Math.max(0, i);
      paintSess();
      availEl.innerHTML = availText();
      availEl.hidden = !free();
      pager.innerHTML = list.map((q, k) => `<button data-q="${k}" aria-label="Questão ${q.n}${q.lingua ? ' de ' + LANG_NAME[q.lingua] : ''}, ${examName(examOf(q.prova))}">${s.kind === 'prova' ? q.n : k + 1}</button>`).join('');
      if (list[cur] && s.curId !== list[cur].id) Store.patchSession(s.id, { curId: list[cur].id }, false);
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
        cur = n; Store.patchSession(s.id, { curId: list[n].id }); lastRes = null; render();
        gsap.fromTo(wrapEl, { autoAlpha: 0, x: 24 * dir, filter: 'blur(4px)' }, { autoAlpha: 1, x: 0, filter: 'blur(0px)', duration: .7, ease: 'expo.out', clearProps: 'filter' });
        gsap.from(wrapEl.querySelectorAll('.opt'), { y: 10, autoAlpha: 0, duration: .6, stagger: .04, ease: 'expo.out', delay: .1 });
        const top = root.querySelector('.qs').getBoundingClientRect().top;
        if (top < 0) ctx.scrollTo(root.querySelector('.qs'), -110);
      } });
    };

    /* picking an option only marks it; nothing is recorded until it is confirmed */
    function select(i, quiet) {
      const q = list[cur];
      if (!q || pickOf(q) || i >= q.alternativas.length) return;
      sel = i;
      wrapEl.querySelectorAll('.opt').forEach(o => {
        const on = +o.dataset.i === i;
        o.classList.toggle('sel', on);
        o.setAttribute('aria-checked', String(on));
        o.querySelector('.msg').textContent = on ? 'Selecionada' : '';
      });
      if (!quiet) Store.patchSession(s.id, { sel: { qid: q.id, i } });
      const btn = wrapEl.querySelector('[data-confirm]');
      if (btn && btn.disabled) { btn.disabled = false; if (!quiet) gsap.fromTo(btn, { scale: .94 }, { scale: 1, duration: .7, ease: 'elastic.out(1,.5)' }); }
    }

    const confirm = () => {
      const q = list[cur];
      if (busy || sel === null || !q || pickOf(q)) return;
      busy = true;
      const btn = wrapEl.querySelector('[data-confirm]');
      if (btn) btn.disabled = true;
      const res = Store.answer(q, sel, { sid: s.id });
      if (res.dup) return;
      lastRes = res;
      s = Store.data.sessions[s.id];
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
        after.innerHTML = feedbackHTML(q, res.att, res);
        gsap.fromTo(after, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .8, ease: 'expo.out' });
        const fb = after.querySelector('.feedback');
        gsap.from(fb, { clipPath: 'inset(0 0 100% 0 round 14px)', duration: .9, ease: 'expo.out' });
        gsap.from(fb.querySelector('.who img'), { yPercent: 40, autoAlpha: 0, duration: 1.1, ease: 'expo.out', delay: .15 });
        gsap.from(fb.querySelectorAll('h3, p, .xp'), { y: 12, autoAlpha: 0, duration: .7, stagger: .07, ease: 'expo.out', delay: .1 });
        if (res.events.length) ctx.reward(res.events, res.ok ? right : picked);
      } });
      paintPager();
      paintSess();
    };

    const toggleText = h => {
      const box = h.closest('[data-text]'), open = !box.classList.contains('open');
      box.classList.toggle('open', open); h.setAttribute('aria-expanded', String(open));
      if (open) gsap.fromTo(box.querySelector('.q-text-b'), { autoAlpha: 0, y: -6 }, { autoAlpha: 1, y: 0, duration: .5, ease: 'expo.out' });
      ctx.refresh && ctx.refresh();
    };
    const switchTo = r => { s = r.s; loadF(); paintFilters(); lastRes = null; reload(); };
    const nextStep = () => {
      if (cur < list.length - 1) return go(cur + 1);
      const k = list.findIndex(x => !s.picks[x.id]);
      if (k >= 0) return go(k);
      ctx.go(s.kind === 'prova' ? '#/provas' : s.kind === 'revisao' || s.kind === 'erradas' ? '#/revisao' : '#/desempenho');
    };

    ctx.on(pager, 'click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.q); });
    ctx.on(ptog, 'click', () => {
      const open = pager.hidden;
      pager.hidden = !open; ptog.setAttribute('aria-expanded', String(open));
      ptog.textContent = open ? 'Esconder a lista' : 'Ver todas as questões';
      if (open) gsap.from(pager.children, { autoAlpha: 0, y: 6, duration: .4, stagger: .004, ease: 'expo.out' });
      ctx.refresh();
    });
    ctx.on(wrapEl, 'click', e => {
      const o = e.target.closest('.opt');
      if (o && !o.disabled) return select(+o.dataset.i);
      const h = e.target.closest('[data-text-toggle]');
      if (h) return toggleText(h);
      if (e.target.closest('[data-confirm]')) return confirm();
      if (e.target.closest('[data-clear2]')) return clear();
      if (e.target.closest('[data-free]')) return switchTo(Sess.free(false));
      if (e.target.closest('[data-next]')) return nextStep();
      const sv = e.target.closest('[data-save-q]');
      if (sv) { const on = Store.toggleSaved(list[cur].id); sv.textContent = on ? 'Salva' : 'Salvar questão'; ctx.toast(on ? 'Questão salva' : 'Tirada das salvas'); }
    });
    ctx.on(sessEl, 'change', e => { const sw = e.target.closest('[data-switch]'); if (!sw) return; const x = Store.data.sessions[sw.value]; if (x) switchTo(Store.openSession(resumeSpec(x))); });
    ctx.on(sessEl, 'click', e => {
      if (e.target.closest('[data-free]')) return switchTo(Sess.free(false));
      if (e.target.closest('[data-end]')) { Store.closeSession(s.id); ctx.toast('Sessão encerrada. O que tu respondeu fica no histórico.'); return switchTo(Sess.free(false)); }
      const p = e.target.closest('[data-pause]');
      if (p) { if (Store.clock.paused) Store.clock.resume(); else Store.clock.pause(); p.textContent = Store.clock.paused ? 'Retomar tempo' : 'Pausar tempo'; ctx.toast(Store.clock.paused ? 'Tempo pausado' : 'Tempo voltou a contar'); }
    });
    ctx.on(document, 'keydown', e => {
      if (e.target.closest('input, select, textarea') || e.metaKey || e.ctrlKey) return;
      const k = e.key.toUpperCase();
      const i = LETTERS.indexOf(k);
      if (i >= 0 && k.length === 1) { select(i); return; }
      if (k >= '1' && k <= '5') { select(+k - 1); return; }
      const q = list[cur];
      if (e.key === 'Enter' && sel !== null) { e.preventDefault(); confirm(); }
      if (e.key === 'ArrowRight' && q && pickOf(q)) go(cur + 1);
      if (e.key === 'ArrowLeft') go(cur - 1);
    });

    /* time on each question: only while the clock really counts */
    Store.clock.start('questoes');
    ctx.cleanup.push(() => Store.clock.stop('questoes'));
    ctx.cleanup.push(Store.on(ev => { if (ev.type === 'tick' && list[cur]) Store.tickQ(s.id, list[cur].id); }));

    /* filters (free bank only) */
    const changed = () => {
      if (!free()) { s = Sess.free(false).s; paintSess(); ctx.toast('Filtros aplicados no banco livre'); }
      keep(); reload();
    };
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
    function paintFilters() {
      vestBtns.forEach(c => { const on = F.vest.includes(c.dataset.vest); c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on)); });
      disc.value = F.mat; fillCont();
      rmin.value = F.y0; rmax.value = F.y1; paintRange();
      difSeg.querySelectorAll('.chip').forEach(x => { const on = F.dif.includes(x.dataset.d); x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
      langSeg.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x.dataset.l === Store.state.lang));
      root.querySelectorAll('[data-chk]').forEach(i => (i.checked = F.chk.includes(i.dataset.chk)));
      const se = $('[data-search]'); if (se && !F.q) se.value = '';
    }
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
      const b = e.target.closest('.chip'); if (!b || b.dataset.l === Store.state.lang) return;
      Store.setLang(b.dataset.l); paintFilters(); changed();
      ctx.toast(`Língua estrangeira: ${LANG_NAME[Store.state.lang].toLowerCase()}`);
    });
    root.querySelectorAll('[data-chk]').forEach(i => ctx.on(i, 'change', () => {
      F.chk = i.checked ? [...F.chk, i.dataset.chk] : F.chk.filter(x => x !== i.dataset.chk);
      changed();
    }));
    function clear() {
      Object.assign(F, F0());
      paintFilters(); changed();
      ctx.toast('Filtros limpos');
    }
    ctx.on($('[data-clear]'), 'click', clear);
    const ft = $('[data-ftoggle]');
    ctx.on(ft, 'click', () => { const o = !filters.classList.contains('open'); filters.classList.toggle('open', o); ft.setAttribute('aria-expanded', String(o)); if (o) gsap.fromTo(filters, { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: .5, ease: 'expo.out' }); });
    let tSearch = 0;
    ctx.on($('[data-search]'), 'input', e => { clearTimeout(tSearch); tSearch = setTimeout(() => { F.q = e.target.value.trim(); if (!free()) { s = Sess.free(false).s; paintSess(); } reload(); }, 220); });

    paintFilters();
    reload(false);
  },
};

/* ═════════════════════════ Provas ═════════════════════════ */
const applied = e => e.data ? new Date(e.data + 'T12:00').toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' }).replace('.', '').replace(' de ', '/') : '';
const examRow = e => {
  const pr = Store.examProgress(e.id);
  return { id: e.id, y: e.ano, v: e.vestibular, ed: `${e.edicao}<i>/</i>${e.curso}`, ap: applied(e), p: pr.p, pr };
};
Pages.provas = {
  title: 'Provas anteriores — Zênite',
  html: () => {
    const rows = BANK.provas.map(examRow);
    const now = rows.find(r => r.pr.s && !r.pr.done) || rows.find(r => r.p === 0) || rows[0];
    const e = now && examOf(now.id);
    const st = r => r.pr.done ? 'done' : r.p > 0 ? 'going' : 'new';
    return `
  <div class="page">
    ${appHeader('provas')}
    <main class="wrap">
      <section class="p-head">
        <div>
          <p class="eyebrow" data-a>Acervo${SEP}Vestibulares ${YEARS[0]}${YEARS[1] !== YEARS[0] ? ` e ${YEARS[1]}` : ''}${SEP}${BANK.provas.length} provas</p>
          <h1 class="p-title serif" data-split>Provas <em>anteriores</em></h1>
        </div>
        <div class="p-right" data-a>
          <div class="chips" data-f role="group" aria-label="Vestibular"><button class="chip on" data-v="all">Todas</button><button class="chip" data-v="UFRGS">UFRGS</button><button class="chip" data-v="PUCRS">PUCRS</button></div>
        </div>
      </section>

      <section class="exam-banner tear-host" data-tearable data-frame aria-label="${now && st(now) === 'going' ? 'Prova em andamento' : 'Próxima prova'}">
        <canvas class="tear" aria-hidden="true"></canvas>
        <div class="exam-copy">
          ${e ? `<p class="eyebrow" data-a>${{ going: 'Em andamento', done: 'Concluída', new: 'Pra começar' }[st(now)]}</p>
          <h2 class="serif" data-split>${examName(e)}</h2>
          <p data-a>${e.edicao}<i>/</i>aplicada em ${now.ap}<i>/</i>${now.p > 0 ? `${now.pr.answered} de ${now.pr.total} questões` : `${now.pr.total} questões`}</p>
          <button class="btn btn-white" data-a data-open="${e.id}">${{ going: 'Continuar prova', done: 'Refazer', new: 'Começar' }[st(now)]} ${ARR}</button>` : ''}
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
        <p class="note" data-a>O ano é o do vestibular (ingresso); a data de aplicação aparece embaixo. O progresso de cada prova conta só as questões respondidas dentro dela. As da PUCRS usam o gabarito oficial e as anuladas contam como acerto; as da UFRGS usam o gabarito do Zênite até sair o oficial.</p>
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
      const s = e.pr.done ? ['done', 'Concluída', 'Refazer'] : e.p > 0 ? ['going', 'Em andamento', 'Continuar'] : ['', 'Não iniciada', 'Começar'];
      return `<div class="ed-row" role="row"><span class="ed-y" role="cell">${e.y}<small>aplicada em ${e.ap}</small></span><span class="ed-v" role="cell">${e.v}</span><span class="ed-e" role="cell">${e.ed}</span>
        <span class="ed-p" role="cell">${bar(e.p, e.pr.done ? 'done' : '')}<span>${e.pr.answered}/${e.pr.total}</span></span>
        <span class="ed-s ${s[0]}" role="cell">${s[1]}${!e.pr.done ? `<small>${Store.state.examsDone[e.id] ? 'XP da prova já ganho' : `+${Store.XP.prova} XP ao concluir`}</small>` : `<small>${e.pr.right} de ${e.pr.total} certas</small>`}</span>
        <button class="link-ne" role="cell" data-open="${e.id}"><span>${s[2]}</span>${NE}</button></div>`;
    };
    const list = () => { let l = BANK.provas.map(examRow).filter(r => st.f === 'all' || r.v === st.f); if (st.asc) l = l.slice().reverse(); return l; };
    const render = animate => {
      const l = list();
      rowsEl.innerHTML = l.length ? l.map(rowHTML).join('') : `<div class="ed-empty"><b>Ainda não tem prova da ${st.f} no banco.</b></div>`;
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
      const pr = Store.examProgress(b.dataset.open);
      startSession(ctx, Store.openExam(b.dataset.open, pr.done));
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
  const prev = m && m.hist && m.hist.length ? ` · ${m.hist.length} ${m.hist.length === 1 ? 'entrega anterior' : 'entregas anteriores'}` : '';
  if (!m || (!m.done && !Object.keys(m.marks).length && !m.time)) return { k: '', t: prev ? 'Novo caderno' : 'Não iniciado', s: `${total} questões${prev}`, go: 'Fazer simulado' };
  if (m.done) return { k: 'done', t: `${m.right} de ${m.total}`, s: `Entregue · ${m.total - m.answered} em branco · ${clock(m.time)}`, go: 'Ver resultado' };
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
          <p class="cad-list-sub" data-a>O tempo corre só enquanto tu está no caderno, com a aba aberta; dá pra pausar. A correção só aparece quando tu entrega.</p>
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
        <p class="note" data-a>Ao entregar, cada marcação vira uma tentativa no teu histórico (em branco não conta como erro): +${Store.XP.acerto} XP por questão acertada pela primeira vez, +${Store.XP.simulado} XP na primeira entrega com metade ou mais respondida e +${Store.XP.prova} XP quando a prova inteira fica respondida.</p>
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
        Store.setLang(l.dataset.l);
        root.querySelectorAll('[data-lang-of]').forEach(g => g.querySelectorAll('.chip').forEach(c => { const on = Store.langFor(g.dataset.langOf) === c.dataset.l; c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on)); }));
        gsap.fromTo(l, { scale: .92 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.5)' });
        ctx.toast(`Língua estrangeira: ${LANG_NAME[l.dataset.l].toLowerCase()}`);
        return;
      }
      const b = e.target.closest('[data-sim]');
      if (b) { Store.setSim(b.dataset.sim); ctx.go('#/caderno'); }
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
            <div class="cad-time"><span>Tempo de prova</span><b data-clock>0:00:00</b><button class="link cad-pause" data-pause>Pausar</button></div>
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
    Store.setSim(e.id);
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
        <p class="cad-score-s">${m.answered ? `${pct(m.right / m.answered)}% das respondidas` : 'Nenhuma respondida'} · ${m.total - m.answered} em branco (não contam como erro) · ${clock(m.time)}</p>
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
      Store.clock.stop('caderno');
      paint();
      gsap.from(resEl, { autoAlpha: 0, y: 14, duration: .8, ease: 'expo.out' });
      gsap.from(sheets.querySelectorAll('.cad-opt.ok, .cad-opt.bad'), { scale: .97, duration: .6, stagger: .004, ease: 'expo.out' });
      ctx.toast(`Prova entregue: ${res.right} de ${res.total}`);
      if (res.events.length) ctx.reward(res.events, resEl);
    });
    ctx.on(side, 'click', ev => {
      if (!ev.target.closest('[data-redo]')) return;
      m = Store.resetSim(e.id);
      Store.clock.start('caderno');
      clockEl.textContent = clock(0);
      paint();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      ctx.toast('Caderno limpo. Boa prova!');
    });

    /* phones: the answer sheet opens from a button at the bottom */
    const closeSide = () => { side.classList.remove('open'); fab.setAttribute('aria-expanded', 'false'); };
    ctx.on(fab, 'click', () => { const o = !side.classList.contains('open'); side.classList.toggle('open', o); fab.setAttribute('aria-expanded', String(o)); if (o) gsap.fromTo(side, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, ease: 'expo.out' }); });

    /* the clock counts only real study: tab visible, not paused, not idle (Store.clock) */
    if (!m.done) Store.clock.start('caderno');
    ctx.cleanup.push(() => { Store.clock.stop('caderno'); Store.save(); });
    ctx.cleanup.push(Store.on(ev => {
      if (ev.type === 'tick' && !m.done) { m.time++; clockEl.textContent = clock(m.time); $('[data-fab-c]').textContent = clock(m.time); }
      if (ev.type === 'clock') paintPause();
    }));
    const pauseBtn = $('[data-pause]');
    const paintPause = () => { pauseBtn.textContent = Store.clock.paused ? 'Retomar' : 'Pausar'; side.classList.toggle('paused', Store.clock.paused); };
    ctx.on(pauseBtn, 'click', () => { if (Store.clock.paused) Store.clock.resume(); else Store.clock.pause(); paintPause(); });
    paintPause();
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
Pages.revisao = {
  title: 'Revisão — Zênite',
  st: { by: 'cont', sort: 'erros' },
  html: () => {
    const items = Store.reviewItems(), st = Pages.revisao.st;
    const done = Store.state.missions.erros, nSaved = Object.keys(Store.state.saved).filter(id => Store.byId(id)).length;
    const head = `
      <section class="p-head">
        <div>
          <p class="eyebrow" data-a>Revisão${SEP}${dateLong}</p>
          <h1 class="p-title serif" data-split>O que revisar <em>hoje?</em></h1>
        </div>
        <a href="#/desempenho" class="btn btn-dark" style="width:219px;margin-bottom:8px" data-a>Ver desempenho ${ARR}</a>
      </section>`;
    if (!items.length) return `
  <div class="page">
    ${appHeader('revisao')}
    <main class="wrap">
      ${head}
      <section class="rev-banner" data-frame>
        <div class="navy-panel">
          <p class="eyebrow">Revisão${SEP}nada pendente</p>
          <h2 class="serif">Tudo em dia!</h2>
          <p>Quando tu errar uma questão, ela vai aparecer aqui para revisar.</p>
          <div class="acts"><button class="btn btn-navy" data-free>Resolver questões ${ARR}</button>${nSaved ? `<button class="btn btn-ghost-navy" data-saved>Questões salvas (${nSaved})</button>` : ''}</div>
        </div>
        <div class="tear-host rev-img" data-tearable>
          <canvas class="tear" aria-hidden="true"></canvas>
          <div class="kid" data-kid><img src="${IMG.comemora}" alt="Estudante comemorando" width="1100" height="1100"></div>
        </div>
      </section>
    </main>
    ${appFoot()}
  </div>`;
    const top = reviewGroups('cont').sort((a, b) => b.erros - a.erros || b.last - a.last)[0];
    const plan = Math.min(5, top.n);
    return `
  <div class="page">
    ${appHeader('revisao')}
    <main class="wrap">
      ${head}
      <section class="rev-banner" data-frame>
        <div class="navy-panel">
          <p class="eyebrow">${esc(top.mat)}${SEP}${nn(top.n, 'questão pendente', 'questões pendentes')}</p>
          <h2 class="serif">${esc(top.cont)}</h2>
          <p>${nn(top.erros, 'erro', 'erros')} em ${nn(top.tries, 'tentativa', 'tentativas')}. Última em ${dm(top.last)}. Refaz ${plan === 1 ? 'a questão' : `as ${plan} questões`} que tu errou.</p>
          <div class="acts"><button class="btn btn-navy" data-rev-mat="${esc(top.mat)}" data-rev-cont="${esc(top.cont)}">Revisar agora ${ARR}</button><span class="xp">+${Store.XP.revisao} XP por acerto</span></div>
        </div>
        <div class="tear-host rev-img" data-tearable>
          <canvas class="tear" aria-hidden="true"></canvas>
          <div class="kid" data-kid><img src="${IMG.lendo}" alt="Estudante lendo um livro" width="1100" height="1100"></div>
        </div>
      </section>

      <section class="card next-card">
        <div class="next-head">
          <h2 class="h2 serif" data-a>Esperando revisão <small class="muted">${nn(items.length, 'questão', 'questões')}</small></h2>
          <div class="goal" data-a><div class="row"><span>Meta do dia</span><span>${done} de 5 erros revisados</span></div>${bar(Math.min(1, done / 5))}</div>
        </div>
        <div class="rev-tools" data-a>
          <div class="chips" role="group" aria-label="Agrupar por" data-by>${[['cont', 'Por conteúdo'], ['mat', 'Por disciplina']].map(([k, l]) => `<button class="chip${st.by === k ? ' on' : ''}" data-v="${k}">${l}</button>`).join('')}</div>
          <label class="select rev-sort"><span class="sr">Ordenar</span><select data-sort>${[['erros', 'Mais erros'], ['recente', 'Mais recentes'], ['tentativas', 'Mais tentativas'], ['nome', 'Disciplina']].map(([k, l]) => `<option value="${k}"${st.sort === k ? ' selected' : ''}>${l}</option>`).join('')}</select>${CHEV}</label>
        </div>
        <ol class="next-list" data-list>${revRows(st)}</ol>
        <div class="rev-more" data-a>
          <button class="btn btn-blue" data-all>Revisar todas (${items.length > 10 ? '10 por vez' : items.length}) ${ARR}</button>
          <button class="link-ne" data-wrong><span>Questões erradas</span>${NE}</button>
          ${nSaved ? `<button class="link-ne" data-saved><span>Questões salvas (${nSaved})</span>${NE}</button>` : ''}
        </div>
        <p class="note">Uma questão sai daqui quando tu acerta ela de novo. A primeira tentativa continua no histórico e na taxa principal.</p>
      </section>
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    ctx.scene(root.querySelector('.rev-img'), { mode: 1, paper: IMG.sky(), under: IMG.stars, zoom: 1.04, anchor: [.62, .5], fallbackBg: IMG.sky() });
    const st = Pages.revisao.st, listEl = root.querySelector('[data-list]');
    const repaint = () => { listEl.innerHTML = revRows(st); gsap.from(listEl.children, { autoAlpha: 0, y: 8, duration: .45, stagger: .03, ease: 'expo.out' }); ctx.refresh(); };
    ctx.on(root.querySelector('[data-by]'), 'click', e => {
      const b = e.target.closest('.chip'); if (!b || b.classList.contains('on')) return;
      b.parentElement.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
      st.by = b.dataset.v; repaint();
    });
    ctx.on(root.querySelector('[data-sort]'), 'change', e => { st.sort = e.target.value; repaint(); });
    ctx.on(root, 'click', e => {
      const r = e.target.closest('[data-rev-mat]');
      if (r) return startSession(ctx, Sess.review(r.dataset.revMat, r.dataset.revCont || null), 'Essa revisão já está em dia');
      if (e.target.closest('[data-all]')) return startSession(ctx, Sess.review(null, null, 10));
      if (e.target.closest('[data-wrong]')) return startSession(ctx, Sess.wrong());
      if (e.target.closest('[data-saved]')) return startSession(ctx, Sess.saved(), 'Nenhuma questão salva');
      if (e.target.closest('[data-free]')) return startSession(ctx, Sess.free(true));
    });
  },
};
function revRows(st) {
  const open = new Set(Store.openSessions().filter(s => s.kind === 'revisao').map(s => s.key));
  const g = reviewGroups(st.by);
  const sorters = { erros: (a, b) => b.erros - a.erros || b.last - a.last, recente: (a, b) => b.last - a.last, tentativas: (a, b) => b.tries - a.tries, nome: (a, b) => MAT_ORDER.indexOf(a.mat) - MAT_ORDER.indexOf(b.mat) || String(a.cont).localeCompare(String(b.cont), 'pt-BR') };
  return g.sort(sorters[st.sort] || sorters.erros).map((x, i) => {
    const going = open.has(`rev:${x.mat}:${x.cont || '*'}`);
    return `<li><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(x.cont || x.mat)}${x.cont ? `<small>${esc(x.mat)}</small>` : ''}</h3><span class="d">última em ${dm(x.last)}</span><span class="pill dif tone t-${going ? 'blue' : 'orange'}">${going ? 'Em revisão' : 'Pendente'}</span><span class="e">${nn(x.n, 'questão', 'questões')} · ${nn(x.erros, 'erro', 'erros')} · ${nn(x.tries, 'tentativa', 'tentativas')}</span><button class="link-ne" data-rev-mat="${esc(x.mat)}" data-rev-cont="${esc(x.cont || '')}"><span>${going ? 'Continuar' : 'Revisar'}</span>${NE}</button></li>`;
  }).join('');
}

window.Pages = Pages;
window.ZIcons = { ARR, NE, GLYPH, CHECK, MOON, SUN, NAV, I, themeBtn };
})();
