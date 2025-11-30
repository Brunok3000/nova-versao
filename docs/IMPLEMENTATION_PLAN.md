# Plano de Implementação — Backend Supabase e Separação de Projetos

Data: 30 de novembro de 2025

Este documento resume tudo o que concordamos e fornece um passo-a-passo completo para você criar o backend no Supabase, configurar push via Firebase (FCM), preparar Stripe para monetização e organizar o repositório em duas pastas (`apps/partner-web` e `apps/client-flutter`) com um `shared/` central.

Leia com atenção e siga os passos na ordem indicada. Eu já adicionei migrations iniciais e esboços de Edge Functions em `supabase/` neste repositório; abaixo explico como usá-los.

## Resumo do que combinamos (recapitulando)
- Manter contas separadas: usuários (consumidores) e parceiros (estabelecimentos) são contas distintas.
- Cada parceiro possui uma `business` (página pública) na rede social do app: posts, seguidores, catálogo, reviews.
- Suporte a administradores: `business_admins` + convites (`admin_invitations`) para delegação.
- Modelo de monetização: `services`, `plans`, `plan_services`, `business_service_flags` e `business_subscriptions` (integração com Stripe).
- Transferência de propriedade: `transfer_requests` + `business_ownership_history` para venda/transferência segura.
- Notificações push: guardar tokens em `push_tokens` e enviar FCM via Edge Functions (Supabase) usando Firebase Admin (service account) — SERVICE_ROLE_KEY do Supabase NUNCA no cliente.
- Separar código em duas pastas no repositório: `apps/partner-web` (portal) e `apps/client-flutter` (esqueleto / instruções), além de `shared/` para tipos e migrations.

## Artefatos já adicionados ao repositório
- `supabase/migrations/001_initial_businesses.sql` — migrations iniciais (businesses, posts, followers, services, plans, flags, push_tokens, notifications, sync_events).
- `supabase/functions/create-business/index.ts` — esqueleto de Edge Function (criar business).
- `supabase/functions/invite-admin/index.ts` — esqueleto de Edge Function (convidar admin).
- `docs/ARCHITECTURE/FILE_MAP.md` — mapeamento inicial web / flutter / shared.

## Passo-a-passo para criar o backend no Supabase

1) Criar projeto Supabase

  a. Acesse https://app.supabase.com e crie um novo projeto. Guarde:
     - SUPABASE_URL
     - SUPABASE_ANON_KEY (apenas para clientes)
     - SUPABASE_SERVICE_ROLE_KEY (guarde em local seguro, **não** commit)

  b. Ative extensões necessárias (pgcrypto já criada na migration; Supabase geralmente permite).

2) Instalar Supabase CLI (local)

  No PowerShell (Windows):

  ```powershell
  npm install -g supabase
  # ou use choco/scoop se preferir
  supabase login
  ```

3) Inicializar supabase/validar migrations

  - Coloque as migrations do repositório em `supabase/migrations/` (já estão).
  - Para rodar localmente (ou aplicar no seu projeto remoto), use:

  ```powershell
  # conecta ao projeto remoto (defina SUPABASE_URL e SERVICE_ROLE em variáveis de ambiente ou use 'supabase link')
  supabase link --project-ref <your-project-ref>
  supabase db push --file supabase/migrations/001_initial_businesses.sql
  supabase db push --file supabase/migrations/002_rls_policies.sql
  ```

  Observação: dependendo da versão do CLI, o comando pode ser `supabase db push` ou `supabase migrations apply`. Consulte `supabase --help`.

4) Configurar Row Level Security (RLS)

  - Eu adicionei um arquivo `supabase/migrations/002_rls_policies.sql` com políticas básicas. Aplique-o após a migration inicial.
  - Revise políticas antes de aplicar em produção; políticas devem ser testadas com contas de teste.

5) Configurar Firebase (FCM) para envio de push

  a. No console do Firebase: crie um projeto (ou use um já existente).
  b. No menu de configurações do projeto → Contas de serviço, gere um JSON de service account (não commitá-lo).
  c. No Supabase (Edge Functions), você colocará o conteúdo do JSON como uma variável de ambiente segura (ou use secret manager): `FIREBASE_SERVICE_ACCOUNT` (pode ser o JSON stringificado) — a Edge Function irá inicializar o Firebase Admin a partir dela.

6) Deploy das Edge Functions

  - As Edge Functions que criei são esboços. Para fazer deploy real:

  ```powershell
  supabase functions deploy create-business --project-ref <proj>
  supabase functions deploy invite-admin --project-ref <proj>
  ```

  - Antes de deploy, edite os arquivos em `supabase/functions/*` para usar o client do Supabase e as variáveis de ambiente (SERVICE_ROLE_KEY) e para inicializar o Firebase Admin usando `FIREBASE_SERVICE_ACCOUNT`.

