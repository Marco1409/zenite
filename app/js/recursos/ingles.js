/* Suplemento de leitura externa, anterior ao catálogo. Não reutilizar os IDs do Alemão.
   Caderno e conferência das letras
   https://cliquevestibular.com.br/gabaritos/ufrgs-divulga-gabarito-preliminar-provas-objetivas-vestibular-2027/
   https://spesedu.com.br/gabarito-ufrgs-2027-dia2 */
(function () {
'use strict';
const banco = window.ZBank, id = 'ufrgs-2027-d2';
const prova = banco.provas.find(p => p.id === id);
if (!prova || prova.pendente?.questoes.join(',') !== '16,17,18,19,20,21,22,23,24,25,26,27,28,29,30') return;
const itens = banco.questoes.slice(), pos = itens.findIndex(q => q.prova === id && q.n === 31);
if (pos < 0 || itens.some(q => q.prova === id && q.n >= 16 && q.n <= 30)) return;
const pdf = 'https://cliquevestibular.com.br/wp-content/uploads/2026/11/Prova_Ingles_VestibularUFRGS_2027.pdf';
const letras = 'ADCBDEEAACCBADD';
const ingles = Array.from(letras, (letra,i) => {
  const n = 16+i, pag = n < 24 ? 8 : 11;
  return {
    id: id+'-en'+n, n, prova:id, vest:'UFRGS', ano:2027, materia:'Inglês', lingua:'en',
    conteudo:'Interpretação de texto', dif:'Sem classificação', texto:[], externo:true,
    enunciado:[{ t:'html', x:`<p>Inglês · questão ${n}. Lê o texto e as opções no caderno a partir da página ${pag}. Volta aqui para marcar a resposta.</p><a class="link" href="${pdf}#page=${pag}" target="_blank" rel="noopener noreferrer">Abrir a prova em outra aba ↗</a>` }],
    alternativas:Array.from('ABCDE', l => 'Opção '+l+' do caderno, questão '+n), resposta:'ABCDE'.indexOf(letra)
  };
});
itens.splice(pos,0,...ingles);
const { pendente, ...dados } = prova;
const completo = { ...dados, pdf, linguas:['en'], total:60, titulo:prova.titulo+' · Inglês (PDF)' };
window.ZBank = { ...banco, questoes:itens, provas:banco.provas.map(p => p === prova ? completo : p) };
})();
