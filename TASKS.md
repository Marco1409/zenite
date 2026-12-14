# TASKS.md: divisão de trabalho entre Claude Code e Codex

Regras curtas (as longas estão em `AGENTS.md` §8 e `docs/CONTRATOS.md`):

- Cada tarefa tem **uma branch** e, de preferência, **uma worktree** própria. Os nomes estão abaixo.
- Cada agente mexe **só nos arquivos que são dele** (`docs/CONTRATOS.md` §1). Arquivo compartilhado: só adição, em mudança separada, anotada no fim deste arquivo.
- Nenhum dos dois sobrescreve o trabalho do outro. Se houver conflito, **pare e anote aqui**.
- Integração em `main` só com `npm test` verde, por PR revisada.
- Ao começar uma tarefa, marque `[~]` e o nome da branch. Ao integrar, marque `[x]`.

Legenda: `[ ]` a fazer · `[~]` em andamento · `[x]` integrada

---

## Fase 0: preparação (Claude Code), feita

- [x] Projeto modular em `app/` (componentes, páginas, estilos, serviços, banco, dados), sem mudar o comportamento. O DOM das 9 páginas é idêntico ao da v2.
- [x] Testes no repositório (`testes/`): módulos, auditoria do banco, 59 fluxos, responsivo.
- [x] Servidor local sem dependências e `Abrir-Zenite.command`.
- [x] Contratos de dados (`docs/CONTRATOS.md`), `Store.ext()`, `extra` nas tentativas, rotas registráveis (`rota: true`).
- [x] `AGENTS.md`, `TASKS.md`, `CLAUDE.md`.

---

## CLAUDE CODE: dados, contas, banco e provas

Arquivos principais: `app/js/dados/*`, `app/js/servicos/sessoes.js`, `app/provas/**`, `ferramentas/**`, `app/js/paginas/{provas,simulados,caderno}.js` e seus CSS.

| # | Tarefa | Branch | Entrega | Depende de |
|---|---|---|---|---|
| C1 [x] | **Contas individuais e autenticação** | `claude/contas` (feita em `main-xuyfik`) | Login (e-mail/senha ou link mágico), vários perfis por navegador usando o registro `zenite:perfis` já existente, tela de conta. Sem conta, continua funcionando como hoje (perfil `local`). | — |
| C2 [x] | **Persistência e sincronização** | `claude/sincronizacao` (feita em `main-xuyfik`) | Backend (a decidir com o Marco: Supabase/Firebase/próprio) guardando o documento `D`. Sincronização entre aparelhos com mesclagem por tentativa (`attempts` só cresce, então a união por `id` resolve) e por `ref` de XP. Exportar e importar o backup em JSON. A API da Store não muda. | C1 |
| C3 | **Ampliação do banco de questões** | `claude/banco-<prova>` (uma por prova) | Novas provas reais (UFRGS 2026, PUCRS Inverno, anos anteriores), cada uma com JSON, figuras, PDF e gabarito oficial. `auditoria.js` limpo. | C4 ajuda |
| C4 [x] | **Importação e validação de provas** | `claude/importacao` (feita em `main-xuyfik`) | Ferramentas de `ferramentas/provas/` num fluxo único e documentado. Validação de esquema do JSON (campos do contrato §2), checagem de gabarito oficial contra o PDF de gabarito e relatório de diferenças. | — |
| C5 [x] | **Simulados e provas anteriores** | `claude/simulados` | Simulado montado (por matéria, por tamanho, misto UFRGS/PUCRS), tempo oficial por prova, folha de respostas, histórico de tentativas de cada prova, provas anteriores navegáveis por ano. | C3 para mais provas |

## CODEX: estudo inteligente, análise e experiência

Arquivos principais: `app/js/servicos/desempenho.js`, `app/js/paginas/{questoes,desempenho,revisao,inicio,perfil}.js`, `app/css/paginas/` dessas páginas e arquivos novos em `app/js/recursos/` e `app/css/recursos/`.

Dados próprios **só** em `Store.ext('<nome>')` (nome reservado em cada linha abaixo) e em `extra` da tentativa. Não edite `store.js`. Se precisar de algo na Store, peça aqui na seção "Pedidos".

