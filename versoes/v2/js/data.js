/* ═══════════════════════════════════════════════════════════
   Zênite — data: questions, performance, exams
   Every number on the performance screen comes from SUBJECTS,
   so totals, rates and rankings always agree with each other.
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

/* ── Performance: subject → topic → [done, wrong] ──
   Totals: 515 questions, 78 wrong, 437 right (85%).
   pucW = share of the wrong answers that came from PUCRS exams. */
const SUBJECTS = [
  { id: 'mat', name: 'Matemática', tone: 'blue', topics: [
    ['Funções', 28, 2], ['Geometria plana', 24, 3], ['Probabilidade', 20, 2], ['Trigonometria', 20, 1],
  ] },
  { id: 'bio', name: 'Biologia', tone: 'green', topics: [
    ['Citologia e organelas', 88, 25], ['Ecologia', 45, 2], ['Fisiologia humana', 42, 1], ['Genética', 40, 2],
  ] },
  { id: 'fis', name: 'Física', tone: 'purple', topics: [
    ['Eletrodinâmica', 22, 6], ['Cinemática', 20, 2], ['Óptica', 18, 1],
  ] },
  { id: 'lin', name: 'Linguagens', tone: 'teal', topics: [
    ['Interpretação de texto', 24, 3], ['Gramática', 16, 3], ['Literatura', 10, 2],
  ] },
  { id: 'qui', name: 'Química', tone: 'orange', pucW: .62, topics: [
    ['Química Inorgânica', 26, 10], ['Química Geral', 15, 1], ['Química Orgânica', 14, 1], ['Físico-Química', 8, 0],
  ] },
  { id: 'hum', name: 'Humanas', tone: 'red', topics: [
    ['Brasil República', 12, 6], ['Brasil Colônia', 8, 2], ['Geografia do Brasil', 15, 3],
  ], history: ['Brasil República', 'Brasil Colônia'] },
];
const UFRGS_SHARE = .609;

/* split one topic between the two exams, keeping the sums exact */
function split([name, done, wrong], pucW) {
  const du = Math.round(done * UFRGS_SHARE), dp = done - du;
  let wp = Math.round(wrong * (pucW || .44));
  wp = Math.min(wp, dp);
  let wu = wrong - wp;
  if (wu > du) { wp += wu - du; wu = du; }
  return { name, all: [done, wrong], ufrgs: [du, wu], pucrs: [dp, wp] };
}

function perf(v) {               /* v: 'all' | 'ufrgs' | 'pucrs' */
  const subjects = SUBJECTS.map(s => {
    const topics = s.topics.map(t => {
      const sp = split(t, s.pucW);
      const [done, wrong] = sp[v];
      return { name: t[0], subject: s.name, tone: s.tone, done, wrong, right: done - wrong, rate: done ? (done - wrong) / done : 0 };
    });
    const done = topics.reduce((a, t) => a + t.done, 0), wrong = topics.reduce((a, t) => a + t.wrong, 0);
    return { id: s.id, name: s.name, tone: s.tone, topics, done, wrong, right: done - wrong, rate: done ? (done - wrong) / done : 0, history: s.history };
  });
  const done = subjects.reduce((a, s) => a + s.done, 0), wrong = subjects.reduce((a, s) => a + s.wrong, 0);
  const allTopics = subjects.flatMap(s => s.topics);
  const worstTopics = allTopics.filter(t => t.wrong > 0).sort((a, b) => b.wrong - a.wrong || a.rate - b.rate);
  const byRate = subjects.slice().sort((a, b) => b.rate - a.rate);
  /* history is the weak spot inside Humanas */
  const hum = subjects.find(s => s.id === 'hum');
  const hist = hum.topics.filter(t => hum.history.includes(t.name));
  const hd = hist.reduce((a, t) => a + t.done, 0), hw = hist.reduce((a, t) => a + t.wrong, 0);
  const u = SUBJECTS.reduce((a, s) => a + s.topics.reduce((b, t) => b + split(t, s.pucW).ufrgs[0], 0), 0);
  return {
    v, subjects, done, wrong, right: done - wrong, rate: done ? (done - wrong) / done : 0,
    ufrgsDone: u, pucrsDone: 515 - u,
    best: byRate[0], worst: { name: 'História', rate: hd ? (hd - hw) / hd : 0 },
    worstTopics,
  };
}

/* rate per subject in each exam, for the side-by-side bars */
function pairs() {
  const a = perf('ufrgs'), b = perf('pucrs');
  return a.subjects.map((s, i) => ({ name: s.name, tone: s.tone, u: s.rate, p: b.subjects[i].rate }));
}

