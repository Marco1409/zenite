# Contratos de dados compartilhados

Este documento é a fronteira entre o trabalho do **Claude Code** e do **Codex**. Ele vale mais que o código: se o código e o contrato discordarem, o contrato está certo e o código tem um bug.

- **Versão do contrato:** 1 (`Store.CONTRATO === 1`)
- **Dono:** Claude Code (camada de dados). Mudanças neste arquivo entram por PR própria, revisada antes de qualquer funcionalidade que dependa dela.

## 1. Quem é dono de quê

| Área | Arquivos | Dono | O outro pode… |
|---|---|---|---|
| Banco de questões | `app/provas/**`, `ferramentas/provas/**` | Claude | ler `window.ZBank` |
| Catálogo e auditoria | `app/js/dados/catalogo.js` | Claude | ler `ZBank.info` |
| Contas e nuvem | `app/js/dados/{supabase,nuvem}.js`, `app/js/paginas/conta.js`, `app/css/paginas/conta.css`, `ferramentas/supabase/**` | Claude | ler `Conta.conta()`, `Nuvem.estado` |
| Dados do aluno | `app/js/dados/store.js` | Claude | usar a API pública (§4) e a sua área `Store.ext` (§5) |
| Sessões de estudo | `app/js/servicos/sessoes.js` | Claude | chamar `Sess.*`, `startSession`, `recommend` |
| Provas e simulados | `app/js/paginas/provas.js`, `simulados.js`, `caderno.js` | Claude | ler |
| Desempenho (cálculo) | `app/js/servicos/desempenho.js` | Codex | (Claude) ler |
| Páginas de estudo e análise | `app/js/paginas/{questoes,desempenho,revisao,inicio,perfil}.js` | Codex | (Claude) mudanças mínimas, avisando em TASKS.md |
| Estilos das páginas do Codex | `app/css/paginas/{questoes,desempenho,revisao,inicio,perfil}.css` | Codex | — |
| Novas funcionalidades do Codex | `app/js/recursos/*.js`, `app/css/recursos/*.css` (novos) | Codex | ler |
| **Compartilhados** | `app/index.html`, `app/js/componentes/base.js`, `app/js/nucleo/app.js`, `app/css/{base,componentes,efeitos,toast,responsivo,complementos}.css`, `docs/CONTRATOS.md`, `AGENTS.md`, `TASKS.md` | ninguém sozinho | mudar só por **adição**, em PR pequena e separada (§7) |

## 2. Banco de questões (`window.ZBank`), somente leitura em tempo de execução

Gerado por `ferramentas/provas/empacotar.js` a partir dos JSON em `app/provas/`. **Nunca edite `banco.js` à mão.** Prova nova entra por `ferramentas/provas/importar.js`, que valida antes de gravar (veja `ferramentas/provas/LEIAME.md`).

