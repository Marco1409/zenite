/* Zênite — testa as ferramentas de importação e validação (ferramentas/provas/*.js).
   Tudo roda numa cópia temporária de app/provas: o banco real não é tocado. */
const fs = require('fs'), path = require('path'), os = require('os'), { spawnSync } = require('child_process');
const RAIZ = path.resolve(__dirname, '..');
const res = [];
const ok = (n, c, i = '') => { res.push(!!c); console.log(c ? 'PASSOU' : 'FALHOU', '|', n, i ? '| ' + (typeof i === 'string' ? i : JSON.stringify(i)) : ''); };

/* cópia isolada: <tmp>/app/provas e <tmp>/ferramentas/provas */
const T = fs.mkdtempSync(path.join(os.tmpdir(), 'zenite-importacao-'));
fs.cpSync(path.join(RAIZ, 'app', 'provas'), path.join(T, 'app', 'provas'), { recursive: true });
fs.mkdirSync(path.join(T, 'ferramentas', 'provas'), { recursive: true });
for (const f of fs.readdirSync(path.join(RAIZ, 'ferramentas', 'provas'))) {
  const p = path.join(RAIZ, 'ferramentas', 'provas', f);
  if (f.endsWith('.js') || f === 'gabaritos') fs.cpSync(p, path.join(T, 'ferramentas', 'provas', f), { recursive: true });
}
const L = require(path.join(T, 'ferramentas', 'provas', 'banco-lib.js'));
const run = (tool, ...a) => spawnSync(process.execPath, [path.join(T, 'ferramentas', 'provas', tool), ...a], { cwd: T, encoding: 'utf8' });
const banco = () => fs.readFileSync(path.join(T, 'app', 'provas', 'banco.js'), 'utf8');
const base = L.lerJSON(path.join(T, 'app', 'provas', 'pucrs-2027-verao.json'));
const clone = () => JSON.parse(JSON.stringify(base));

/* 1. o banco real valida e o empacotador reproduz o banco.js */
ok('banco real passa na validação', run('validar.js').status === 0);
ok('empacotar.js reproduz o banco.js atual', run('empacotar.js', '--conferir').status === 0);

/* 2. o validador pega cada tipo de erro */
const casos = [
  ['alternativa a menos', d => d.questoes[20].alternativas.pop(), /alternativas \(a PUCRS usa 4\)/],
  ['resposta fora das alternativas', d => { d.questoes[20].resposta = 7; }, /resposta inválida/],
  ['imagem que não existe', d => d.questoes[20].enunciado.push({ t: 'img', src: 'provas/x/nao.webp' }), /imagem não encontrada/],
  ['id fora do padrão', d => { d.questoes[20].id = 'errado-1'; }, /id deveria ser/],
  ['matéria desconhecida', d => { d.questoes[20].materia = 'Astrologia'; }, /matéria desconhecida/],
  ['dificuldade inválida', d => { d.questoes[20].dif = 'Média-alta'; }, /dificuldade inválida/],
  ['lacuna na numeração', d => { d.questoes.splice(30, 1); }, /sem as questões/],
  ['texto de apoio inexistente', d => d.questoes[0].texto.push('nao-existe'), /texto de apoio não existe/],
  ['id repetido', d => { d.questoes[21].id = d.questoes[20].id; }, /id repetido/],
  ['enunciado vazio', d => { d.questoes[20].enunciado = []; }, /enunciado vazio/],
  ['língua com matéria errada', d => { d.questoes[0].materia = 'Inglês'; }, /com matéria/],
  ['gabarito oficial diferente do guardado', d => { const q = d.questoes.find(q => !q.anulada && q.resposta !== null); q.resposta = (q.resposta + 1) % 4; }, /gabarito oficial: questão/],
];
for (const [nome, muda, re] of casos) {
  const d = clone(); muda(d);
  const r = L.validarProva(d, path.join(T, 'app', 'provas', 'pucrs-2027-verao.json'));
  ok(`validador pega: ${nome}`, r.erros.some(e => re.test(e)), r.erros.slice(0, 2));
}

