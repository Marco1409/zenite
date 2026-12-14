(function () {
'use strict';
const Z = window.Z;
const { Store, bankMats, filtro, esc, pct, nn, diaCurto, bar } = Z;
const taxa = lista => lista.length ? lista.filter(a => a.ok).length / lista.length : null;
const resumo = lista => lista.length ? `${pct(taxa(lista))}% (${lista.filter(a => a.ok).length}/${lista.length})` : 'Sem dados';

function evolucao(lista) {
  const dias = [...new Set(lista.filter(a => !a.legado).map(a => a.day))].sort();
  if (dias.length < 2) return 'Responde em pelo menos dois dias para comparar a evolução.';
  const corte = dias[Math.floor(dias.length / 2)];
  const antes = lista.filter(a => !a.legado && a.day < corte);
  const depois = lista.filter(a => !a.legado && a.day >= corte);
  const dif = Math.round((taxa(depois) - taxa(antes))*100);
  const trecho = dias => dias.length === 1 ? diaCurto(dias[0]) : diaCurto(dias[0]) + ' a ' + diaCurto(dias[dias.length-1]);
  const rotulo = dif === 0 ? 'Estável' : (dif > 0 ? '+' : '') + dif + ' p.p.';
  return `${trecho(dias.filter(d=>d<corte))} · ${resumo(antes)} → ${trecho(dias.filter(d=>d>=corte))} · ${resumo(depois)} · ${rotulo}${Math.min(antes.length,depois.length) < 5 ? ' · Amostra pequena' : ''}`;
}
function tempos(lista) {
  const crono = lista.filter(a => a.ms > 0 && a.ms < 3600000);
  if (!crono.length) return '<p class="muted">Ainda não há primeiras tentativas cronometradas com esses filtros.</p>';
  const media = ok => {
    const l = crono.filter(a => a.ok === ok);
    return l.length ? Math.round(l.reduce((n,a) => n+a.ms,0)/l.length/1000) + ' s' : 'Sem dados';
  };
  return `<p class="muted">Tempo médio nos acertos · ${media(true)} &nbsp; Nos erros · ${media(false)}</p>
    <ul class="conf-taxas">${[['Menos de 1 min',0,60000],['1 a menos de 3 min',60000,180000],['3 min ou mais',180000,Infinity]].map(([nome,min,max]) => {
      const grupo = crono.filter(a => a.ms >= min && a.ms < max);
      return `<li><div><b>${nome}</b><span>${resumo(grupo)}</span></div>${bar(taxa(grupo) || 0)}</li>`;
    }).join('')}</ul>`;
}
function html() {
  const mat = Store.ext('analise').mat;
  return `<section class="card estudo" data-analise>
    <div class="card-h"><h2 class="h2 serif" data-a>Tempo e evolução</h2>
      ${filtro('data-analise-mat','Matéria na análise',[['','Todas as matérias'],...bankMats().map(m=>[m,m])],mat)}</div>
    <p class="muted">Só primeiras tentativas. A tendência compara as duas metades dos dias de estudo com data conhecida.</p>
    <div data-analise-lista></div></section>`;
}
function mount(root,ctx) {
  const box = root.querySelector('[data-analise]'), sel = box.querySelector('select');
  const out = box.querySelector('[data-analise-lista]');
  let periodo;
  function pintar() {
    const lista = periodo.tentativas.filter(a => a.first && (!sel.value || a.mat === sel.value));
    if (!lista.length) {
      out.innerHTML = '<p class="note">Nenhuma primeira tentativa com esses filtros. Escolhe outra matéria ou amplia o período.</p>';
      return;
    }
    const grupos = new Map();
    for (const a of lista) {
      const nome = a.mat + ' · ' + a.cont;
      if (!grupos.has(nome)) grupos.set(nome,[]);
      grupos.get(nome).push(a);
    }
    const linhas = [...grupos].sort((a,b) => b[1].length-a[1].length);
    out.innerHTML = `<p class="note" data-tendencia>${evolucao(lista)}</p>
      <div data-tempos>${tempos(lista)}</div>
      <details><summary>Evolução por conteúdo · ${nn(linhas.length,'conteúdo','conteúdos')}</summary>
      ${linhas.map(([nome,l]) => `<div class="estudo-row"><div><b>${esc(nome)}</b><small>${evolucao(l)}</small>
        <small>UFRGS · ${resumo(l.filter(a=>a.vest==='UFRGS'))} &nbsp; PUCRS · ${resumo(l.filter(a=>a.vest==='PUCRS'))}</small></div>
        <span>${resumo(l)}</span></div>`).join('')}</details>`;
  }
  ctx.on(sel,'change',() => { Store.ext('analise').mat = sel.value; Store.save(); pintar(); ctx.refresh(); });
  ctx.on(out,'toggle',() => ctx.refresh(),true);
  return p => { periodo = p; pintar(); };
}
const Analise = { html, mount, evolucao };
Object.assign(Z, { Analise });
})();
