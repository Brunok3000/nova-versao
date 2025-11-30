# Supabase Setup & Migrations

Este documento orienta como linkar seu projeto Supabase local e aplicar as migrations.

## Dados do seu projeto Supabase (já criado)

```
Project Ref: tsawlcecoltjepvpgyao
URL: https://tsawlcecoltjepvpgyao.supabase.co
ANON KEY: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRzYXdsY2Vjb2x0amVwdnBneWFvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ0NzI0ODMsImV4cCI6MjA4MDA0ODQ4M30.xyWgH_qBMfEFHKCBRT1FEObWBj1QzfdXurp3F9WwVhM
DB Password: Mortadela1@
Access Token: sbp_a2a1afebcc453257a45363ccd191b2c4bab25195
```

## Passo 1: Instalar Supabase CLI

No PowerShell:

```powershell
npm install -g supabase
supabase login
```

Quando pedir access token, cole: `sbp_a2a1afebcc453257a45363ccd191b2c4bab25195`

## Passo 2: Linkar ao seu projeto remoto

```powershell
cd c:\Users\Bruno\Desktop\app01
supabase link --project-ref tsawlcecoltjepvpgyao
```

Quando pedir a senha do banco: `Mortadela1@`

## Passo 3: Aplicar migrations

```powershell
# Aplicar migration de tabelas iniciais
supabase db push

# Alternativamente, se quiser aplicar arquivo-a-arquivo
supabase db push --file supabase/migrations/001_initial_businesses.sql
supabase db push --file supabase/migrations/002_rls_policies.sql
```

## Verificar resultado

Acesse o painel do Supabase: https://app.supabase.com/projects

- Você deve ver as tabelas: `businesses`, `posts`, `followers`, `services`, `plans`, `push_tokens`, `notifications`, `sync_events` etc.
- As policies RLS devem estar aplicadas.

## Variáveis de ambiente para Edge Functions

As Edge Functions usam variáveis de ambiente para acessar credenciais. Configure no painel do Supabase (Project Settings → Functions → Environment Variables):

1. **SUPABASE_SERVICE_ROLE_KEY** — Chave de serviço (guarde com segurança)
2. **FIREBASE_SERVICE_ACCOUNT** — JSON stringificado do service account do Firebase
3. **STRIPE_SECRET_KEY** — Chave secreta do Stripe (quando configurar)
4. **STRIPE_WEBHOOK_SECRET** — Webhook secret do Stripe

### Encontrar SERVICE_ROLE_KEY

1. Painel Supabase → Settings → API
2. Copie a chave "service_role" (longa, começa com `eyJ...`)
3. Adicione em Project Settings → Functions → Environment Variables como `SUPABASE_SERVICE_ROLE_KEY`

## Próximos passos

1. Testar RLS: criar usuários de teste e validar operações.
2. Implementar Edge Functions para criar business, convidar admin, enviar notificações FCM.
3. Integrar Supabase no frontend React (já existe `src/lib/supabase/supabaseClient.ts`).
4. Preparar Flutter para consumir APIs.

## Troubleshooting

- **Erro: "Project not found"** → Verifique que `project-ref` está correto (tsawlcecoltjepvpgyao).
- **Erro: "Invalid password"** → Senha do banco é `Mortadela1@`.
- **Erro ao aplicar migration** → Revise o SQL em `supabase/migrations/` para sintaxe válida.
- **RLS bloqueando select** → Confirme que policies foram aplicadas corretamente (migrations/002_rls_policies.sql).

## Referência

- Docs Supabase CLI: https://supabase.com/docs/reference/cli
- Docs RLS: https://supabase.com/docs/guides/auth/row-level-security
- Docs Edge Functions: https://supabase.com/docs/guides/functions