| # | Tarefa | Branch | `Store.ext` | Entrega |
|---|---|---|---|---|
| X1 | [~] **Grau de confiança nas respostas** | `codex/confianca` | `confianca` (preferências) | Antes de confirmar: "chutei · fiquei em dúvida · tenho certeza", gravado em `extra.confianca`. Mostra acerto por confiança (ex.: "certeza, mas errou" = ponto cego). |
| X2 | [~] **Caderno de erros inteligente** | `codex/caderno-erros` | `caderno-erros` | Erradas agrupadas por causa (conteúdo, distração, chute, tempo), nota do aluno por questão, filtro por matéria e prova, "refazer só estas" via `Sess`. |
| X3 | [~] **Revisão espaçada** | `codex/revisao-espacada` | `revisao-espacada` | Agenda própria (ex.: SM-2) que parte de `D.srs` e das tentativas. Fila do dia na Revisão. Não substitui `D.srs` (é do Claude). |
| X4 | [~] **Mapa de domínio dos conteúdos** | `codex/mapa-dominio` | `mapa-dominio` | Mapa matéria → conteúdo com nível de domínio (taxa de acerto na 1ª tentativa, volume, recência). Usa `Store.analyze` e `ZBank.info.porConteudo`. |
| X5 | [~] **Planejamento inteligente de estudos** | `codex/plano` | `plano-estudos` | Plano semanal a partir da data da prova (`ZBank.provas[].data`), do mapa de domínio e do tempo disponível. Abre sessões com `Sess`. |
| X6 | [~] **Análise avançada de desempenho** | `codex/analise` | `analise` | Evolução por conteúdo, tempo por questão vs. acerto, comparação UFRGS × PUCRS por área, tendências. Na página Desempenho. |
| X7 | [~] **Modo foco e ferramentas de resolução** | `codex/foco` | `foco` | Modo foco (esconde cabeçalho e distrações), cronômetro por questão, riscar alternativas, marcador no enunciado, rascunho. |
| X8 | [~] **Melhorias de UX** | `codex/ux-<tema>` | `ux` | Atalhos de teclado, acessibilidade (foco visível, leitores de tela), estados vazios, microcopy. Uma branch por tema. |

Ordem sugerida: X1 → X2 → X4 → X3 → X6 → X5 → X7, com X8 em paralelo. X1 vem primeiro porque X2, X4 e X6 usam a confiança.

---

## Ordem de integração e pontos de contato

1. Fase 0 (esta) entra em `main`.
2. C4 e X1 podem andar juntas: não tocam nos mesmos arquivos.
3. C1 e C2 mudam **onde** os dados ficam, não o formato. As tarefas do Codex não precisam esperar.
4. Se X7 precisar mudar `nucleo/app.js` (ex.: esconder o cabeçalho), faça a mudança compartilhada antes, em PR `[compartilhado]`.
5. Se C5 precisar de algo da página Questões (do Codex), peça aqui em vez de editar.

## Pedidos entre agentes

<!-- Formato: - [ ] (de → para) pedido · branch onde será feito -->
- [ ] (Claude → Codex) Em `paginas/questoes.js`, mostrar a origem da resposta por questão: usar `q.gabarito === 'oficial' || examOf(q.prova).gabarito === 'oficial'` em vez de só o da prova (linhas do feedback e do `.q-hint`). Hoje a UFRGS 2027 2º dia diz "gabarito do Zênite" mesmo nas 38 questões já oficiais. O caderno já faz isso (`gabTxt` em `caderno.js`). · `codex/ux-*`

- [ ] (Claude → Codex) Na página Perfil, um link para `#/conta` ("Conta e sincronização"), perto do nome. `Conta.conta()` diz se o perfil tem conta (`{ email }`) ou não. · `codex/ux-*`
- [ ] (Claude → Codex) Dados em `Store.ext` que mudam em dois aparelhos: com conta, a área inteira fica com a cópia gravada por último. Se quiser juntar, guarde por item com data (veja `docs/CONTRATOS.md` §6).

## Andamento do Claude Code

