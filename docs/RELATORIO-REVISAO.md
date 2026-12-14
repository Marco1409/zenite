# Zênite — revisão estrutural (14/12/2026)

## 1. Problemas encontrados

- **Dados fictícios na tela.** No Início: "Hoje tem Biologia… Citologia?", o card "UFRGS 2024 Biologia · Citologia 12 de 25", "UFRGS 87% / PUCRS 81%" e "vale revisar Química Inorgânica". No Perfil: a faixa "PUCRS 2023 Química Inorgânica 58%", a lista "Revisar hoje" e as metas da semana ("138 / 200", "4 de 6 dias"). A página Revisão era toda inventada ("Citologia e organelas 25 erros"). Na entrada aparecia "2011 – 2026" e no `<meta>` "Questões de 2011 a 2026". Tudo vinha de `js/data.js`.
- **Contadores soltos.** XP, sequência, missões e "provas concluídas" eram números somados à parte, não calculados a partir das respostas. `answers` guardava só a última alternativa de cada questão, sem histórico, data, tempo ou origem.
- **Uma questão = uma resposta.** Refazer uma questão apagava a primeira tentativa, e a taxa misturava primeira tentativa com revisão.
- **Botões genéricos.** "Começar sessão", "Continuar estudando", "Revisar agora", "Revisar", "Treinar esses tópicos" e "Continuar" no Perfil só levavam para `#/questoes` com os filtros que já estavam lá.
- **Progresso das provas misturado.** Uma questão respondida no banco livre contava no progresso da prova.
- **Desempenho.** Não tinha filtro de período. A taxa usava a última resposta. "Melhor área" saía de uma questão só. Matérias sem dados mostravam 0%.
- **Tempo de estudo.** O tempo do caderno contava inatividade (só pausava com a aba escondida) e contaria em dobro com duas abas abertas.
- **Trocar o tema** perdia a alternativa marcada e ainda não confirmada.
- **Banco.** 188 rótulos de conteúdo, vários com o mesmo assunto ("Função quadrática" e "Funções quadráticas", "Clima" e "Climatologia", "Hidrostática" e "Hidrostática (pressão)"…).
- **Temas personalizados masculino e feminino.** Esses temas **não existem no código**. Só há tema claro e escuro (`data-theme`), um avatar e as ilustrações do estudante. Não havia nada a preservar.

## 2. Problemas corrigidos

- **Dados fictícios.** Todos foram removidos, e `js/data.js` foi apagado. Um usuário novo começa no nível 1, com 0 XP, 0 questões, 0 simulados, 0 provas, 0 minutos, sequência 0, nenhuma revisão e nenhuma conquista. Onde não há dado aparece "—" ou "Sem dados", nunca 0%.
- **Início.**
  - A recomendação é calculada do histórico, nesta ordem: o conteúdo mais fraco com 3 ou mais questões e menos de 60% de acerto; depois as erradas pendentes; depois a matéria menos percorrida.
  - O card "Continuar" mostra a sessão real onde a pessoa parou.
  - UFRGS e PUCRS aparecem com taxa e contagem, por exemplo "67% (20/30)".
- **Sessões.** Cada botão abre uma sessão com exatamente as questões dela. Os tipos são: banco livre, recomendada, revisão, prova, salvas e erradas.
  - Os filtros valem só no banco livre e não vazam para nenhuma outra sessão.
  - Uma sessão aberta nunca é substituída: ela é retomada.
  - Um seletor em Questões troca entre as sessões abertas. Também há "Banco livre" e "Encerrar sessão".
- **Respostas.** Só "Confirmar" registra uma tentativa. Cliques repetidos e Enter não duplicam. Ao confirmar, numa única operação:
  - a tentativa é gravada;
  - a resposta é corrigida;
  - o tempo ativo na questão é registrado;
  - o progresso da sessão avança;
  - o XP é concedido uma vez só;
  - a sequência é atualizada;
  - a questão entra ou sai da revisão;
  - missões e prova são conferidas.
- **Revisão.** Usa só dados reais:
  - Sem erros pendentes, mostra "Tudo em dia!" com o botão "Resolver questões".
  - Agrupa por conteúdo ou por disciplina. Ordena por mais erros, mais recentes, mais tentativas ou disciplina.
  - Cada linha mostra o status ("Pendente" ou "Em revisão").
  - Quando há menos questões que o planejado, a sessão diminui e avisa, por exemplo: "Eram 5 questões planejadas; só 2 estão esperando revisão aqui".
