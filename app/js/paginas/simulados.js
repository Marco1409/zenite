/* ═══════════════════════════════════════════════════════════
   Zênite — página Simulados
   Provas anteriores por ano (com histórico de entregas) e simulados montados
   por vestibular, matéria, tamanho e critério. O caderno em si é paginas/caderno.js.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const Z = window.Z;
const {
  ARR, BANK, DOWN, IMG, LANG_NAME, MAT_ORDER, Pages, Store, appFoot, appHeader,
  clock, esc, pct, qLang
} = Z;

/* ═════════════════════════ Simulados ═════════════════════════ */
const dataCurta = t => new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
const limTxt = s => s ? `${Math.floor(s / 3600) ? Math.floor(s / 3600) + 'h' : ''}${s % 3600 ? String(Math.round(s % 3600 / 60)).padStart(Math.floor(s / 3600) ? 2 : 1, '0') + (Math.floor(s / 3600) ? '' : ' min') : ''}` : 'sem limite';

/* status de um simulado (prova ou montado) para a lista */
const simStatus = id => {
  const m = Store.state.sims[id], total = Store.simQs(id).length, h = Store.simHist(id);
  const best = h.length ? Math.max(...h.map(x => x.right)) : null;
  const prev = h.length ? ` · melhor ${best} de ${h[0].total}` : '';
  if (!m || (!m.done && !Object.keys(m.marks).length && !m.time)) return { k: '', t: h.length ? 'Novo caderno' : 'Não iniciado', s: `${total} questões${prev}`, go: 'Fazer simulado', n: h.length };
  if (m.done) return { k: 'done', t: `${m.right} de ${m.total}`, s: `Entregue · ${m.total - m.answered} em branco · ${clock(m.time)}${h.length > 1 ? prev : ''}`, go: 'Ver resultado', n: h.length };
  const n = Object.keys(m.marks).length;
  return { k: 'going', t: 'Em andamento', s: `${n} de ${total} marcadas · ${clock(m.time)}${prev}`, go: 'Continuar', n: h.length };
};

/* histórico de entregas de um simulado */
const histHTML = id => {
  const h = Store.simHist(id);
  if (!h.length) return '';
  const best = Math.max(...h.map(x => x.right));
  return `<ol class="sim-hist" data-hist="${esc(id)}" hidden>${h.slice().reverse().map((x, i) => `<li${x.right === best ? ' class="best"' : ''}>
    <span>${dataCurta(x.at)}</span><b>${x.right} de ${x.total}</b><span>${x.answered ? pct(x.right / x.answered) + '% das respondidas' : '—'}</span>
    <span>${clock(x.time)}${x.limite ? ` de ${limTxt(x.limite)}` : ''}${x.estouro ? ` <em>+${clock(x.estouro)}</em>` : ''}</span>
    <small>${h.length - i}ª entrega${x.right === best ? ' · melhor' : ''}</small></li>`).join('')}</ol>`;
};

const rowActions = (id, st, pdf) => `<div class="cad-row-a">
  ${st.n ? `<button class="link sim-hist-t" data-hist-t="${esc(id)}" aria-expanded="false">Histórico (${st.n})</button>` : ''}
  ${pdf ? `<a class="cad-pdf" href="${pdf}" download>${DOWN}<span>Baixar PDF</span></a>` : ''}
  <button class="btn btn-blue" data-sim="${esc(id)}">${st.go} ${ARR}</button>
</div>`;

const examRowHTML = e => {
  const st = simStatus(e.id), ls = e.linguas || [];
  return `<article class="cad-row" data-a data-vest="${e.vestibular}">
    <span class="pill vest-${e.vestibular.toLowerCase()}">${e.vestibular}</span>
    <div class="cad-row-t"><h3>${e.vestibular} ${e.ano}<span>${e.edicao}</span></h3><p>${e.curso}<i>/</i>aplicada em ${new Date(e.data + 'T12:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}${e.duracao ? `<i>/</i>${limTxt(e.duracao * 60)} de prova` : ''}</p></div>
    <div class="cad-row-l">${ls.length > 1 ? `<div class="chips" role="group" aria-label="Língua estrangeira" data-lang-of="${e.id}">${ls.map(l => `<button class="chip${Store.langFor(e.id) === l ? ' on' : ''}" data-l="${l}" aria-pressed="${Store.langFor(e.id) === l}">${LANG_NAME[l]}</button>`).join('')}</div>` : ls.length ? `<span class="cad-lang">${LANG_NAME[ls[0]]}</span>` : ''}</div>
    <div class="cad-row-s ${st.k}"><b>${st.t}</b><small>${st.s}</small></div>
    ${rowActions(e.id, st, e.pdf)}
    ${histHTML(e.id)}
  </article>`;
};

