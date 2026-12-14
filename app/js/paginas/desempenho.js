/* ═══════════════════════════════════════════════════════════
   Zênite — página Desempenho
   Gerado a partir do antigo js/pages.js; carregado como script clássico.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const Z = window.Z;
const {
  Analise, CHEV, MIN_SAMPLE, Mapa, NE, PERIODS, Pages, Perf, Sess, Store, appFoot,
  appHeader, bar, dm, esc, nn, pct, periodRange, rateSub, startSession,
  statCard
} = Z;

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

function confiancaHTML({ grupos, pontosCegos }) {
  if (!grupos.some(g => g.n)) return '<p class="muted">Sem respostas com confiança marcada nesses filtros. Antes de confirmar uma resposta, escolhe o teu grau de confiança.</p>';
  const linhas = grupos.map(g => {
    const taxa = g.n ? g.acertos / g.n : 0;
    return `<li data-grau="${g.id}"><div><b>${g.label}</b><span>${g.n ? `${pct(taxa)}% <small>(${g.acertos}/${g.n})</small>` : '<small>Sem dados</small>'}</span></div>
      ${bar(taxa)}</li>`;
  }).join('');
  const erros = pontosCegos.length ? `
    <details class="pontos-cegos">
      <summary>${nn(pontosCegos.length, 'possível ponto cego', 'possíveis pontos cegos')} · Erros com “Tenho certeza”</summary>
      <ul>${pontosCegos.map(a => {
        const q = Store.byId(a.qid);
        return `<li><b>${esc(a.mat)} · ${esc(a.cont)}</b> <span>${esc(a.vest)} ${a.ano}${q ? ` · Questão ${q.n}` : ''} · ${dm(a.at)}</span></li>`;
      }).join('')}</ul>
    </details>` : '';
  return `<ul class="conf-taxas">${linhas}</ul>${erros}`;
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
      <p class="estudo"><a class="link" href="#/aprovacao">Rumo à aprovação · notas, metas e incidência ↗</a></p>
      <nav class="estudo-saltos" aria-label="Ir para análise">
        <button data-salto=".conf-painel">Confiança</button>
        <button data-salto="[data-analise]">Tempo e evolução</button>
        <button data-salto="[data-mapa]">Mapa de domínio</button>
      </nav>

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

      <section class="card stack conf-painel" aria-labelledby="conf-titulo">
        <div class="card-h" data-a>
          <h2 class="h2 serif" id="conf-titulo">Acerto por grau de confiança</h2>
          <label><input type="checkbox" data-incluir-revisoes${Store.ext('confianca').incluirRevisoes ? ' checked' : ''}> Incluir revisões</label>
        </div>
        <div data-k="confianca" aria-live="polite">${confiancaHTML(p.confianca)}</div>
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
      ${Analise.html()}
      ${Mapa.html()}
    </main>
    ${appFoot()}
  </div>`;
  },
  mount(root, ctx) {
    const st = Pages.desempenho.st;
    const $ = k => root.querySelector(`[data-k="${k}"]`);
    ctx.on(root.querySelector('.estudo-saltos'),'click',e => {
      const b = e.target.closest('[data-salto]');
      if (!b) return;
      const secao = root.querySelector(b.dataset.salto);
      const titulo = secao.querySelector('h2');
      titulo.tabIndex = -1;
      titulo.focus({ preventScroll: true });
      ctx.scrollTo(secao,-105);
    });
    const chartBox = $('chart');
    let p = Perf.perf({ vest: st.v, range: periodRange(st.per, st.c) });

    const atualizarAnalise = Analise.mount(root, ctx);
    atualizarAnalise(p);
    const atualizarMapa = Mapa.mount(root, ctx);
    atualizarMapa(p);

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

    ctx.on($('confianca'), 'toggle', () => ctx.refresh(), true);
    ctx.on(root.querySelector('[data-incluir-revisoes]'), 'change', e => {
      Store.ext('confianca').incluirRevisoes = e.target.checked;
      Store.save();
      p = Perf.perf({ vest: st.v, range: periodRange(st.per, st.c) });
      $('confianca').innerHTML = confiancaHTML(p.confianca);
      ctx.refresh();
    });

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
      atualizarAnalise(p);
      atualizarMapa(p);
      swap('cards', perfCards(p));
      swap('areas', p.subjects.map(areaRow).join(''));
      swap('confianca', confiancaHTML(p.confianca));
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

Object.assign(Z, {
  CH, dayLab, lineChart, subjTable, topicsList, pairsHTML, fmtMs,
  areaRow, perfCards, footTxt, perfNote
});
})();