- **Desempenho.**
  - A taxa principal conta só a primeira tentativa de cada questão. "Revisões" é uma métrica separada. Em branco no simulado não conta como erro.
  - Filtros de período: Hoje, 7, 30 e 90 dias, Este ano, Todo o histórico e Personalizado. Eles combinam com o filtro de vestibular.
  - Todas as 11 disciplinas aparecem, sempre com o tamanho da amostra, no formato "70% (7/10)".
  - "Amostra insuficiente" aparece abaixo de 5 questões. O aviso "amostra pequena" aparece abaixo de 10.
  - Também mostra a evolução diária, o tempo médio, os erros corrigidos, os erros pendentes e UFRGS × PUCRS por matéria com contagem.
  - "Treinar" abre uma sessão só daquele conteúdo.
- **Perfil.**
  - A faixa "Em andamento" e a lista "Revisar hoje" são reais.
  - As metas da semana vão de segunda a domingo. Há também um histórico das 3 semanas anteriores.
  - As conquistas são calculadas do histórico.
  - A regra de XP diz que cada questão rende XP uma vez só.
- **Provas.** A tabela separa o ano do vestibular (ingresso) da data de aplicação, por exemplo "2027 · aplicada em dez/2026". O progresso de uma prova conta só o que foi respondido dentro dela. "Começar", "Continuar prova" e "Refazer" abrem a sessão da prova.
- **Simulado.**
  - O tempo só conta com atividade real, e há botão de pausa.
  - Marcar uma alternativa não cria tentativa.
  - Na entrega, cada marcação vira uma tentativa e as questões em branco ficam registradas à parte.
  - "Refazer" guarda o resultado anterior no histórico.
  - O gabarito continua escondido até a entrega.
- **Tempo de estudo.** Conta só com a aba visível, sem pausa e com atividade nos últimos 5 minutos. Depois disso aparece "Ainda estudando?" e o tempo parado não conta. Só uma aba conta por vez.
- **Tema.** Trocar o tema mantém a questão, a alternativa marcada e o progresso.
- **Usabilidade.**
  - O texto branco sobre as nuvens do Início ganhou sombra e um véu escuro suave.
  - A grade de números agora mostra "Questão X de N", uma barra de progresso e "Ver todas as questões".
  - "275 de 295 questões disponíveis com os filtros atuais" vem acompanhado da explicação da língua estrangeira.
  - Os cortes de layout no iPhone (Início, Questões, Perfil) foram corrigidos.

## 3. Mudanças na arquitetura de dados

- **Uma camada só:** `js/store.js` (v3).
  - Os dados ficam em `localStorage` na chave `zenite:v3:<perfil>`. O cadastro de perfis fica em `zenite:perfis` (hoje existe o perfil `local`).
  - O que é gravado:
    - `attempts`: cada tentativa, nunca editada nem apagada. Campos: id, qid, sid, origem, at, day, ms, pick, gab, ok, first, prev, vest, prova, ano, mat, cont, sub, dif, lingua, legado.
    - `sessions`: tipo, chave, questões, questão atual, tentativas da sessão, alternativa marcada, tempo por questão e status.
    - `xp`: cada concessão com uma referência única (`q:<id>`, `missao:<id>:<dia>`, `seq:<dia>`, `prova:<id>`, `sim:<id>`).
    - `study`: segundos de estudo por dia.
    - `sims`, `saved` e `srs`.
- **Tudo o mais é derivado do histórico** e recalculado depois de cada mudança: nível, XP do dia, sequência e recorde, missões, metas da semana, conquistas, revisões pendentes, progresso de prova e taxas.
- **Dias** no fuso do aparelho, com padrão `America/Sao_Paulo`. As missões zeram à meia-noite e a meta da semana zera na segunda-feira. O histórico fica nas tentativas.
- **Repetição espaçada preparada.** `srs[qid] = {box, due, erros}` é atualizado em cada tentativa, mas ainda não filtra nada.
- **Migração segura de `zenite-v2`.**
  - As respostas antigas viram tentativas marcadas como `legado`.
  - XP, recorde, dias de sequência, salvas, língua, simulados e provas começadas são mantidos.
  - A chave antiga fica intacta, como cópia de segurança.
- **Sincronização entre abas:** os dados que outra aba salva são recarregados sem recarregar a página.
- **Se o navegador não deixar salvar**, um aviso fica na tela.
- **`js/bank.js`** agrupa conteúdos equivalentes (82 regras; o rótulo original fica em `q.sub`), conta o banco e faz a auditoria em `ZBank.info`.

## 4. Testes executados e resultados

Os testes rodaram de verdade com Playwright (Chromium), cada contexto com `localStorage` próprio e isolado: **59 verificações, 59 passaram e nenhum erro de console**.

