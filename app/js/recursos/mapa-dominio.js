(function () {
'use strict';
const Z = window.Z;
const { BANK, Store, Sess, esc, filtro, bankMats, pct, bar, startSession, nn, diaCurto, qLang } = Z;

const niveis = ['Sem primeira tentativa', 'Poucos dados', 'Reforçar', 'Em prática', 'Bom domínio'];
const tons = ['blue','purple','orange','teal','green'];
function calcular(lista, fim) {
  const analise = Store.analyze(lista);
  const ultimas = new Map();
  for (const a of lista) {
    const chave = a.mat + '|' + a.cont;
    if (!a.legado && a.day > (ultimas.get(chave) || '')) ultimas.set(chave, a.day);
  }
  const disponiveis = new Set(BANK.questoes.filter(qLang).map(q => q.materia + '|' + q.conteudo));
  return Object.entries(BANK.info.porConteudo).map(([nome,total]) => {
    const [mat,cont] = nome.split(' › '), chave = mat + '|' + cont;
    const { n = 0, right = 0, rate = null, tries = 0 } = analise.byCont[chave] || {};
    const dia = ultimas.get(chave), antigo = !!dia && dia < Store.addDays(fim, -30);
    const nivel = !n ? 0 : n < 3 ? 1 : rate < .6 ? 2 : rate < .8 || antigo || !dia ? 3 : 4;
    const temas = BANK.questoes.filter(q=>q.materia===mat && q.conteudo===cont);
    const subtemas = [...new Set(temas.map(q=>q.sub||q.conteudo))].map(sub=>{
      const itens=temas.filter(q=>(q.sub||q.conteudo)===sub);
      const tentativas=lista.filter(a=>itens.some(q=>q.id===a.qid));
      const an=Store.analyze(tentativas);
      const ultima=tentativas.filter(a=>!a.first && !a.legado).map(a=>a.day).sort().pop();
      return {sub, an, ultima, itens, tentativas};
    });
    return { mat, cont, subtemas, total, n, right, rate, tries, dia, antigo, nivel, disponivel: disponiveis.has(chave) };
  }).sort((a,b) => a.mat.localeCompare(b.mat,'pt-BR') || a.cont.localeCompare(b.cont,'pt-BR'));
}
function html() {
  const prefs = Store.ext('mapa-dominio');
  return `<section class="card estudo" data-mapa>
    <h2 class="h2 serif" data-a>Mapa de domínio</h2>
    <p class="muted">A contagem e a taxa usam só a primeira tentativa no período e vestibular escolhidos. O total do banco inclui todas as provas e línguas.</p>
    <div class="estudo-acoes">
      ${filtro('data-mapa-mat','Matéria no mapa',[['','Todas as matérias'],...bankMats().map(m=>[m,m])],prefs.mat)}
      ${filtro('data-mapa-nivel','Nível de domínio',[['','Todos os níveis'],...niveis.map((v,i)=>[String(i),v])],prefs.nivel)}
    </div>
    <details><summary>Como ler os níveis</summary><p class="muted">Com uma ou duas primeiras tentativas, ainda há poucos dados. A partir de três, menos de 60% indica o que reforçar. Para bom domínio, busca pelo menos 80% e uma tentativa nos últimos 30 dias do período. Os demais conteúdos ficam em prática.</p></details>
    <div data-mapa-lista></div></section>`;
}
function mount(root, ctx) {
  const box = root.querySelector('[data-mapa]'), out = box.querySelector('[data-mapa-lista]');
  const materia = box.querySelector('[data-mapa-mat]'), nivel = box.querySelector('[data-mapa-nivel]');
  let mapa = [];
  function pintar() {
    const visiveis = mapa.filter(x => (!materia.value || x.mat === materia.value) && (!nivel.value || String(x.nivel) === nivel.value));
    const abertas = new Set([...out.querySelectorAll('details[open]')].map(d => d.dataset.area));
    out.innerHTML = bankMats().map(m => {
      const linhas = visiveis.filter(x => x.mat === m);
      if (!linhas.length) return '';
      const feitas = linhas.filter(x => x.n).length;
      return `<details data-area="${esc(m)}"${materia.value || abertas.has(m) ? ' open' : ''}>
        <summary>${esc(m)} · ${feitas}/${nn(linhas.length,'conteúdo','conteúdos')} com dados</summary>
        ${linhas.map(x => `<div class="estudo-row">
          <div><details class="subtemas"><summary>${esc(x.cont)}</summary>
            ${x.subtemas.map((t,i)=>`<p><b>${esc(t.sub)}</b> · ${t.an.first? t.an.right+'/'+t.an.first+' ('+pct(t.an.rate)+'%)':'Sem taxa'} · ${t.itens.length} no banco
            <small>${t.ultima?'Última revisão em '+diaCurto(t.ultima):'Sem revisão'} · ${esc(Z.Analise.evolucao(t.tentativas.filter(a=>a.first)))}</small>
            ${t.itens.some(qLang)?`<button class="link" data-subtema="${mapa.indexOf(x)},${i}">Treinar este tópico</button>`:''}</p>`).join('')}
          </details><small>${nn(x.total,'questão no banco','questões no banco')}${x.dia ? ' · Última tentativa em ' + diaCurto(x.dia) + '/' + x.dia.slice(0,4) : ''}</small></div>
          <span class="pill tone t-${tons[x.nivel]}">${niveis[x.nivel]}</span>
          <div class="mapa-taxa">${x.n ? `${pct(x.rate)}% · ${x.right}/${x.n}${bar(x.rate,'t-'+tons[x.nivel])}` : 'Sem taxa'}</div>
          ${x.disponivel ? `<button class="link" data-mapa-treinar="${mapa.indexOf(x)}" aria-label="Treinar ${esc(x.cont)}">Treinar</button>` : '<small>Outra língua</small>'}
        </div>`).join('')}</details>`;
    }).join('') || '<p class="note">Nenhum conteúdo nesse nível para a matéria escolhida.</p>';
    ctx.refresh();
  }
  ctx.on(box, 'change', () => {
    Object.assign(Store.ext('mapa-dominio'), { mat: materia.value, nivel: nivel.value });
    Store.save(); pintar();
  });
  ctx.on(box, 'toggle', () => ctx.refresh(), true);
  ctx.on(out, 'click', e => {
    const sub=e.target.closest('[data-subtema]');
    if (sub) {
      const [i,j]=sub.dataset.subtema.split(','), t=mapa[i].subtemas[j];
      return Z.treinar(ctx,'subtema',t.sub,t.itens.filter(qLang).map(q=>q.id));
    }
    const b = e.target.closest('[data-mapa-treinar]');
    if (!b) return;
    const x = mapa[+b.dataset.mapaTreinar];
    startSession(ctx, Sess.topic(x.mat,x.cont));
  });
  return lista => { mapa = calcular(lista.tentativas,lista.to); pintar(); };
}
const Mapa = { calcular, html, mount };
Object.assign(Z, { Mapa });
})();