```js
ZBank = {
  provas: [{
    id: 'pucrs-2027-verao',          // <vest>-<ano>-<edição|dia>, único, estável para sempre
    vestibular: 'PUCRS' | 'UFRGS', ano: 2027, edicao: 'Verão', curso: 'Medicina',
    data: '2026-12-05',              // dia em que a prova foi aplicada
    titulo: 'PUCRS Verão 2027 · Medicina',
    gabarito: 'oficial' | 'zenite',  // 'zenite' = respostas nossas até sair o oficial
    total: 70,                       // questões por caderno (cada aluno faz uma língua)
    linguas: ['en', 'es'],           // opcional
    pdf: 'provas/pdf/<id>.pdf',
    duracao: 270,                    // opcional: duração oficial em minutos (só quando confirmada no edital)
    pendente: { questoes: [16, …], motivo }   // opcional: números que a prova tem no papel e o banco ainda não
  }],
  textos: { '<prova>/<id-texto>': { label, title, author, lines | img, src, lang, numbered, heads, intro, nota, verse } },
  questoes: [{
    id: 'pucrs-2027-verao-12',       // ESTÁVEL: é a chave de tudo que o aluno guarda. Nunca renomeie.
    n: 12,                           // número no caderno
    prova, vest, ano,                // ligação com ZBank.provas
    materia: 'Biologia',             // uma de MAT_ORDER (base.js)
    conteudo: 'Genética',            // canônico (catalogo.js junta sinônimos); o rótulo original fica em `sub`
    sub,                             // opcional, preenchido pelo catálogo
    dif: 'Fácil' | 'Média' | 'Difícil',
    lingua: 'es' | 'en' | 'de',      // só nas questões de língua estrangeira
    texto: ['<id de ZBank.textos>'], // textos de apoio (pode ser [])
    enunciado: [{ t: 'p', x } | { t: 'html', x } | { t: 'img', src, cap } | { t: 'q', l: [...], src }],
    alternativas: ['…'],             // 4 (PUCRS) ou 5 (UFRGS); pode conter HTML
    resposta: 0,                     // índice da alternativa certa
    anulada: true,                   // opcional; anulada conta como certa para qualquer marcação
    gabarito: 'oficial'              // opcional; só em prova com gabarito oficial PARCIAL: esta resposta já é a oficial
  }],
  info: { … }                        // criado por catalogo.js: contagens, provas, canon, problemas, anuladas
}
```

Regras:
- `questao.id` e `prova.id` não mudam nunca. Corrigir uma questão = mudar o conteúdo, mantendo o id.
- Imagens moram em `app/provas/<id-da-prova>/` e são referenciadas como `provas/<id>/arquivo.webp`.
- Toda mudança no banco passa por `node ferramentas/provas/validar.js` e `node testes/auditoria.js` sem erros.
- Prova com `gabarito: 'zenite'` pode ter parte das questões com `gabarito: 'oficial'` (ex.: saiu o gabarito de uma língua e não de outra). Quando todas forem oficiais, a marca por questão some e a prova passa a `'oficial'`.
- Gabarito oficial guardado em `ferramentas/provas/gabaritos/<id>.txt` é a referência: o validador acusa qualquer resposta do JSON que discorde dele.

## 3. Dados do aluno (localStorage)

| Chave | Conteúdo |
|---|---|
| `zenite:perfis` | `{ atual: 'local', perfis: { local: { nome, curso } } }` |
| `zenite:v3:<perfil>` | o documento `D` abaixo |
| `zenite-v2` | formato antigo; migrado uma vez e **mantido como cópia de segurança** |
| `zenite:relogio` | trava de qual aba está contando o tempo de estudo |
| `zenite:conta:<perfil>` | sessão do Supabase do perfil com conta (tokens) |
| `zenite:conta:pendente`, `zenite:conta:pendente:pedido` | progresso de outro perfil a juntar quando a conta entrar |
| `zenite-theme` | tema claro/escuro (de `nucleo/app.js`) |

```js
D = {
  v: 3, perfil: 'local', criado: <ms>,
  attempts: [Tentativa],            // SÓ CRESCE. Nunca apague nem edite uma tentativa.
  sessions: { <sid>: Sessao }, activeSid,
  xp: [{ at, day, amount, reason, ref, rule }],   // ref única: o mesmo XP nunca é pago duas vezes
  study: { 'AAAA-MM-DD': segundos },
  saved: { <qid>: <ms> }, savedOff: { <qid>: <ms> },   // savedOff: quando tirou dos salvos (para a sincronização)
  mod: <ms>,                        // última gravação (a Store marca sozinha)
  sims: { <provaId | 'm:…'>: Simulado },
  simId, lang: 'es' | 'en' | 'de',
  srs: { <qid>: { box: 0..5, due: 'AAAA-MM-DD', erros } },   // caixas de [0,1,3,7,14,30] dias
  legado: { dias: [...], recorde } | null,
  ext: { <nome>: { … } }            // §5, área livre por funcionalidade
}

Tentativa = {
  id, qid, sid, origem: 'banco'|'livre'|'rec'|'revisao'|'prova'|'salvas'|'erradas'|'simulado'|'legado',
  at: <ms>, day: 'AAAA-MM-DD' (fuso do aluno), ms: tempo na questão | null,
  pick, gab, ok, first: primeira vez nesta questão?, prev: 'acerto'|'erro'|null,
  vest, prova, ano, mat, cont, sub, dif, lingua,   // cópia da questão no momento da resposta
  legado: bool,
  extra: { … },                      // opcional, §5
  regrade: { at, gab, ok }           // opcional: o gabarito da questão mudou depois; guarda como ela tinha sido corrigida
}
```