| Teste | Resultado |
|---|---|
| 1 Usuário novo (Início, Perfil, Revisão, Desempenho, Provas zerados; "—" onde não há dado) | passou |
| 2 Primeiro acerto: tentativa completa, +5 XP, "100% · amostra pequena", sequência 1 dia | passou |
| 3 Segundo erro: 50% (1/2), questão aparece na Revisão | passou |
| 4 Revisar o erro: duas tentativas guardadas, +10 XP, taxa principal fica 50%, revisões 100% | passou |
| 5 Citologia: a revisão e o "Treinar" do Desempenho abrem só Citologia; aviso de sessão menor | passou |
| 6 Biologia → Química: nada de Biologia nem filtro herdado; a sessão de Biologia segue aberta | passou |
| 7 Persistência depois de recarregar | passou |
| 8 Mesmos números em Início, Perfil e Desempenho; XP e missões coerentes | passou |
| 9 Seis cliques + Enter = uma tentativa e um XP | passou |
| 10 Trocar o tema mantém questão, alternativa marcada e progresso | passou |
| 11 "Continuar estudando" volta à questão exata, com filtro e respostas | passou |
| 12 Prova independente do banco livre e do simulado; gabarito escondido até a entrega; brancos fora das tentativas | passou |
| Extra: migração do formato antigo | passou |
| Extra: duas abas (sincronização; tempo não dobra) | passou |
| Extra: inatividade abre "Ainda estudando?" e para o tempo | passou |

Também foi conferido que não há rolagem lateral em iPhone 13, iPad e desktop 1440 px em todas as páginas.

O teste de migração **achou um bug real**: quem tinha dados no formato antigo teria o site travado ao abrir. Foi corrigido antes do commit, e a migração agora também tem uma proteção contra falhas.

## 5. Limitações que continuam

- **Tudo fica salvo só neste navegador** (`localStorage`), inclusive no Claude Artifacts. Não há login, nuvem nem sincronização entre aparelhos. Limpar os dados do navegador apaga o progresso. O suporte a perfis existe só por dentro, sem tela para trocar de perfil.
- Respostas antigas não tinham data. Ficaram no último dia registrado e são indicadas no Desempenho como vindas da versão anterior.
- Duas abas mexendo ao mesmo tempo: a última que salva vale. A outra aba recarrega os dados, mas segundos de estudo ainda não salvos podem se perder.
- A repetição espaçada está guardada, mas ainda não decide a ordem da revisão.

## 6. Problemas do banco de questões

A auditoria em `ZBank.info` foi rodada.

- **Sem problemas encontrados:** ids repetidos, questões duplicadas, alternativas vazias, gabaritos inválidos, textos de apoio faltando, enunciados vazios, lacunas na numeração. As 56 imagens existem.
- **Totais:** 295 questões, 160 PUCRS e 135 UFRGS. As provas da PUCRS têm 4 alternativas (A–D), as da UFRGS têm 5.
- **Anuladas:** 3, todas na PUCRS 2026 (`en4`, `33`, `43`), que contam como acerto.
- **Textos compartilhados:** 20 textos servem a mais de uma questão.
- **Vestibulares no banco:** só 2026 e 2027 (aplicados em 2025 e 2026). Não há provas de 2011 a 2025; nada foi inventado para preencher.
- **UFRGS 2027, 2º dia:** só o caderno de **alemão** foi transcrito. Quem escolhe espanhol ou inglês faz essa prova com alemão, e o site explica isso.
- **Gabarito da UFRGS 2027:** ainda é o do Zênite. O site da UFRGS está bloqueado na rede deste ambiente, então não deu para conferir o oficial.
- **Conteúdos:** 188 rótulos viraram 122. Equivalentes e subtemas foram agrupados (por exemplo, "Física moderna" reúne Radioatividade e Radiação de corpo negro), e o rótulo original aparece como subconteúdo. A lista completa está em `js/bank.js`. Nenhum enunciado, alternativa ou gabarito foi alterado: `provas/` não mudou neste commit.

## 7. Requisitos para o futuro

- **Login e sincronização em nuvem** precisam de um servidor ou banco de dados. A estrutura de perfis e as tentativas com id estável já estão prontas para isso.
- **Tela para criar e trocar perfil.**
- **Gabarito oficial da UFRGS 2027** e cadernos de espanhol e inglês do 2º dia.
- **Provas de outros anos**, transcritas do PDF original com as ferramentas de `ferramentas/provas`.
- **Ligar a repetição espaçada** à ordem da revisão (`srs.due`).
- **Exportar e importar o progresso** (JSON) como cópia de segurança enquanto não houver nuvem.