- 2026-12-14 · **C4 feita**: `validar.js`, `importar.js`, `gabarito.js`, `empacotar.js` (substitui o `pack.py`), gabaritos oficiais da PUCRS 2026 e 2027 guardados e conferidos (160/160), testes `validacao.js` e `importacao.js`. Os arquivos ficam só em `ferramentas/provas/`, `testes/` e `docs/`; nada de `app/js` nem das páginas do Codex foi tocado.
- 2026-12-14 · **C3 (parte)**: gabarito oficial da UFRGS 2027 aplicado. 1º dia completo (05 anulada); 2º dia parcial, 38/60 (14: A→C, 32 anulada); faltam Alemão 16–30 e Literatura 38–44. Suporte a gabarito parcial; a Store recorrige tentativas antigas quando o gabarito muda.
- 2026-12-14 · Corrigido erro no caderno ao sair da página antes das figuras carregarem; novo teste `navegacao.js` (todas as trocas rápidas de página).
- Decisão: **C1/C2 usam Supabase**.
- 2026-12-14 · **C5 feita**:
  - Simulados com as provas anteriores por ano, com filtro por vestibular e histórico de entregas (melhor nota, tempo, excesso).
  - **Simulado montado** escolhendo vestibular, matérias, todas/novas/erradas, tamanho e ritmo de tempo. O sorteio é equilibrado entre as matérias, a numeração vai de 01 em diante e cada questão mostra a prova de origem.
  - Limite de tempo no caderno, com contagem regressiva e o excesso anotado.
  - Comparação com a entrega anterior.
  - Teste `simulados.js`, com 23 verificações.
  - Duração oficial por prova: campo `duracao` (minutos) no JSON, que fica vazio até ser confirmada no edital.
- 2026-12-14 · **Alemão retirado** a pedido do Marco: UFRGS 2027 2º dia fica com 45 questões. As questões 16–30 estão em `pendente` até a prova de Inglês ser transcrita (falta o PDF). A Store limpa as sessões, simulados, salvas e revisão que apontavam para as questões retiradas; as tentativas ficam.
- 2026-12-14 · **C1 e C2 feitas** (Supabase):
  - Entrar com senha ou link no e-mail, criar conta, trocar senha, sair. Página `#/conta` (registrada com `rota: true`), no menu e no rodapé.
  - Perfis por navegador (`zenite:perfis`): cada conta tem o seu; perfis sem conta para quem divide o computador.
  - Sincronização com a tabela `public.progresso` (`ferramentas/supabase/`): `Store.mesclar` junta tentativas pelo id e XP pela ref; salvas com `savedOff`; sem internet tudo continua e sobe depois.
  - Cópia de segurança: baixar e restaurar (juntando) em JSON.
  - Teste `contas.js`, com 31 verificações e um Supabase de mentira.
- Próxima: **C3** (mais provas) quando chegarem os PDFs.

## Mudanças compartilhadas

<!-- Formato: - data · arquivo · o que foi adicionado · branch/PR -->
- 2026-12-14 · `app/js/dados/store.js` · `Store.ext()`, `Store.CONTRATO`, `extra` em `Store.answer` · fase 0
- 2026-12-14 · `app/js/nucleo/app.js` · rotas com `rota: true` são aceitas pelo roteador · fase 0
- 2026-12-14 · `app/js/nucleo/app.js` · abrir o site direto numa rota registrada (`rota: true`) travava o véu (faltava a animação de entrada); agora usa a do Início · C1
- 2026-12-14 · `app/js/nucleo/app.js` · entrada "Conta" no menu · C1
- 2026-12-14 · `app/js/componentes/base.js` · link "Entrar"/"Tua conta" no rodapé · C1
- 2026-12-14 · `app/js/componentes/base.js` · botão "Entrar" no cabeçalho, só para quem está sem conta (some abaixo de 1180 px; aí fica no menu) · C1
- 2026-12-14 · `app/index.html` · `dados/supabase.js`, `dados/nuvem.js`, `paginas/conta.js`, `css/paginas/conta.css` · C1

- 2026-12-14 · `TASKS.md` · Início da X1 em `codex/confianca` · `codex/registro-x1`
- 2026-12-14 · `app/index.html` e `TASKS.md` · Recursos de estudo de X2 a X8 e início das tarefas · `codex/recursos-estudo`

## Conflitos em aberto

- (nenhum)

## [~] Avaliação do Zênite · codex/estudo

- 2026-12-14 · [compartilhado] app/index.html inclui o suplemento de Inglês antes do catálogo e os novos módulos de estudo antes das páginas. A integração parte de 461fb80.
- Perfil com acesso à conta, gabarito por questão, revisão e planejamento, resolução guiada, metas, cartões e desafios privados. O ranking opcional pedido pelo usuário fica limitado ao grupo de participantes, sem página pública nem mudanças no XP da Store.
- O caderno externo de Inglês usa identificadores próprios para preservar as tentativas de Alemão. O suplemento é desativado quando o banco principal receber a transcrição.
