# Mapeamento de arquivos — web / flutter / shared

Este documento lista as pastas e arquivos principais do projeto e uma recomendação de destino
(Web = portal do parceiro; Flutter = app cliente; Shared = infra, contratos, types, funções server).

OBS: Este é um mapeamento inicial automático/manual — revise e ajuste conforme necessidades de UX.

## Regras de mapeamento
- Web: dashboards, configurações, relatórios, ferramentas administrativas, rotas /partner
- Flutter: telas móveis, navegação mobile, pickers, UX de consumo (busca, reservas, mapas)
- Shared: tipagens, migrations, Edge Functions, lógicas sensíveis (pagamentos, notificações)

---

## Estrutura geral (resumo)

- `src/layout/`
  - Partner* (PartnerAppShell.tsx, PartnerSidebar.tsx, PartnerMobileHeader.tsx, PartnerBottomNavigationBar.tsx) -> Web
  - ClientMobileHeader.tsx, ClientBottomNavigationBar.tsx -> Flutter (reimplementar widgets)
  - SmartShell.tsx -> Shared (documentar rotas)

- `src/modals/` -> Shared (especificar comportamento); modais específicos de parceiro ficam em Web

- `src/reservation/` (DateTimePicker.tsx, GuestSelector.tsx) -> Flutter (UI móvel)

- `src/reviews/` (ReviewCard.tsx, ReviewList.tsx, ReviewStats.tsx) -> Flutter (consumo) + Shared (APIs/types)

- `src/search/` (DistanceFilter.tsx, PriceRangeFilter.tsx, RatingFilter.tsx) -> Flutter + Shared (lógica de filtro)

- `src/social/` (PostCard.tsx, CommentItem.tsx) -> Flutter (feed) + Shared (posts API, types)

- `src/shared/MapComponent.tsx` -> Flutter (usar equivalente no Flutter) + Shared (spec de markers/geo)

- `src/ui/` (avatar.tsx, button.tsx, card.tsx, input.tsx, label.tsx, scroll-area.tsx, toast.tsx)
  -> Flutter: reimplementar componentes como widgets. Shared: extrair design tokens (cores, espaçamentos)

- `src/contexts/` (AppContext.tsx, PartnerContext.tsx, DatabaseContext.tsx, etc.)
  -> Shared: documentar shape (métodos usados) e transformar chamadas para Edge Functions / Supabase SDK

- `src/lib/` (chatApi.ts, database.ts, utils.ts, supabase/*)
  -> Shared: mover apenas contratos e helpers seguros; cliente Flutter usará `supabase_flutter` e endpoints para operações que exigem service_role

- `src/pages/` (HomeRedirector.tsx, auth/*, partner/*)
  - auth/* (Register.tsx, Login.tsx, ForgotPassword.tsx) -> Shared (Flows) + Flutter (equivalentes)
  - partner pages -> Web
  - user-facing pages -> Flutter (consumo) + Shared (APIs)

## Arquivos-chave mapeados (exemplos)

- `src/pages/HomeRedirector.tsx` -> Shared (lógica de redirect baseada em `accountType`)
- `src/pages/auth/Register.tsx` -> Shared (manter fluxo de registro; para Flutter criar tela equivalente)
- `src/lib/supabase/supabaseClient.ts` -> Shared (mover configuração para infra; não expor service_role)
- `src/types/index.ts` -> Shared (exportar JSON Schema/TS types para Flutter)

## Prioridade de migração (sugestão)
1. Extrair e versionar schema do banco (migrations em `supabase/migrations/`) — crítico
2. Implementar Edge Functions para notificações, transferências e Stripe webhooks — crítico
3. Gerar documentação de API/contratos (`docs/API_SPEC.md`) para o time Flutter
4. Migrar telas críticas do cliente (busca, detalhes do estabelecimento, reservas, reviews)
5. Mover partner portal para `apps/partner-web` (refactor de rotas e layouts)

---

## Notas finais
- Para cada componente UI em `src/ui/`: gere um design spec (tokens, spacing, tipografia) que será a base para os widgets Flutter.
- Para cada Context que acessa DB: documentar métodos públicos e criar endpoints (Edge Functions) quando a operação exige service_role.
- Centralizar tipagens em `shared/types/` e publicar um JSON Schema / pacote que o app Flutter possa consumir.

Se quiser, posso agora gerar o mapeamento arquivo-a-arquivo (CSV/Markdown) listando todos os arquivos em `src/` e atribuindo destino automaticamente — isso facilita a execução prática.