7) Configurar Stripe (monetização)

  - Crie conta Stripe e defina seus Price IDs.
  - No Supabase, use variáveis de ambiente: `STRIPE_SECRET_KEY` e `STRIPE_WEBHOOK_SECRET`.
  - Crie planos (`plans`) no banco e armazene `stripe_price_id` em `plans.metadata`.
  - Implemente Edge Function `/stripe-webhook` para processar eventos `invoice.payment_succeeded`, `customer.subscription.updated` etc., e atualizar `business_subscriptions`.

8) Testes básicos

  - Crie usuários de teste (consumidor, parceiro) e negócios de teste.
  - Teste RLS: verifique operações permitidas e negadas para cada role.
  - Teste fluxo de convite de admin e aceitação.

## Como reorganizar o repositório (passos sugeridos)

Você pediu que tudo fique organizado em pastas separadas na raiz. Recomendo a estrutura abaixo:

```
apps/
  partner-web/     # código React/Vite (o que hoje está em src/)
  client-flutter/   # novo projeto Flutter (pode ficar vazio inicialmente com README)
shared/
  types/            # tipos, JSON Schema, contratos que o flutter consumirá
supabase/
  migrations/
  functions/
docs/
```

Passos práticos (sugerido, você pode executar localmente):

```powershell
# 1. Criar pastas
mkdir apps\partner-web; mkdir apps\client-flutter; mkdir shared\types

# 2. Mover código web atual para apps/partner-web
# (faça isto com git mv para preservar histórico)
git mv src apps/partner-web/src
# mover arquivos de config (vite, tsconfig) se necessário
git mv index.html apps/partner-web/index.html
# ajuste package.json scripts se este repo for só para web

# 3. Criar placeholder para Flutter
cd apps\client-flutter
flutter create .
# ou apenas criar README se não for criar agora
```

Notas:
- Antes de mover, reveja import aliases (por ex. `@contexts/...`) e ajuste `tsconfig` caminhos em `apps/partner-web`.
- Se preferir, mantenha histórico criando uma nova branch e movendo com commits atômicos.

## O que eu já preparei para você no repositório
- Migrations iniciais em `supabase/migrations/001_initial_businesses.sql` (já commitadas).
- Esboços de Edge Functions em `supabase/functions/` (create-business, invite-admin).
- Arquivo `docs/ARCHITECTURE/FILE_MAP.md` com mapeamento inicial.

## Arquivos/variáveis de ambiente que você precisará configurar no Supabase/CI
- SUPABASE_SERVICE_ROLE_KEY (no ambiente do deploy/Edge Functions)
- FIREBASE_SERVICE_ACCOUNT (string JSON)
- STRIPE_SECRET_KEY
- STRIPE_WEBHOOK_SECRET
- OPTIONAL: SENTRY_DSN, ALGOLIA_API_KEY (se usar)

## Roteiro sugerido de entregas (mínimo viável)
1. Criar Supabase project e aplicar migrations + policies.
2. Configurar Firebase FCM e colocar service account no ambiente.
3. Implementar Edge Function `send_notification` que usa `push_tokens` para enviar FCM.
4. Mover web code para `apps/partner-web` e ajustar imports/paths.
5. Criar projeto Flutter em `apps/client-flutter` e implementar telas críticas: lista de negócios, detalhes, reserva e reviews.
6. Implementar Stripe + Edge Functions para assinaturas/planos.

## Como eu posso continuar te ajudando (opções)
- Posso gerar as policies RLS mais detalhadas e commitar (já adicionei um arquivo de policies).
- Posso transformar o projeto atual movendo arquivos para `apps/partner-web` num commit (faço via git mv). Preciso da sua confirmação para mover.
- Posso implementar o `send_notification` Edge Function que cria e envia mensagens via Firebase Admin (vou deixar variáveis de ambiente para a service account). Isto requer que você crie o projeto Firebase e me forneça o nome da variável de ambiente que vai usar.

---

Se estiver de acordo, diga:
- "Criar Supabase agora" — e eu te passo os comandos exatos e o que colar no Console do Supabase.
- "Mover web para apps/partner-web" — e eu faço o git mv e ajusto os caminhos/tsconfig.
- "Gerar send_notification" — e eu adiciono a Edge Function esqueleto para envio de FCM.

Ou peça que eu faça tudo de uma vez. Eu vou atualizando a todo-list conforme avançamos.