/* daily accuracy, 1st to 13th of the month */
const SERIES = {
  all: [78, 79, 80, 79, 82, 82, 83, 83, 84, 85, 84, 85, 85],
  ufrgs: [80, 81, 82, 81, 84, 85, 85, 86, 86, 87, 87, 87, 88],
  pucrs: [74, 75, 76, 76, 77, 78, 79, 79, 80, 80, 80, 81, 81],
};

/* ── Questions: one 25-question session of Biologia · Citologia ── */
const Q = [
  { tag: 'UFRGS 2023', dif: 'Fácil', stem: 'O núcleo das células eucarióticas é delimitado por uma estrutura chamada', opts: ['parede celular.', 'carioteca.', 'membrana plasmática simples.', 'glicocálix.', 'citoesqueleto.'], ans: 1, res: 'A carioteca, ou envelope nuclear, é uma membrana dupla com poros que controlam o que entra e sai do núcleo.', hit: 81 },
  { tag: 'PUCRS 2022', dif: 'Fácil', stem: 'Os ribossomos, responsáveis pela síntese de proteínas, são formados por', opts: ['DNA e lipídios.', 'apenas proteínas.', 'celulose e glicoproteínas.', 'RNA ribossômico e proteínas.', 'glicogênio e RNA mensageiro.'], ans: 3, res: 'Ribossomos são complexos de RNA ribossômico e proteínas. Não têm membrana e aparecem livres no citoplasma ou presos ao retículo rugoso.', hit: 77 },
  { tag: 'UFRGS 2021', dif: 'Média', stem: 'A síntese de lipídios e a desintoxicação de substâncias nas células do fígado acontecem principalmente no', opts: ['retículo endoplasmático liso.', 'retículo endoplasmático rugoso.', 'complexo golgiense.', 'lisossomo.', 'nucléolo.'], ans: 0, res: 'O retículo liso não tem ribossomos. Ele produz lipídios e desintoxica a célula, por isso é tão desenvolvido no fígado.', hit: 63 },
  { tag: 'PUCRS 2023', dif: 'Média', stem: 'Células procarióticas se diferenciam das eucarióticas porque', opts: ['não têm material genético.', 'não têm ribossomos.', 'não têm núcleo organizado.', 'não têm membrana plasmática.', 'são sempre multicelulares.'], ans: 2, res: 'Procariontes têm DNA, ribossomos e membrana, mas o material genético fica solto no citoplasma, sem carioteca.', hit: 72 },
  { tag: 'UFRGS 2024', dif: 'Média', stem: 'Qual organela modifica e empacota proteínas para secreção e também participa da formação do acrossomo dos espermatozoides?', opts: ['Retículo endoplasmático rugoso.', 'Mitocôndria.', 'Complexo golgiense.', 'Lisossomo.', 'Retículo endoplasmático liso.'], ans: 2, res: 'Os ribossomos do retículo rugoso sintetizam as proteínas. O Golgi modifica e empacota essas proteínas e dá origem ao acrossomo.', hit: 68 },
  { tag: 'UFRGS 2022', dif: 'Média', stem: 'Sobre o transporte através da membrana plasmática, é correto afirmar que', opts: ['a difusão facilitada gasta ATP.', 'a osmose é o movimento do soluto para o meio mais concentrado.', 'o transporte passivo ocorre contra o gradiente de concentração.', 'a endocitose dispensa gasto de energia.', 'a bomba de sódio e potássio é um exemplo de transporte ativo.'], ans: 4, res: 'A bomba de sódio e potássio usa ATP pra levar íons contra o gradiente, por isso é transporte ativo. Difusão facilitada e osmose são passivas.', hit: 59 },
  { tag: 'PUCRS 2021', dif: 'Fácil', stem: 'A organela em que acontecem o ciclo de Krebs e a cadeia respiratória é o(a)', opts: ['lisossomo.', 'mitocôndria.', 'ribossomo.', 'complexo golgiense.', 'centríolo.'], ans: 1, res: 'O ciclo de Krebs acontece na matriz da mitocôndria e a cadeia respiratória nas cristas, onde sai a maior parte do ATP.', hit: 84 },
  { tag: 'UFRGS 2020', dif: 'Fácil', stem: 'Os lisossomos são organelas que', opts: ['armazenam amido.', 'realizam fotossíntese.', 'sintetizam lipídios.', 'produzem ribossomos.', 'contêm enzimas digestivas.'], ans: 4, res: 'Lisossomos guardam enzimas que fazem a digestão dentro da célula e reciclam organelas velhas.', hit: 79 },
  { tag: 'PUCRS 2020', dif: 'Fácil', stem: 'A parede celular das células vegetais é formada principalmente por', opts: ['celulose.', 'quitina.', 'peptidoglicano.', 'colesterol.', 'queratina.'], ans: 0, res: 'A parede das plantas é de celulose. Quitina aparece nos fungos e peptidoglicano nas bactérias.', hit: 88 },
  { tag: 'UFRGS 2019', dif: 'Média', stem: 'Cloroplastos e mitocôndrias têm em comum', opts: ['a ausência de membrana.', 'a presença de clorofila.', 'DNA próprio e ribossomos.', 'a origem no complexo golgiense.', 'a função de digestão intracelular.'], ans: 2, res: 'As duas organelas têm DNA e ribossomos próprios, uma das pistas da teoria endossimbiótica.', hit: 66 },
  { tag: 'PUCRS 2024', dif: 'Média', stem: 'O modelo do mosaico fluido descreve a membrana plasmática como', opts: ['uma camada única de proteínas.', 'uma parede rígida de celulose.', 'uma dupla camada de carboidratos.', 'uma bicamada de fosfolipídios com proteínas que se deslocam.', 'uma camada de colesterol sem proteínas.'], ans: 3, res: 'A membrana é uma bicamada de fosfolipídios com proteínas que se movem nela, como peças de um mosaico.', hit: 74 },
  { tag: 'UFRGS 2022', dif: 'Fácil', stem: 'Uma hemácia colocada em água destilada tende a', opts: ['murchar.', 'inchar e se romper.', 'manter o volume.', 'perder água por osmose.', 'se dividir.'], ans: 1, res: 'A água destilada é hipotônica. A água entra por osmose, a hemácia incha e se rompe, o que se chama hemólise.', hit: 80 },
  { tag: 'PUCRS 2021', dif: 'Média', stem: 'Os peroxissomos são organelas ligadas à', opts: ['síntese de proteínas.', 'produção de ATP por fotossíntese.', 'decomposição do peróxido de hidrogênio.', 'formação do fuso.', 'armazenagem de amido.'], ans: 2, res: 'Peroxissomos têm catalase, que quebra o peróxido de hidrogênio em água e oxigênio.', hit: 61 },
  { tag: 'UFRGS 2020', dif: 'Média', stem: 'Nas células animais, os centríolos participam', opts: ['da formação de cílios, flagelos e do fuso.', 'da síntese de lipídios.', 'da digestão intracelular.', 'da fotossíntese.', 'da síntese de RNA.'], ans: 0, res: 'Os centríolos organizam os microtúbulos que formam cílios, flagelos e o fuso da divisão celular.', hit: 70 },
  { tag: 'UFRGS 2023', dif: 'Difícil', stem: 'Uma célula pancreática secreta enzimas digestivas. Depois de sintetizadas no retículo endoplasmático rugoso, essas proteínas seguem por qual trajeto até o meio extracelular?', opts: ['Lisossomo, núcleo e membrana plasmática.', 'Mitocôndria, complexo golgiense e núcleo.', 'Complexo golgiense, vesículas secretoras e membrana plasmática.', 'Retículo liso, peroxissomo e membrana plasmática.', 'Núcleo, ribossomos e complexo golgiense.'], ans: 2, res: 'O Golgi modifica e separa as enzimas. As vesículas se fundem à membrana plasmática e liberam as enzimas por exocitose.', hit: 52 },
  { tag: 'PUCRS 2019', dif: 'Média', stem: 'O nucléolo é a região do núcleo onde', opts: ['acontece a respiração celular.', 'ficam os lisossomos.', 'a membrana se duplica.', 'se armazena glicogênio.', 'se forma o RNA ribossômico.'], ans: 4, res: 'No nucléolo se produz o RNA ribossômico, que depois se junta a proteínas pra montar os ribossomos.', hit: 64 },
  { tag: 'UFRGS 2018', dif: 'Difícil', stem: 'Na fagocitose, a célula', opts: ['elimina substâncias por exocitose.', 'engloba partículas sólidas com pseudópodes.', 'absorve líquidos por pequenas invaginações.', 'transporta íons sem gastar energia.', 'se divide em duas.'], ans: 1, res: 'Fagocitose é englobar partículas sólidas com pseudópodes. Absorver líquidos em pequenas bolsas é pinocitose.', hit: 57 },
  { tag: 'PUCRS 2022', dif: 'Fácil', stem: 'A função principal do citoesqueleto é', opts: ['armazenar energia.', 'produzir proteínas.', 'dar forma à célula e permitir seus movimentos.', 'digerir organelas.', 'sintetizar lipídios.'], ans: 2, res: 'O citoesqueleto é uma rede de microtúbulos e filamentos que sustenta a célula e permite que ela se mova.', hit: 83 },
  { tag: 'UFRGS 2017', dif: 'Média', stem: 'Células musculares, que gastam muita energia, têm grande quantidade de', opts: ['mitocôndrias.', 'lisossomos.', 'cloroplastos.', 'vacúolos.', 'centríolos.'], ans: 0, res: 'Quem gasta mais energia precisa de mais ATP, então tem mais mitocôndrias.', hit: 86 },
  { tag: 'PUCRS 2018', dif: 'Média', stem: 'O vacúolo central das células vegetais adultas ajuda a', opts: ['sintetizar proteínas.', 'fazer fotossíntese.', 'produzir ATP.', 'manter a turgidez da célula.', 'formar a parede celular.'], ans: 3, res: 'O vacúolo central acumula água e mantém a célula túrgida, o que sustenta as partes moles da planta.', hit: 69 },
  { tag: 'UFRGS 2016', dif: 'Difícil', stem: 'A autofagia é o processo em que', opts: ['a célula engloba bactérias.', 'a mitocôndria produz ATP.', 'a célula se divide.', 'o núcleo controla a síntese de RNA.', 'lisossomos digerem estruturas da própria célula.'], ans: 4, res: 'Na autofagia, os lisossomos digerem organelas desgastadas da própria célula e reaproveitam o material.', hit: 55 },
  { tag: 'PUCRS 2017', dif: 'Fácil', stem: 'Os glicídios presos a proteínas e lipídios na face externa da membrana formam o', opts: ['glicocálix.', 'citoesqueleto.', 'nucleoplasma.', 'retículo.', 'fuso.'], ans: 0, res: 'O glicocálix é a camada de carboidratos na face externa da membrana. Ajuda no reconhecimento entre células.', hit: 78 },
  { tag: 'UFRGS 2015', dif: 'Média', stem: 'A difusão simples acontece quando', opts: ['há gasto de ATP.', 'o soluto vai do meio menos para o mais concentrado.', 'a célula engloba líquidos.', 'substâncias passam a favor do gradiente, sem proteínas transportadoras.', 'proteínas carregadoras são usadas.'], ans: 3, res: 'Na difusão simples, moléculas pequenas atravessam a bicamada a favor do gradiente, sem gastar energia e sem proteínas.', hit: 67 },
  { tag: 'PUCRS 2016', dif: 'Difícil', stem: 'Uma toxina que bloqueia a cadeia respiratória afeta primeiro', opts: ['a síntese de lipídios.', 'a produção de ATP.', 'a digestão intracelular.', 'a formação do fuso.', 'a síntese de RNA ribossômico.'], ans: 1, res: 'A cadeia respiratória é a etapa que mais produz ATP. Bloqueada, a célula fica sem energia rapidamente.', hit: 49 },
  { tag: 'PUCRS 2024', dif: 'Difícil', stem: 'Na mitose, a separação das cromátides-irmãs, que migram para polos opostos da célula, acontece na', opts: ['prófase.', 'metáfase.', 'anáfase.', 'telófase.', 'intérfase.'], ans: 2, res: 'Na anáfase, as fibras do fuso encurtam e puxam as cromátides-irmãs pra polos opostos.', hit: 46 },
];

