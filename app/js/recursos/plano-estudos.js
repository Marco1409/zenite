(function () {
'use strict';
const Z = window.Z;
const { Store, BANK, Mapa, Agenda, qLang, esc, filtro, treinar, diaCurto, nn, ARR } = Z;
const semana = ['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const prefs = () => Store.ext('plano-estudos');
const diaSemana = dia => (new Date(dia + 'T12:00:00Z').getUTCDay()+6)%7;
function provaFutura(vest, hoje) {
  return BANK.provas.filter(e => (!vest || e.vestibular === vest) && e.data > hoje)
    .sort((a,b) => a.data.localeCompare(b.data))[0]?.data || '';
}
function gerar(config, hoje) {
  const { dias, minutos, data, vest } = config;
  const tentativas = Store.query({ vest });
  const mapa = Mapa.calcular(tentativas, hoje);
  const niveis = new Map(mapa.map(x => [x.mat + '|' + x.cont, x]));
  const fila = new Set(Agenda.fila().vencidas.map(x => x.id));
  const media = Store.analyze(tentativas).avgMs;
  const porQuestao = media ? Math.max(1, Math.min(minutos,Math.round(media/60000))) : 3;
  const correcao = minutos >= 15 ? Math.min(minutos-porQuestao,Math.round(minutos/9)) : 0;
  const limite = Math.max(1, Math.floor((minutos-correcao)/porQuestao));
  const retaFinal = data <= Store.addDays(hoje, 7);
  const pool = BANK.questoes.filter(q => !config.excluir?.has(q.id) && qLang(q) && !q.anulada && (!vest || q.vest === vest));
  const freq=new Map(), erros=new Map();
  for (const q of pool) {
    const k=q.vest+'|'+q.materia+'|'+q.conteudo;
    freq.set(k,(freq.get(k)||0)+1);
  }
  for (const a of tentativas) {
    if (a.ok || a.day<Store.addDays(hoje,-30)) continue;
    const k=a.vest+'|'+a.mat+'|'+a.cont;
    erros.set(k,(erros.get(k)||0)+1);
  }
  const pesos = q => {
    if (fila.has(q.id)) return -10;
    const x = niveis.get(q.materia + '|' + q.conteudo);
    const base = [retaFinal ? 4 : 2, 1, 0, 3, 5][x.nivel];
    const k=q.vest+'|'+q.materia+'|'+q.conteudo;
    const peso=Z.Aprovacao.peso(q);
    const urgencia=Math.min(3,erros.get(k)||0)+Math.min(2,freq.get(k)/4)+peso/2;
    return base - urgencia + (Store.latest(q.id)?.ok ? 6 : 0) - (x.antigo ? 1 : 0);
  };
  const pesosPorId = new Map(pool.map(q => [q.id,pesos(q)]));
  const plano = [];
  for (let i = 0; i < 7; i++) {
    const dia = Store.addDays(hoje,i);
    if (dia >= data || !dias.includes(diaSemana(dia))) continue;
    const carga = new Map(), qs = [];
    // Intercala matérias sem repetir uma questão na semana.
    while (pool.length && qs.length < limite) {
      const prioridade = q => pesosPorId.get(q.id) + (carga.get(q.materia) || 0)*2;
      let melhor = 0;
      for (let j = 1; j < pool.length; j++) if (prioridade(pool[j]) < prioridade(pool[melhor])) melhor = j;
      const [q] = pool.splice(melhor,1);
      qs.push(q.id);
      carga.set(q.materia,(carga.get(q.materia) || 0)+1);
    }
    if (!qs.length) break;
    plano.push({ dia, qs });
  }
  return { plano, inicio: hoje, correcao, porQuestao, estimado: !media };
}
function html() {
  const d = prefs(), hoje = Store.dayKey();
  const data = d.data || provaFutura(d.vest,hoje);
  return `<section class="card estudo" data-plano>
    <div class="card-h"><h2 class="h2 serif" data-a>Plano de estudos</h2>
      <span class="muted">Próximos 7 dias</span></div>
    <p class="muted">Organiza a semana até a véspera da prova. O plano prioriza revisões vencidas e conteúdos que precisam de reforço.</p>
    <details data-config ${!d.plano?.length || d.data <= hoje ? 'open' : ''}>
      <summary>${d.plano?.length ? 'Ajustar a semana' : 'Montar meu plano'}</summary>
      <form class="plano-form">
        <div class="estudo-acoes">
          ${filtro('name="vest"','Vestibular do plano',[['','Ambos os vestibulares'],['UFRGS','UFRGS'],['PUCRS','PUCRS']],d.vest)}
          <label>Data da prova <input name="data" type="date" min="${Store.addDays(hoje,1)}" value="${esc(data)}" required></label>
          <label>Minutos por dia <input name="minutos" type="number" min="5" max="480" step="1" value="${esc(d.minutos || 30)}" required></label>
        </div>
        <small data-origem></small>
        <fieldset><legend>Dias de estudo</legend>${semana.map((nome,i) => `<label><input type="checkbox" name="dia" value="${i}" ${(d.dias || [0,1,2,3,4]).includes(i) ? 'checked' : ''}> ${nome}</label>`).join('')}</fieldset>
        <button class="btn btn-blue">Gerar semana ${ARR}</button>
        <p role="alert" data-plano-aviso></p>
      </form>
    </details>
    <div data-semana></div>
  </section>`;
}
const chave = (p,dia) => 'plano:' + p.data + ':' + dia;
function mount(root,ctx) {
  const box = root.querySelector('[data-plano]'), form = box.querySelector('form');
  const out = box.querySelector('[data-semana]'), details = box.querySelector('details');
  const hoje = Store.dayKey();
  function origem() {
    const futura = provaFutura(form.elements.vest.value, hoje);
    box.querySelector('[data-origem]').textContent = futura ? 'Próxima data no banco em ' + diaCurto(futura) + '/' + futura.slice(0,4) + '. Ajusta se precisar.' : 'O banco só tem provas passadas para essa seleção. Informa a data da tua próxima prova.';
    return futura;
  }
  origem();
  ctx.on(form.elements.vest, 'change', () => {
    const data = origem();
    if (data) form.elements.data.value = data;
  });
  function pintar() {
    const d = prefs();
    if (!d.plano?.length) return;
    const lista = d.plano.filter(x => x.dia >= hoje);
    if (!lista.length) {
      details.open = true;
      out.innerHTML = '<p class="note">Essa semana terminou. Gera uma nova semana com os dados atualizados.</p>';
      return;
    }
    const vencidas=new Set(Agenda.fila().vencidas.map(r=>r.id));
    const faltam=Math.round((Date.parse(d.data)-Date.parse(hoje))/86400000);
    out.innerHTML = `<div class="estudo-acoes"><b>${nn(faltam,'dia','dias')} até a prova</b><button class="link" data-reorganizar>Reorganizar o dia</button></div><p class="note">${esc(d.vest || 'UFRGS e PUCRS')} · Prova em ${diaCurto(d.data)}/${d.data.slice(0,4)} · ${esc(d.minutos)} min por dia · ${esc(d.porQuestao)} min por questão ${d.estimado ? '(estimativa inicial)' : '(estimativa pelo teu histórico)'}</p>
      ${lista.map(x => {
        const qs = x.qs.map(id => Store.byId(id)).filter(Boolean);
        const mats = [...new Set(qs.map(q => q.materia))];
        const blocos=new Map();
        for (const q of qs) {
          const nome=vencidas.has(q.id)?'Revisão':q.materia+' · '+q.conteudo;
          blocos.set(nome,(blocos.get(nome)||0)+1);
        }
        const key = chave(d,x.dia) + ':' + x.qs.join(',');
        const sessao = Object.values(Store.data.sessions).filter(s => s.key === key).pop();
        const n = sessao ? Object.keys(sessao.picks).length : 0;
        return `<div class="estudo-row"><div><b>${x.dia === hoje ? 'Hoje' : semana[diaSemana(x.dia)]} · ${diaCurto(x.dia)}</b>
          <small>${esc(mats.join(' · '))}</small>
          ${x.dia===hoje?`<details><summary>Atividades de hoje</summary>${[...blocos].map(([nome,n])=>`<p>${esc(nome)} · ${n} × ${d.porQuestao} min</p>`).join('')}${d.correcao?`<p>Correção e revisão · ${d.correcao} min</p>`:''}</details>`:''}</div><span>${n} de ${nn(qs.length,'questão','questões')}</span>
          ${n === qs.length ? '<span class="pill tone t-green">Concluído</span>' : `<button class="link" data-estudar-dia="${x.dia}">${n && sessao.status === 'aberta' ? 'Continuar' : 'Estudar'} ${diaCurto(x.dia)}</button>`}</div>`;
      }).join('')}`;
  }
  ctx.on(details,'toggle',() => ctx.refresh());
  ctx.on(form,'submit',e => {
    e.preventDefault();
    const f = new FormData(form);
    const config = { vest: f.get('vest'), data: f.get('data'), minutos: +f.get('minutos'), dias: f.getAll('dia').map(Number) };
    const gerado = gerar(config,hoje);
    const aviso = box.querySelector('[data-plano-aviso]');
    if (!gerado.plano.length) {
      aviso.textContent = 'Escolhe pelo menos um dia nos próximos sete dias antes da prova.';
      return;
    }
    Object.assign(prefs(),config,gerado);
    Store.save();
    aviso.textContent = '';
    details.open = false;
    pintar(); ctx.refresh(); ctx.toast('Semana salva');
    details.querySelector('summary').focus();
  });
  ctx.on(out,'click',e => {
    if (e.target.closest('[data-reorganizar]')) {
      const d=prefs(), feitos=new Set(Store.query({from:hoje}).map(a=>a.qid));
      const gastos=Math.floor(Store.query({from:hoje}).reduce((s,a)=>s+(a.ms||0),0)/60000);
      const minutos=Math.max(0,d.minutos-gastos);
      if (minutos<d.porQuestao) return ctx.toast('O tempo previsto para hoje já foi usado.');
      const novo=gerar({...d,dias:[diaSemana(hoje)],minutos,excluir:feitos},hoje);
      const lista=novo.plano[0]?.qs.filter(id=>!feitos.has(id))||[];
      if (!lista.length) return ctx.toast('Não há outras questões para hoje.');
      d.plano=[{dia:hoje,qs:lista},...d.plano.filter(x=>x.dia>hoje).map(x=>({...x,qs:x.qs.filter(id=>!lista.includes(id))})).filter(x=>x.qs.length)];
      d.correcao=novo.correcao;
      Store.save(); pintar(); ctx.refresh(); ctx.toast('Dia reorganizado com o tempo restante.'); return;
    }
    const b = e.target.closest('[data-estudar-dia]');
    if (!b) return;
    const d = prefs(), x = d.plano.find(x => x.dia === b.dataset.estudarDia);
    treinar(ctx,chave(d,x.dia),'Plano de estudos · ' + diaCurto(x.dia),x.qs,'rec');
  });
  pintar();
}
const Plano = { html, mount, gerar };
Object.assign(Z, { Plano });
})();