const mountedRowHTML = ([id, m]) => {
  const st = simStatus(id), info = Store.simInfo(id);
  return `<article class="cad-row" data-a>
    <span class="pill ${info.vestibular === 'Misto' ? 'vest-misto' : 'vest-' + info.vestibular.toLowerCase()}">${info.vestibular}</span>
    <div class="cad-row-t"><h3>${esc(info.titulo)}</h3><p>${m.montado.qids.length} questões<i>/</i>${info.sub ? esc(info.sub) + '<i>/</i>' : ''}montado em ${dataCurta(info.criado)}${m.limite ? `<i>/</i>${limTxt(m.limite)}` : ''}</p></div>
    <div class="cad-row-l"><button class="link sim-del" data-del="${esc(id)}">Excluir</button></div>
    <div class="cad-row-s ${st.k}"><b>${st.t}</b><small>${st.s}</small></div>
    ${rowActions(id, st)}
    ${histHTML(id)}
  </article>`;
};

/* ── montar: as questões que cabem nos critérios ── */
const MONT = { vest: 'todos', mats: [], crit: 'todas', n: 20, ritmo: 0 };
const TAMANHOS = [10, 20, 30, 45, 60];
const CRITERIOS = [['todas', 'Todas'], ['novas', 'Que eu nunca fiz'], ['erradas', 'Que eu errei']];
const RITMOS = [[0, 'Sem limite'], [180, '3 min por questão'], [150, '2 min 30 s por questão']];
function pool(f = MONT) {
  return BANK.questoes.filter(q => qLang(q) && !q.anulada && (f.vest === 'todos' || q.vest === f.vest) && (!f.mats.length || f.mats.includes(q.materia)))
    .filter(q => {
      if (f.crit === 'todas') return true;
      const l = Store.latest(q.id);
      return f.crit === 'novas' ? !l : !!l && !l.ok;
    });
}
/* sorteio equilibrado entre as matérias; o caderno sai na ordem das matérias */
function sortear(list, n, rnd = Math.random) {
  const por = {};
  list.forEach(q => (por[q.materia] = por[q.materia] || []).push(q));
  Object.values(por).forEach(l => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } });
  const mats = Object.keys(por), out = [];
  for (let k = 0; out.length < n && mats.some(m => por[m].length); k++) { const m = mats[k % mats.length]; if (por[m].length) out.push(por[m].shift()); }
  const ord = q => [MAT_ORDER.indexOf(q.materia), q.prova, q.n];
  return out.sort((a, b) => { const x = ord(a), y = ord(b); return x[0] - y[0] || (x[1] < y[1] ? -1 : x[1] > y[1] ? 1 : 0) || x[2] - y[2]; });
}
const tituloDe = f => {
  const mats = f.mats.length ? f.mats : [];
  const base = !mats.length ? 'Todas as matérias' : mats.length <= 2 ? mats.join(' e ') : `${mats.length} matérias`;
  return base;
};
const subDe = f => [f.vest === 'todos' ? 'UFRGS e PUCRS' : f.vest, f.crit === 'novas' ? 'só questões novas' : f.crit === 'erradas' ? 'só as que errei' : ''].filter(Boolean).join(' · ');

