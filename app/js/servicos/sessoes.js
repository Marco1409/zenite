/* ═══════════════════════════════════════════════════════════
   Zênite — serviço de sessões de estudo (Sess, recomendação, progresso, grupos de revisão)
   Gerado a partir do antigo js/pages.js; carregado como script clássico.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const Z = window.Z;
const {
  BANK, Store, bankMats, pct
} = Z;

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


function reviewGroups(by = 'cont') {
  const g = {};
  Store.reviewItems().forEach(i => {
    const k = by === 'mat' ? i.mat : i.mat + '|' + i.cont;
    const x = g[k] || (g[k] = { key: k, mat: i.mat, cont: by === 'mat' ? null : i.cont, n: 0, erros: 0, tries: 0, last: 0 });
    x.n++; x.erros += i.erros; x.tries += i.tries; x.last = Math.max(x.last, i.last);
  });
  return Object.values(g);
}

Object.assign(Z, {
  qLang, usable, dm, dayNum, Sess, startSession, recommend, runRecommend,
  KIND_NAME, sessProgress, resumeSpec, nn, rateTxt, reviewGroups
});
})();
