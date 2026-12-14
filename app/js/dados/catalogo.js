/* ═══════════════════════════════════════════════════════════
   Zênite — the question bank, read once and organised:
   disciplina > conteúdo > subconteúdo, counts and an audit.
   Nothing here changes a statement, an option or a gabarito:
   only the content label is grouped, and the original label
   stays in q.sub.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const B = window.ZBank = window.ZBank || { provas: [], textos: {}, questoes: [] };

/* labels that mean the same thing (or a part of it) are grouped under one content */
const CANON = {
  'Matemática': {
    'Função quadrática': 'Funções quadráticas',
    'Logaritmos': 'Logaritmos e exponenciais',
    'Funções logarítmicas': 'Logaritmos e exponenciais',
    'Porcentagem e gráficos': 'Porcentagem',
    'Estatística e porcentagem': 'Estatística',
    'Progressões': 'Sequências e progressões',
    'Sequências': 'Sequências e progressões',
    'Polígonos regulares': 'Geometria plana',
  },
  'Física': {
    'Hidrostática (pressão)': 'Hidrostática',
    'Óptica geométrica': 'Óptica',
    'Circuitos elétricos': 'Eletrodinâmica',
    'Lançamento horizontal': 'Cinemática',
    'Energia mecânica': 'Trabalho e energia',
    'Trabalho e potência': 'Trabalho e energia',
    'Impulso e trabalho': 'Trabalho e energia',
    'Indução eletromagnética': 'Eletromagnetismo',
    'Magnetismo': 'Eletromagnetismo',
    'Radiação de corpo negro': 'Física moderna',
    'Radioatividade': 'Física moderna',
    'Pêndulo simples': 'Oscilações e ondas',
    'Ondas sonoras': 'Oscilações e ondas',
  },
  'Geografia': {
    'Clima': 'Climatologia',
    'Mudanças climáticas': 'Climatologia',
    'Hidrografia do Brasil': 'Hidrografia',
    'Tectônica de placas': 'Geologia',
    'Biomas': 'Biomas e vegetação',
    'Vegetação': 'Biomas e vegetação',
    'Regiões do Brasil': 'Geografia do Brasil',
    'Região Nordeste': 'Geografia do Brasil',
    'Território brasileiro': 'Geografia do Brasil',
    'Europa': 'Geografia regional',
    'África': 'Geografia regional',
    'Geografia regional (Ásia)': 'Geografia regional',
    'Mineração e meio ambiente': 'Questões ambientais',
    'Demografia': 'População e migrações',
    'Migrações': 'População e migrações',
  },
  'Português': {
    'Coesão e referenciação': 'Coesão textual',
    'Coesão referencial': 'Coesão textual',
    'Conectivos e coesão': 'Coesão textual',
    'Semântica e vocabulário': 'Semântica',
    'Crase e concordância': 'Crase',
    'Crase e ortografia': 'Crase',
    'Tipologia textual': 'Gêneros e tipos textuais',
    'Reescrita de frases': 'Reescrita e paráfrase',
    'Paráfrase': 'Reescrita e paráfrase',
  },
  'Literatura': {
    'Modernismo (poesia)': 'Modernismo',
    'Modernismo (prosa de 30)': 'Modernismo',
    'Modernismo (prosa)': 'Modernismo',
    'Realismo (crônica)': 'Realismo',
    'Poesia contemporânea': 'Literatura contemporânea',
    'Poesia marginal': 'Literatura contemporânea',
  },
  'Química': {
    'Soluções e gases': 'Soluções',
    'Soluções e solubilidade': 'Soluções',
    'Misturas e soluções': 'Soluções',
    'Termoquímica (entropia)': 'Termoquímica',
    'Nomenclatura orgânica': 'Química orgânica',
    'Isomeria': 'Química orgânica',
    'pH e equilíbrio iônico': 'Equilíbrio químico',
    'Eletroquímica': 'Eletroquímica e oxirredução',
    'Oxirredução': 'Eletroquímica e oxirredução',
  },
  'Biologia': {
    'Genética molecular': 'Genética',
    'Fisiologia humana': 'Fisiologia animal e humana',
    'Fisiologia animal': 'Fisiologia animal e humana',
    'Fisiologia vegetal': 'Botânica',
    'Imunologia': 'Imunologia e saúde',
    'Saúde e vacinação': 'Imunologia e saúde',
    'Evolução': 'Evolução e origem da vida',
    'Origem da vida': 'Evolução e origem da vida',
  },
  'História': {
    'Baixa Idade Média': 'Idade Média',
    'Feudalismo': 'Idade Média',
    'Grécia Antiga': 'Antiguidade',
    'Roma Antiga': 'Antiguidade',
    'Século XX': 'História contemporânea',
    'América colonial': 'História da América',
    'América no século XIX': 'História da América',
    'Independências na América': 'História da América',
  },
  'Inglês': {
    'Phrasal verbs': 'Gramática',
    'Preposições': 'Gramática',
    'Pronomes relativos': 'Gramática',
    'Semântica': 'Vocabulário',
  },
  'Espanhol': {
    'Conectivos': 'Gramática',
    'Verbos': 'Gramática',
  },
};