/* what the student had already answered before opening the session */
const START_ANSWERS = { 1: 1, 2: 3, 3: 1, 4: 2 };

/* ── Exams ── */
const EXAMS = [];
const progress = { '2025 UFRGS': .48, '2025 PUCRS': 1, '2024 UFRGS': .48, '2024 PUCRS': 1, '2023 PUCRS': .58, '2023 UFRGS': 1, '2022 UFRGS': .2, '2021 PUCRS': 1 };
for (let y = 2026; y >= 2011; y--) {
  ['UFRGS', 'PUCRS'].forEach(v => EXAMS.push({ y, v, ed: v === 'UFRGS' ? 'Vestibular' : 'Verão', p: progress[`${y} ${v}`] || 0 }));
}

/* ── Review queue ── */
const REVIEW = [
  { t: 'Citologia e organelas', d: 'Biologia', e: 25, dif: 'Média' },
  { t: 'Química Inorgânica', d: 'Química', e: 10, dif: 'Difícil' },
  { t: 'Brasil República', d: 'História', e: 6, dif: 'Fácil' },
  { t: 'Eletrodinâmica', d: 'Física', e: 6, dif: 'Média' },
];

window.ZData = { SUBJECTS, perf, pairs, SERIES, Q, START_ANSWERS, EXAMS, REVIEW };
})();