Quando uma resposta do banco muda (saiu o gabarito oficial, questão anulada), a Store recorrige ao carregar as tentativas daquela questão: `gab` e `ok` passam a seguir o gabarito atual, o valor antigo fica em `regrade` e a revisão (`srs`) da questão é refeita. **O XP já ganho não é retirado.**

```js

Simulado = {
  marks: { <qid>: índice }, time: segundos de prova, done, started,
  limite: segundos | null,            // limite escolhido pelo aluno; o relógio conta para trás
  right, answered, blank, total, at, sid, estouro,   // preenchidos na entrega (estouro = segundos além do limite)
  hist: [{ right, answered, blank, total, time, at, sid, limite, estouro }],   // entregas anteriores
  montado: { titulo, sub, qids: [...], vest: 'UFRGS'|'PUCRS'|'Misto', criterio, criado },   // só no simulado montado (id "m:…")
  arquivado: <ms>                     // montado excluído que já tinha entregas: some da lista, as tentativas ficam
}

Sessao = {
  id, kind: 'livre'|'rec'|'revisao'|'prova'|'salvas'|'erradas', key, title, sub, eid,
  qids: [...], filt, plan, note, curId, picks: { <qid>: <tentativa.id> }, qms: { <qid>: segundos },
  sel, status: 'aberta'|'concluida'|'encerrada', created, updated, ended
}
```

Datas: `day` sempre no formato `AAAA-MM-DD` no fuso do aluno (`Store.TZ`). Use `Store.dayKey()`, `Store.addDays()` e `Store.weekStart()`, nunca `toISOString().slice(0,10)` (dá o dia em UTC).

## 4. API pública da Store (contrato 1)

Só o que está aqui é estável. O resto pode mudar sem aviso.

- **Leitura:** `Store.state.*` (`answers, total, today, streak, best, run, bestRun, examsDone, missions, lang, saved, sims, simId, study, legado`), `Store.data` (somente leitura!), `Store.level()`, `Store.history(qid)`, `Store.latest(qid)`, `Store.byId(qid)`, `Store.attById(id)`, `Store.examQs(eid)`, `Store.langFor(eid)`.
- **Análise:** `Store.query({ from, to, vest, mat })` devolve tentativas; `Store.analyze(lista)` devolve `{ attempts, unique, first, right, wrong, rate, redo, redoRight, redoRate, laterRight, avgMs, byVest, byMat, byCont, byDay, … }`; `Store.reviewItems()`, `Store.week()`, `Store.badges()`, `Store.missions()`.
- **Escrita:** `Store.answer(q, pick, { sid, extra })` é **o único jeito de registrar uma resposta**. Também: `openSession`, `patchSession`, `closeSession`, `toggleSaved`, `setLang`, `setSim`, `mark`, `finishSim`, `resetSim`, `createSim({ titulo, sub, qids, limite, criterio })`, `removeSim(id)`, `setSimLimit(id, s)`.
- **Simulados:** `Store.simQs(id)` (questões, de prova ou montado), `Store.simInfo(id)`, `Store.simHist(id)` (todas as entregas). Montado só rende o XP de simulado com `Store.SIM_MIN_XP` (20) questões ou mais, e nunca o de prova.
- **Perfil e cópias:** `Store.pid`, `Store.profile()`, `Store.setProfile({ nome, curso })`, `Store.exportar()` (cópia do documento), `Store.mesclar(doc)` (junta outra cópia: tentativas pelo id, XP pela ref, estudo pelo maior do dia, salvas pela marca mais recente, sessões pela mais atualizada, simulados pela entrega mais nova com o histórico das duas, `ext` da cópia mais nova; refaz `first`/`prev` e a revisão).
- **Eventos:** `Store.on(fn)` recebe `{ type }` com `type` em `answer`, `session`, `streak`, `award`, `tick`, `idle`, `day`, `sync`, `storage`, `clock`, `save` (toda gravação). Devolve a função que cancela.
- **Regras fixas de XP:** 5 por acerto, 100 por prova concluída. A sequência (streak) é mantida. Sem ranking.