B.questoes.forEach(q => {
  const to = (CANON[q.materia] || {})[q.conteudo];
  if (to) { q.sub = q.conteudo; q.conteudo = to; }
});

/* ── counts, worked out from the bank every time it loads ── */
const count = (list, f) => list.reduce((o, x) => { const k = f(x); o[k] = (o[k] || 0) + 1; return o; }, {});
const Q = B.questoes;
const info = {
  total: Q.length,
  unique: new Set(Q.map(q => q.id)).size,
  porVestibular: count(Q, q => q.vest),
  porDisciplina: count(Q, q => q.materia),
  porConteudo: count(Q, q => `${q.materia} › ${q.conteudo}`),
  porProva: count(Q, q => q.prova),
  porLingua: count(Q.filter(q => q.lingua), q => q.lingua),
  anos: [...new Set(Q.map(q => q.ano))].sort(),
  aplicadas: [...new Set(B.provas.map(e => e.data && e.data.slice(0, 4)).filter(Boolean))].sort(),
  provas: B.provas.map(e => {
    const qs = Q.filter(q => q.prova === e.id);
    const ns = [...new Set(qs.filter(q => !q.lingua || q.lingua === (e.linguas || [])[0]).map(q => q.n))];
    const inLang = l => qs.filter(q => !q.lingua || q.lingua === l).length;
    const sizes = (e.linguas || []).length ? e.linguas.map(inLang) : [qs.length];
    return { id: e.id, questoes: qs.length, caderno: Math.max(...sizes), linguas: e.linguas || [], numeros: ns.length };
  }),
  canon: Object.entries(CANON).flatMap(([m, map]) => Object.entries(map).map(([a, b]) => ({ materia: m, de: a, para: b }))),
};

/* ── audit: problems that can be seen without the printed exam ── */
const problems = [];
const ids = count(Q, q => q.id);
Object.entries(ids).filter(([, n]) => n > 1).forEach(([id, n]) => problems.push({ tipo: 'id repetido', id, n }));
const sig = {};
Q.forEach(q => {
  const k = (q.enunciado.map(b => b.x || (b.l || []).join(' ')).join(' ') + q.alternativas.join('|')).replace(/<[^>]+>|\s+/g, '').toLowerCase();
  if (k.length > 40) (sig[k] = sig[k] || []).push(q.id);
});
Object.values(sig).filter(l => l.length > 1).forEach(l => problems.push({ tipo: 'questão duplicada', id: l.join(', ') }));
Q.forEach(q => {
  if (!q.alternativas || q.alternativas.length < 4) problems.push({ tipo: 'alternativas faltando', id: q.id, n: (q.alternativas || []).length });
  if ((q.alternativas || []).some(a => !String(a).replace(/<[^>]+>/g, '').trim() && !/<img/.test(a))) problems.push({ tipo: 'alternativa vazia', id: q.id });
  if (!q.anulada && !(Number.isInteger(q.resposta) && q.resposta >= 0 && q.resposta < (q.alternativas || []).length)) problems.push({ tipo: 'gabarito inválido', id: q.id });
  if (!q.enunciado || !q.enunciado.length) problems.push({ tipo: 'enunciado vazio', id: q.id });
  (q.texto || []).forEach(t => { if (!B.textos[t]) problems.push({ tipo: 'texto de apoio não encontrado', id: q.id, texto: t }); });
  if (!B.provas.some(e => e.id === q.prova)) problems.push({ tipo: 'prova não encontrada', id: q.id });
});
/* alternatives: the same count across one exam (PUCRS has A–D, UFRGS A–E) */
B.provas.forEach(e => { const ns = count(Q.filter(q => q.prova === e.id), q => (q.alternativas || []).length); if (Object.keys(ns).length > 1) problems.push({ tipo: 'número de alternativas varia na prova', id: e.id, n: JSON.stringify(ns) }); });
info.provas.forEach(p => { const e = B.provas.find(x => x.id === p.id); if (e.total && p.caderno < e.total) problems.push({ tipo: 'prova incompleta', id: p.id, n: p.caderno, de: e.total }); });
info.anuladas = Q.filter(q => q.anulada).map(q => q.id);
info.textosCompartilhados = Object.keys(B.textos).filter(t => Q.filter(q => (q.texto || []).includes(t)).length > 1).length;
info.problemas = problems;
/* images are checked in the browser: a broken one is listed in ZBank.info.imagensQuebradas */
info.imagensQuebradas = [];
info.checarImagens = () => {
  const srcs = new Set();
  const grab = s => String(s).replace(/src="([^"]+)"/g, (m, x) => (srcs.add(x), m));
  Q.forEach(q => { q.enunciado.forEach(b => { if (b.t === 'img' && b.src) srcs.add(b.src); if (b.x) grab(b.x); }); q.alternativas.forEach(grab); });
  Object.values(B.textos).forEach(t => t.img && srcs.add(t.img));
  return Promise.all([...srcs].map(src => new Promise(r => { const im = new Image(); im.onload = () => r(); im.onerror = () => { info.imagensQuebradas.push(src); r(); }; im.src = src; }))).then(() => info.imagensQuebradas);
};
B.info = info;
})();
