# Zênite · revisão das 14 prioridades

A comparação usa a branch de estudo, que reunia X1 a X8 no commit `ef7d107`. A versão de referência do site pode ser diferente na branch principal ou na hospedagem. A coluna atual considera a integração de contas, sincronização e simulados de `main-xuyfik` com os recursos de `codex/estudo`.

Contei cada uma das 14 prioridades uma vez. “Implementada” indica que o fluxo central pode ser usado de ponta a ponta. “Parcial” indica falta de cobertura, dados, critérios ou integração. Os exemplos numéricos da avaliação não entram nas estatísticas.

**Antes** havia 2 implementadas, 8 parciais e 4 ausentes. **Agora** há 10 implementadas e 4 parciais.

| Prioridade | Antes | Agora | Como usar e o que foi conferido |
|---|---|---|---|
| 1. Estatísticas e navegação | Implementada | Implementada | Início, Perfil e Desempenho usam o histórico do perfil. Uma recomendação abre a sessão do assunto indicado. |
| 2. Salvamento e perfis | Parcial | Implementada | Perfil → Conta e sincronização. Perfis locais, backup e conta Supabase. Os testes usam um servidor simulado. O funcionamento em produção depende da configuração do serviço. |
| 3. Ampliar e validar o acervo | Parcial | Parcial | Há 280 itens locais e 15 posições de Inglês da UFRGS com leitura em PDF externo. A auditoria local e o teste do suplemento são separados. O número de edições continua pequeno. |
| 4. Caderno de erros | Parcial | Implementada | Depois do erro, escolhe um dos sete motivos e anota o que revisar. Revisão → Caderno mostra totais e proporções por tentativa. As fichas agrupam por questão e mostram a classificação mais recente. |
| 5. Revisão espaçada | Parcial | Implementada | Início → Revisões de hoje. Depois da correção, os marcos são 1, 3, 7, 15, 30 e 60 dias. Erros reiniciam o ciclo e a confiança influencia o intervalo. A variação usa outra questão inédita do mesmo conteúdo quando disponível. |
| 6. Resoluções comentadas | Ausente | Parcial | As questões 31 a 50 da PUCRS Verão 2027 têm dicas e explicações de IA, com passos, atalho, justificativas por alternativa e versão simplificada. Aguardam revisão editorial. As demais têm gabarito, ferramentas de estudo e orientação geral. |
| 7. Grau de confiança | Implementada | Implementada | Antes de confirmar, escolhe chute, dúvida ou certeza. Desempenho compara as taxas e aponta os erros com certeza. |
| 8. Foco e resolução | Parcial | Implementada | Questões → Modo de resolução e ferramentas. Aprendizado, treinamento e vestibular. Cronômetro, risco, grifos reversíveis, atalhos, histórico, favoritos, notas, ocultação de pistas e tela cheia quando aceita pelo navegador. A calculadora fica no aprendizado livre. O rascunho fica desativado a pedido do usuário. |
| 9. Mapa de domínio | Parcial | Implementada | Desempenho → Mapa. Abre uma disciplina e um conteúdo para consultar subtemas catalogados, volume, taxa, última revisão, evolução e treino. O nível exige pelo menos três primeiras tentativas. |
| 10. Plano de estudos | Parcial | Implementada | Início → Plano. Define prova, data, tempo e dias. A ordem considera agenda, recência, domínio, incidência, peso e erros recentes. A reorganização desconta o tempo das respostas do dia. |
| 11. Rumo à aprovação | Ausente | Parcial | Início, Perfil ou Desempenho → Rumo à aprovação. Metas de treino, incidência e simulador para as edições documentadas abaixo. Não estima vagas nem probabilidade de aprovação. |
| 12. Flashcards | Ausente | Implementada | Revisão → Flashcards. Erros, dúvidas e chutes geram cartões com agenda própria. A autoavaliação não registra acertos no banco. |
| 13. Ranking privado e duelos | Ausente | Parcial | Perfil → Desafio da semana. Mesmo conjunto de dez questões por semana, apelidos, grupo, meta compartilhada e troca manual de códigos. O placar é declaratório, sem autenticação entre amigos ou atualização em tempo real. |
| 14. Animações e personalização | Parcial | Implementada | Perfil → Trocar avatar e alternar tema. Calendário de 12 semanas, animação de cartões, avatares por nível e conquistas por matéria. |

## Os oito problemas de navegação

Sete já tinham correção na versão de estudo. A recomendação respeitava o conteúdo, os erros vinham das respostas, a sessão e as metas do perfil eram reais, os botões de revisão carregavam o recorte correto, a capa calculava os anos e a grade de questões começava recolhida. O oitavo, Inglês da UFRGS, agora tem cartão completo de 60 questões e leitura das questões de Inglês pela internet.

O [caderno de Inglês](https://cliquevestibular.com.br/wp-content/uploads/2026/11/Prova_Ingles_VestibularUFRGS_2027.pdf#page=8) abre em outra aba. As letras de 16 a 30 foram consultadas no [gabarito publicado pelo Clique Vestibular](https://cliquevestibular.com.br/gabaritos/ufrgs-divulga-gabarito-preliminar-provas-objetivas-vestibular-2027/). São identificadas como referência. Os IDs de Alemão não são reutilizados. O suplemento se desativa quando o intervalo pendente deixa de ser 16 a 30.

## Critérios e limites

- [PUCRS Medicina, Verão 2027, manual p. 26](https://hmg-portal.pucrs.br/wp-content/uploads/2026/09/2026_09_24-vestibular_verao_2027-00-oc_01-medicina-prova_5_dez-manual_do_candidato.pdf#page=26) usa média aritmética ponderada dos escores padronizados por área, incluindo Redação.
- [UFRGS 2027, edital 16/2026, item 7.2.1 e anexo I](https://www.prouni.pro.br/wp-content/uploads/2026/08/Edital-COPERSE-n.-16-2026-Vestibular-UFRGS-2027.pdf#page=64) usa a média harmônica ponderada dos nove escores, com Português e Redação combinados.
- [UFCSPA, termo do SiSU 2024, curso 16236](https://ufcspa.edu.br/documentos/graduacao/SISU/termo_adesao_2024.pdf) é uma referência histórica com cinco pesos iguais e mínimo de 500. Não extrapolar para outra edição.
- A nota usa escores informados pelo aluno. O painel de acertos é uma meta pessoal. A incidência considera as provas disponíveis, a língua escolhida e as questões válidas. Regras eliminatórias completas, notas de corte e classificação ficam fora do cálculo.
- O XP dos desafios tem limites semanais e é separado do XP permanente. O duelo usa a primeira rodada da seleção semanal. O botão de relato de gabarito abre um rascunho de issue pública e exige envio manual.
- Os testes de interface usam perfis isolados do Playwright. A verificação do caderno confere os links, as posições e a correção local. A disponibilidade do PDF depende do site de origem.
