# Supabase: contas e sincronização do Zênite

O site fala direto com a API do Supabase (sem biblioteca), em `app/js/dados/supabase.js`.
O endereço do projeto e a chave **publishable** (pública) ficam no começo desse arquivo.
A chave pública pode ficar no código: quem protege os dados são as regras de segurança da tabela.

**Nunca** coloque no site a chave `service_role`/`secret` nem a senha do banco.

## Configuração (uma vez, no painel do Supabase)

1. **Tabela:** SQL Editor → New query → cole `esquema.sql` inteiro → Run.
2. **Endereço do site:** Authentication → URL Configuration.
   - *Site URL*: o endereço onde o Zênite abre. No Mac, com `Abrir-Zenite.command`, é `http://localhost:8765/app/`.
   - *Redirect URLs*: adicione o mesmo endereço (e o de qualquer outro lugar onde o site for publicado).
   Os links dos e-mails (confirmar conta, entrar sem senha) voltam para esse endereço.
3. (Opcional) Authentication → Emails: os textos dos e-mails podem ser traduzidos para o português.
   O servidor de e-mail grátis do Supabase manda poucos e-mails por hora; para muitos alunos, configure um SMTP próprio.

## Como funciona

- Sem conta, nada muda: o perfil `local` fica só no navegador.
- Ao entrar, a conta ganha um perfil próprio (`c-<id do usuário>`) no registro `zenite:perfis`.
  Se o aluno marcar "Levar o progresso deste perfil", as respostas do perfil de antes são juntadas à conta.
- `app/js/dados/nuvem.js` baixa a cópia da nuvem, junta com a local (`Store.mesclar`) e envia o resultado:
  ao abrir o site, 20 s depois de cada mudança, ao sair da aba e quando a internet volta.
- A junção nunca perde resposta: tentativas se juntam pelo `id` e o XP pela `ref`, então nada é pago duas vezes.
- Teste: `testes/contas.js` (usa um Supabase de mentira; não toca no projeto real).