/* 3. gabarito: leitura de formatos variados */
const g = L.lerGabarito('# comentário\n01 A\n2-b\nes3: C\nen4 ANULADA\n5) *\n');
ok('gabarito aceita "01 A", "2-b", "es3: C", "en4 ANULADA", "5) *"', !g.erros.length && g.gab['1'] === 0 && g.gab['2'] === 1 && g.gab.es3 === 2 && g.gab.en4 === 'anulada' && g.gab['5'] === 'anulada', g);
ok('gabarito acusa linha estranha', L.lerGabarito('12 Z\n').erros.length === 1);

/* 4. importar uma prova nova (cópia da PUCRS 2027 com outro id) */
const nova = clone(), NID = 'pucrs-2099-verao';
nova.prova = Object.assign({}, nova.prova, { id: NID, ano: 2099, titulo: 'PUCRS Verão 2099 · Teste', gabarito: 'zenite' });
delete nova.prova.pdf;
nova.questoes.forEach(q => { q.id = q.id.replace('pucrs-2027-verao', NID); q.enunciado = q.enunciado.filter(b => b.t !== 'img'); q.alternativas = q.alternativas.map(a => String(a).replace(/<img[^>]*>/g, 'figura')); });
Object.values(nova.textos).forEach(t => { if (t.img) { delete t.img; t.lines = t.lines || ['texto']; } });
const fNova = path.join(T, 'nova.json'); fs.writeFileSync(fNova, JSON.stringify(nova));
const antes = banco();
let r = run('importar.js', fNova);
ok('importar.js aceita uma prova válida', r.status === 0, r.stdout.trim().split('\n').pop());
ok('… e o banco.js ganha as 80 questões', (banco().match(/"id":"pucrs-2099-verao-/g) || []).length === 80);
ok('… e o banco inteiro continua válido', run('validar.js').status === 0);

/* 5. importar com erro não muda nada */
const ruim = clone(); ruim.prova.id = 'pucrs-2098-verao'; ruim.questoes.forEach(q => { q.id = q.id.replace('pucrs-2027-verao', 'pucrs-2098-verao'); }); ruim.questoes[5].alternativas.pop();
fs.writeFileSync(path.join(T, 'ruim.json'), JSON.stringify(ruim));
const meio = banco();
r = run('importar.js', path.join(T, 'ruim.json'));
ok('importar.js recusa prova com erro', r.status === 1 && /erro/.test(r.stdout));
ok('… sem mexer no banco.js nem criar o JSON', banco() === meio && !fs.existsSync(path.join(T, 'app', 'provas', 'pucrs-2098-verao.json')));
ok('… e sem deixar arquivos .bak', !fs.readdirSync(path.join(T, 'app', 'provas')).some(f => f.includes('.bak')));

/* 6. substituir sem a flag, ou perdendo questões, é recusado */
r = run('importar.js', fNova);
ok('importar.js não substitui sem --substituir', r.status === 1 && /já existe/.test(r.stdout));
const menos = JSON.parse(JSON.stringify(nova)); menos.questoes = menos.questoes.filter(q => q.n !== 70 || q.lingua);
fs.writeFileSync(path.join(T, 'menos.json'), JSON.stringify(menos));
r = run('importar.js', path.join(T, 'menos.json'), '--substituir');
ok('importar.js recusa substituição que apaga questão (histórico dos alunos)', r.status === 1 && /sumiriam/.test(r.stdout), r.stdout.split('\n')[0]);

/* 7. gabarito oficial: conferir e aplicar */
const key = nova.questoes.map(q => `${L.chaveDe(q, NID)} ${'ABCD'[q.resposta] || 'ANULADA'}`);
key[25] = key[25].replace(/ [A-D]$/, m => ' ' + 'ABCD'[('ABCD'.indexOf(m.trim()) + 1) % 4]);
key[26] = key[26].replace(/ \S+$/, ' ANULADA');
fs.writeFileSync(path.join(T, 'gab.txt'), key.join('\n'));
r = run('gabarito.js', NID, path.join(T, 'gab.txt'));
ok('gabarito.js mostra as 2 diferenças sem gravar', r.status === 1 && (r.stdout.match(/diferente/g) || []).length === 2 && L.lerJSON(path.join(T, 'app', 'provas', NID + '.json')).prova.gabarito === 'zenite', r.stdout.split('\n').slice(1, 3));
r = run('gabarito.js', NID, path.join(T, 'gab.txt'), '--aplicar');
const dep = L.lerJSON(path.join(T, 'app', 'provas', NID + '.json'));
ok('gabarito.js --aplicar grava respostas, anulada e "oficial"', r.status === 0 && dep.prova.gabarito === 'oficial' && dep.questoes[26].anulada === true && dep.questoes[26].resposta === null);
ok('… guarda gabaritos/<id>.txt e o banco continua válido', fs.existsSync(path.join(T, 'ferramentas', 'provas', 'gabaritos', NID + '.txt')) && run('validar.js').status === 0 && run('empacotar.js', '--conferir').status === 0);

/* 8. gabarito parcial: sem --parcial é recusado; com ele soma ao já guardado; completo vira "oficial" */
const d2 = L.lerJSON(path.join(T, 'app', 'provas', 'ufrgs-2027-d2.json'));
const ofAntes = d2.questoes.filter(q => q.gabarito === 'oficial').length;
const faltam = d2.questoes.filter(q => q.gabarito !== 'oficial').map(q => `${q.n} ${'ABCDE'[q.resposta]}`).join('\n');
fs.writeFileSync(path.join(T, 'lit.txt'), faltam);
r = run('gabarito.js', 'ufrgs-2027-d2', path.join(T, 'lit.txt'), '--aplicar');
ok('gabarito incompleto sem --parcial é recusado', r.status === 1 && /--parcial/.test(r.stdout));
r = run('gabarito.js', 'ufrgs-2027-d2', path.join(T, 'lit.txt'), '--parcial', '--aplicar');
const d2b = L.lerJSON(path.join(T, 'app', 'provas', 'ufrgs-2027-d2.json'));
ok('gabarito parcial soma ao guardado e, completo, a prova vira "oficial" sem marcas por questão', r.status === 0 && ofAntes === 38 && d2b.prova.gabarito === 'oficial' && d2b.questoes.every(q => q.gabarito === undefined), { ofAntes, gab: d2b.prova.gabarito });
ok('… o gabarito guardado deixa de ser parcial e o banco continua válido', !/parcial/.test(fs.readFileSync(path.join(T, 'ferramentas', 'provas', 'gabaritos', 'ufrgs-2027-d2.txt'), 'utf8')) && run('validar.js').status === 0);

/* 9. questões pendentes declaradas na prova */
const pd = L.lerJSON(path.join(T, 'app', 'provas', 'ufrgs-2027-d2.json'));
const semPend = JSON.parse(JSON.stringify(pd)); delete semPend.prova.pendente;
ok('sem "pendente", o buraco 16–30 é erro', L.validarProva(semPend, path.join(T, 'app', 'provas', 'ufrgs-2027-d2.json')).erros.some(e => /sem as questões 16/.test(e)));
const dupla = JSON.parse(JSON.stringify(pd)); dupla.prova.pendente.questoes.push(31);
ok('questão que existe não pode estar em "pendente"', L.validarProva(dupla, path.join(T, 'app', 'provas', 'ufrgs-2027-d2.json')).erros.some(e => /31 está no banco e também/.test(e)));

fs.rmSync(T, { recursive: true, force: true });
const f = res.filter(x => !x).length;
console.log(`\n${res.length - f} passaram, ${f} falharam`);
process.exitCode = f ? 1 : 0;
