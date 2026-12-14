#!/usr/bin/env node
/* Zênite — confere (e aplica) o gabarito oficial de uma prova.
   O arquivo tem uma linha por questão: "<questão> <letra>", ex. "12 C", "es3 B", "33 ANULADA".
   Gabarito incompleto (ex.: falta uma língua): use --parcial. Só as questões presentes
   recebem a marca gabarito: "oficial"; a prova continua "zenite" até o gabarito ficar completo.
   Uso:
     node ferramentas/provas/gabarito.js <id-da-prova> <gabarito.txt>            mostra as diferenças
     node ferramentas/provas/gabarito.js <id-da-prova> <gabarito.txt> --aplicar  grava no JSON, marca
         a prova como gabarito "oficial", guarda o arquivo em gabaritos/<id>.txt e refaz o banco.js
   Depois de aplicar, corrija também o spec da prova (specAAAA.py), senão um novo build desfaz a correção:
   o validar.js acusa a diferença. */
const fs = require('fs'), path = require('path');
const L = require('./banco-lib.js');
const [eid, arq] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const aplicar = process.argv.includes('--aplicar');
const pedeParcial = process.argv.includes('--parcial');
if (!eid || !arq) { console.log('uso: node gabarito.js <id-da-prova> <gabarito.txt> [--aplicar]'); process.exit(2); }
const jf = path.join(L.PROVAS, eid + '.json');
if (!fs.existsSync(jf)) { console.log(`prova não encontrada: ${jf}`); process.exit(2); }
const d = L.lerJSON(jf), texto = fs.readFileSync(arq, 'utf8');
const { gab, erros } = L.lerGabarito(texto);
const faltam = d.questoes.filter(q => !(L.chaveDe(q, eid) in gab)).map(q => L.chaveDe(q, eid));
const parcial = faltam.length > 0;
if (erros.length) { console.log('Gabarito com linhas que não entendi:\n  ' + erros.join('\n  ')); process.exit(1); }
const dif = L.compararGabarito(d, gab, pedeParcial);
console.log(`${d.prova.titulo}: ${Object.keys(gab).length} respostas no gabarito, ${d.questoes.length} questões no banco, gabarito atual "${d.prova.gabarito}"`);
if (!dif.length) console.log('Nenhuma diferença.');
dif.forEach(x => console.log(`  ${x.chave.padStart(4)}  ${x.tipo}${x.banco ? `: banco ${x.banco} → oficial ${x.oficial}` : ''}`));
const bloqueia = dif.filter(x => x.tipo !== 'diferente');
if (aplicar) {
  const soFalta = bloqueia.length && bloqueia.every(x => x.tipo === 'falta no gabarito');
  if (soFalta && !pedeParcial) { console.log(`\nNão apliquei: o gabarito não tem ${bloqueia.length} questão(ões). Se ele é incompleto de propósito, use --parcial.`); process.exit(1); }
  if (bloqueia.length && !soFalta) { console.log('\nNão apliquei: o gabarito tem questões que não existem no banco.'); process.exit(1); }
  if (parcial && !pedeParcial) { console.log(`\nO gabarito não tem ${faltam.length} questão(ões). Para aplicar só as que tem, use --parcial.`); process.exit(1); }
  /* um gabarito parcial soma às respostas oficiais já guardadas */
  const gf = path.join(L.GABARITOS, eid + '.txt');
  const antes = fs.existsSync(gf) ? L.lerGabarito(fs.readFileSync(gf, 'utf8')).gab : {};
  d.questoes.forEach(q => {
    const k = L.chaveDe(q, eid);
    if (!(k in gab)) return;
    const v = gab[k];
    if (v === 'anulada') { q.anulada = true; q.resposta = null; }
    else { delete q.anulada; q.resposta = v; }
    q.gabarito = 'oficial';
  });
  d.questoes.forEach(q => { if (L.chaveDe(q, eid) in antes) q.gabarito = 'oficial'; });
  const completo = d.questoes.every(q => q.gabarito === 'oficial');
  if (completo) d.questoes.forEach(q => delete q.gabarito);
  d.prova.gabarito = completo ? 'oficial' : 'zenite';
  fs.writeFileSync(jf, JSON.stringify(d, null, 1));
  fs.mkdirSync(L.GABARITOS, { recursive: true });
  fs.writeFileSync(gf, L.escreverGabarito(d, !completo));
  fs.writeFileSync(path.join(L.PROVAS, 'banco.js'), L.gerarJS(L.montar()));
  console.log(`\nAplicado: ${dif.length} resposta(s) mudaram, banco.js refeito. ` + (completo ? 'Prova marcada como gabarito oficial.' : `Gabarito oficial parcial: ${d.questoes.filter(q => !q.gabarito).length} questão(ões) seguem com o gabarito do Zênite.`));
  console.log('Lembre de corrigir o spec da prova e de rodar node ferramentas/provas/validar.js.');
} else if (dif.length) console.log('\nPara gravar: rode de novo com --aplicar.');
process.exitCode = !aplicar && dif.length ? 1 : 0;