## 5. Pontos de extensão (para o Codex não precisar mexer na Store)

**`Store.ext(nome)`** devolve um objeto persistente e só seu, em `D.ext[nome]` (nome em minúsculas com hífen). Altere à vontade e chame `Store.save()`.

```js
const cad = Store.ext('caderno-erros');   // { } na primeira vez
cad.notas = cad.notas || {};
cad.notas[qid] = 'confundi mitose com meiose';
Store.save();
```

Nomes reservados (um por funcionalidade do Codex): `caderno-erros`, `revisao-espacada`, `confianca`, `mapa-dominio`, `plano-estudos`, `analise`, `foco`, `ux`. Claude não lê nem escreve neles.

**`extra` na tentativa.** O que pertence a uma resposta específica vai em `Store.answer(q, pick, { sid, extra: { confianca: 'chute' | 'duvida' | 'certeza' } })`. O objeto é copiado para `tentativa.extra`. Chaves de `extra` são do Codex; as de Claude (se houver) começam com `_`.

**`D.srs` é do Claude** (a revisão atual depende dele). A revisão espaçada avançada do Codex guarda o próprio agendamento em `Store.ext('revisao-espacada')` e lê `D.srs` só como ponto de partida.

**Nova página sem editar o roteador:** registre `Pages.<rota> = { rota: true, title, html(), mount(root, ctx) }` num arquivo novo carregado antes de `js/nucleo/app.js`. `#/<rota>` passa a funcionar. Para aparecer no menu é preciso adicionar a entrada em `NAV` (`base.js`), que é arquivo compartilhado (§7).

**Módulos compartilhados (`window.Z`).** Cada arquivo de `js/` pega o que precisa com `const { … } = Z;` e publica o que cria com `Object.assign(Z, { … })`. Um nome só pode ser publicado por **um** arquivo (`npm run modulos` confere). Funcionalidades novas publicam com prefixo do arquivo se houver risco de colisão.

## 6. Versionamento e migração

- `D.v` só muda com migração escrita pelo **Claude**, em `store.js`, testada contra dados antigos (o teste "Extra migração" em `testes/fluxos.js`).
- Campos novos opcionais (como `ext`, `extra`) **não** mudam `v`: quem lê trata a ausência.
- Nunca remova nem renomeie um campo existente sem migração.
- `Store.CONTRATO` sobe quando a API pública da §4 muda de forma incompatível. Adição não sobe.
- Contas e sincronização (C1/C2, feitas): o mesmo `D` vai para a tabela `public.progresso` do Supabase (`ferramentas/supabase/esquema.sql`), uma linha por aluno. A API da §4 e `Store.ext` continuam iguais. Com dois aparelhos, a área `ext` de cada funcionalidade fica inteira com a cópia gravada por último: se precisar juntar dados de aparelhos diferentes, guarde-os por item com data (ex.: `{ <qid>: { valor, em } }`).

## 7. Como mudar um arquivo compartilhado

1. PR (ou branch) pequena, só com a mudança compartilhada, com título começando por `[compartilhado]`.
2. Só **adicionar**: nova entrada, nova regra CSS, novo `<script>`. Não reordene nem reformate.
3. Anote em `TASKS.md` → "Mudanças compartilhadas".
4. Integra primeiro, e só depois as branches de funcionalidade que dependem dela.