const chip = (on, attrs, label) => `<button class="chip${on ? ' on' : ''}" ${attrs} aria-pressed="${on}">${label}</button>`;
const mountHTML = () => {
  const mats = MAT_ORDER.filter(m => BANK.questoes.some(q => q.materia === m && qLang(q)));
  return `<section class="card sim-mount" id="montar">
    <div class="card-h"><h2 class="h2 serif" data-a>Montar simulado</h2><p class="cad-list-sub" data-a>Questões reais das provas, sorteadas e equilibradas entre as matérias. O caderno sai na ordem das matérias, numerado de 1 em diante.</p></div>
    <div class="cfg" data-mount>
      <div class="cfg-row"><b>Vestibular</b><div class="chips" data-f="vest">${[['todos', 'UFRGS e PUCRS'], ['UFRGS', 'UFRGS'], ['PUCRS', 'PUCRS']].map(([v, l]) => chip(MONT.vest === v, `data-v="${v}"`, l)).join('')}</div></div>
      <div class="cfg-row"><b>Matérias</b><div class="chips" data-f="mats">${chip(!MONT.mats.length, 'data-v=""', 'Todas')}${mats.map(m => chip(MONT.mats.includes(m), `data-v="${m}"`, m)).join('')}</div></div>
      <div class="cfg-row"><b>Questões</b><div class="chips" data-f="crit">${CRITERIOS.map(([v, l]) => chip(MONT.crit === v, `data-v="${v}"`, l)).join('')}</div></div>
      <div class="cfg-row"><b>Tamanho</b><div class="chips" data-f="n">${TAMANHOS.map(v => chip(MONT.n === v, `data-v="${v}"`, v)).join('')}</div></div>
      <div class="cfg-row"><b>Tempo</b><div class="chips" data-f="ritmo">${RITMOS.map(([v, l]) => chip(MONT.ritmo === v, `data-v="${v}"`, l)).join('')}</div></div>
    </div>
    <div class="sim-mount-f"><p data-avail></p><button class="btn btn-blue" data-create>Montar e começar ${ARR}</button></div>
  </section>`;
};

