#!/usr/bin/env node
/* Zênite — junta os JSON de app/provas/ no app/provas/banco.js que o site carrega.
   Substitui o pack.py (mesma saída). Uso:
     node ferramentas/provas/empacotar.js            gera o banco.js
     node ferramentas/provas/empacotar.js --conferir só diz se o banco.js está desatualizado */
const fs = require('fs'), path = require('path');
const L = require('./banco-lib.js');
const alvo = path.join(L.PROVAS, 'banco.js');
const bank = L.montar(), js = L.gerarJS(bank);
const atual = fs.existsSync(alvo) ? fs.readFileSync(alvo, 'utf8') : '';
if (process.argv.includes('--conferir')) {
  const ok = L.corpo(atual) === L.corpo(js);
  console.log(ok ? 'banco.js em dia com os JSON' : 'banco.js DESATUALIZADO: rode node ferramentas/provas/empacotar.js');
  process.exitCode = ok ? 0 : 1;
} else {
  fs.writeFileSync(alvo, js);
  console.log(`${bank.questoes.length} questões, ${Object.keys(bank.textos).length} textos, ${bank.provas.length} provas, ${Math.round(js.length / 1024)} KB → app/provas/banco.js`);
}
