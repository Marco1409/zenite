/* ═══════════════════════════════════════════════════════════
   Zênite — serviço de desempenho (períodos e cálculo a partir das tentativas, via Store.analyze)
   Gerado a partir do antigo js/pages.js; carregado como script clássico.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const Z = window.Z;
const {
  Store, bankMats, norm
} = Z;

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
const CONFIANCA = [
  { id: 'chute', label: 'Chutei' },
  { id: 'duvida', label: 'Fiquei em dúvida' },
  { id: 'certeza', label: 'Tenho certeza' },
];

function porConfianca(list, incluirRevisoes) {
  const grupos = CONFIANCA.map(c => ({ ...c, n: 0, acertos: 0 }));
  const pontosCegos = [];
  for (const a of list) {
    if (!a.first && !incluirRevisoes) continue;
    const grupo = grupos.find(c => c.id === a.extra?.confianca);
    if (!grupo) continue;
    grupo.n++;
    if (a.ok) grupo.acertos++;
    else if (grupo.id === 'certeza') pontosCegos.push(a);
  }
  return { grupos, pontosCegos };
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
      from, to, subjects, days, tentativas: list,
      confianca: porConfianca(list, Store.ext('confianca').incluirRevisoes),
      series: days.map(k => an.byDay[k] && an.byDay[k].n ? Math.round(an.byDay[k].rate * 100) : null),
      seriesN: days.map(k => an.byDay[k] ? an.byDay[k].n : 0),
      best: sample[0] || null, worst: sample.length > 1 ? sample[sample.length - 1] : null,
      worstTopics: subjects.flatMap(s => s.topics).filter(t => t.wrongTries > 0).sort((a, b) => b.wrongTries - a.wrongTries || a.rate - b.rate),
      pending: Store.reviewItems().length,
    });
  },
};

Object.assign(Z, {
  TONES, slug, MIN_SAMPLE, rateSub, PERIODS, periodRange, CONFIANCA, Perf
});
})();