Pages.simulados = {
  title: 'Simulados — Zênite',
  html: () => {
    const anos = [...new Set(BANK.provas.map(e => e.ano))].sort((a, b) => b - a);
    const vests = [...new Set(BANK.provas.map(e => e.vestibular))].sort();
    const mont = Object.entries(Store.state.sims).filter(([, m]) => m.montado && !m.arquivado).sort((a, b) => b[1].montado.criado - a[1].montado.criado);
    return `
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
          <h2 class="h2 serif" data-a>Provas anteriores</h2>
          <p class="cad-list-sub" data-a>O tempo corre só enquanto tu está no caderno, com a aba aberta; dá pra pausar. A correção só aparece quando tu entrega.</p>
        </div>
        ${vests.length > 1 ? `<div class="chips sim-filter" role="group" aria-label="Vestibular" data-vfilter>${chip(true, 'data-v=""', 'Todos')}${vests.map(v => chip(false, `data-v="${v}"`, v)).join('')}</div>` : ''}
        ${anos.map(a => `<div class="sim-year" data-year="${a}"><h3 class="sim-year-h" data-a>Vestibular ${a}</h3><div class="cad-rows">${BANK.provas.filter(e => e.ano === a).map(examRowHTML).join('')}</div></div>`).join('')}
        <p class="note" data-a>Ao entregar, cada marcação vira uma tentativa no teu histórico (em branco não conta como erro): +${Store.XP.acerto} XP por questão acertada pela primeira vez, +${Store.XP.simulado} XP na primeira entrega com metade ou mais respondida e +${Store.XP.prova} XP quando a prova inteira fica respondida.</p>
      </section>

      ${mountHTML()}

      ${mont.length ? `<section class="card cad-list sim-mine">
        <div class="card-h"><h2 class="h2 serif" data-a>Teus simulados montados</h2><p class="cad-list-sub" data-a>Simulados montados com ${Store.SIM_MIN_XP} questões ou mais também rendem o XP de simulado.</p></div>
        <div class="cad-rows">${mont.map(mountedRowHTML).join('')}</div>
      </section>` : ''}
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    ctx.scene(root.querySelector('.sim-banner'), { mode: 0, paper: IMG.sky(), under: IMG.stars, zoom: 1.5, anchor: [.97, .98], fallbackBg: IMG.sky() });

    /* listas: língua, histórico, abrir, excluir */
    root.querySelectorAll('.cad-list').forEach(list => ctx.on(list, 'click', e => {
      const l = e.target.closest('[data-lang-of] .chip');
      if (l) {
        if (l.classList.contains('on')) return;
        Store.setLang(l.dataset.l);
        root.querySelectorAll('[data-lang-of]').forEach(g => g.querySelectorAll('.chip').forEach(c => { const on = Store.langFor(g.dataset.langOf) === c.dataset.l; c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on)); }));
        gsap.fromTo(l, { scale: .92 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.5)' });
        ctx.toast(`Língua estrangeira: ${LANG_NAME[l.dataset.l].toLowerCase()}`);
        avail();
        return;
      }
      const h = e.target.closest('[data-hist-t]');
      if (h) {
        const box = list.querySelector(`[data-hist="${CSS.escape(h.dataset.histT)}"]`);
        const open = box.hidden;
        box.hidden = !open;
        h.setAttribute('aria-expanded', String(open));
        if (open) gsap.from(box.children, { autoAlpha: 0, y: 8, duration: .45, stagger: .04, ease: 'expo.out' });
        ctx.refresh();
        return;
      }
      const d = e.target.closest('[data-del]');
      if (d) {
        if (!d.classList.contains('armed')) { d.classList.add('armed'); d.textContent = 'Excluir mesmo?'; setTimeout(() => { if (d.isConnected) { d.classList.remove('armed'); d.textContent = 'Excluir'; } }, 4000); return; }
        Store.removeSim(d.dataset.del);
        ctx.toast('Simulado excluído. As respostas entregues continuam no teu histórico.');
        ctx.go('#/simulados?' + Date.now());
        return;
      }
      const b = e.target.closest('[data-sim]');
      if (b) { Store.setSim(b.dataset.sim); ctx.go('#/caderno'); }
    }));

    /* provas por vestibular */
    const vf = root.querySelector('[data-vfilter]');
    if (vf) ctx.on(vf, 'click', e => {
      const c = e.target.closest('.chip');
      if (!c) return;
      vf.querySelectorAll('.chip').forEach(x => { x.classList.toggle('on', x === c); x.setAttribute('aria-pressed', String(x === c)); });
      root.querySelectorAll('.sim-year').forEach(y => {
        let any = false;
        y.querySelectorAll('[data-vest]').forEach(r => { const show = !c.dataset.v || r.dataset.vest === c.dataset.v; r.hidden = !show; any = any || show; });
        y.hidden = !any;
      });
      ctx.refresh();
    });

    /* montar */
    const form = root.querySelector('[data-mount]'), availEl = root.querySelector('[data-avail]'), create = root.querySelector('[data-create]');
    function avail() {
      const n = pool().length, k = Math.min(n, MONT.n);
      availEl.innerHTML = n ? `<b>${n}</b> ${n === 1 ? 'questão cabe' : 'questões cabem'} nesses critérios · o simulado terá <b>${k}</b>${MONT.ritmo ? ` · ${limTxt(k * MONT.ritmo)} de prova` : ''}` : 'Nenhuma questão cabe nesses critérios. Tenta outra combinação.';
      create.disabled = !n;
    }
    ctx.on(form, 'click', e => {
      const c = e.target.closest('.chip');
      if (!c) return;
      const f = c.closest('[data-f]').dataset.f, v = c.dataset.v;
      if (f === 'mats') {
        if (!v) MONT.mats = [];
        else MONT.mats = MONT.mats.includes(v) ? MONT.mats.filter(x => x !== v) : MONT.mats.concat(v);
        c.parentElement.querySelectorAll('.chip').forEach(x => { const on = x.dataset.v ? MONT.mats.includes(x.dataset.v) : !MONT.mats.length; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
      } else {
        MONT[f] = f === 'n' || f === 'ritmo' ? +v : v;
        c.parentElement.querySelectorAll('.chip').forEach(x => { x.classList.toggle('on', x === c); x.setAttribute('aria-pressed', String(x === c)); });
      }
      gsap.fromTo(c, { scale: .94 }, { scale: 1, duration: .5, ease: 'elastic.out(1,.5)' });
      avail();
    });
    ctx.on(create, 'click', () => {
      const qs = sortear(pool(), MONT.n);
      if (!qs.length) return;
      const id = Store.createSim({ titulo: tituloDe(MONT), sub: subDe(MONT), qids: qs.map(q => q.id), limite: MONT.ritmo ? qs.length * MONT.ritmo : null, criterio: { vest: MONT.vest, mats: MONT.mats.slice(), crit: MONT.crit, n: MONT.n } });
      Store.setSim(id);
      ctx.go('#/caderno');
    });
    avail();
  },
};

Object.assign(Z, {
  simStatus, limTxt, sortear, poolMontado: pool
});
})();
