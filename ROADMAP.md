# 🗺️ Roadmap Completo - MEU AGITO

**Última Atualização:** 30/11/2025  
**Estratégia:** Upgrades paralelos → Flutter 100% → App Web → Backend Supabase

---

## 📋 Visão Geral

### Fases do Projeto

```
FASE 1: Upgrades Paralelos (2-3 semanas)
├── App Flutter: Estrutura base + features essenciais
└── App Web: Features pendentes do roadmap

FASE 2: Flutter 100% (6-8 semanas)
├── Todas as features implementadas
├── Testes completos
└── Pronto para lojas

FASE 3: App Web 100% (2-3 semanas)
├── Portal de parceiro completo
├── Todas as features administrativas
└── Pronto para deploy

FASE 4: Backend Supabase (3-4 semanas)
├── Schema completo
├── RLS Policies (segurança)
├── Edge Functions
├── Integração apps
└── Testes de segurança

FASE 5: Deploy e Produção (1-2 semanas)
├── Deploy apps
├── Configuração domínios
├── Monitoramento
└── Lançamento
```

**Tempo Total Estimado:** 14-20 semanas (~3.5-5 meses)

---

## 🎯 FASE 1: Upgrades Paralelos (2-3 semanas)

### Objetivo
Implementar features pendentes do GAP_ANALYSIS em ambos os apps simultaneamente, preparando terreno para desenvolvimento completo.

### App Flutter - Estrutura Base

**Semana 1-2:**
- [ ] Setup projeto Flutter completo
- [ ] Configurar dependências (Supabase, Provider, Go Router)
- [ ] Criar estrutura de pastas (screens, widgets, models, services, providers)
- [ ] Implementar navegação básica
- [ ] Criar models Dart baseados em types React
- [ ] Setup de temas e design system

**Semana 2-3:**
- [ ] Telas de autenticação (Login, Register)
- [ ] Integração Supabase Auth (mock/local)
- [ ] Tela inicial/portal
- [ ] Bottom navigation
- [ ] Drawer/menu lateral

**Features Essenciais:**
- [ ] Social Feed (básico)
- [ ] Perfil de usuário
- [ ] Busca simples

### App Web - Features Pendentes

**Do GAP_ANALYSIS (#5-#11):**

**#5 - B2B Marketplace (Prioridade ALTA)**
- [ ] `features/partner/marketplace/PartnerMarketplace.tsx`
- [ ] `features/partner/suppliers/PartnerSuppliers.tsx`
- [ ] `features/partner/quotes/PartnerQuotes.tsx`
- [ ] `features/partner/connections/PartnerConnections.tsx`
- [ ] `contexts/B2BContext.tsx`
- [ ] Componentes de cotação e fornecedores

**#6 - Sidebar Social (se aplicável ao portal)**
- Avaliar se faz sentido no portal de parceiros

**#7 - Catálogo Avançado**
- [ ] Editor de ingredientes melhorado
- [ ] Calculadora de preços
- [ ] Upload múltiplo de imagens (UI)

**#8 - Carrosséis**
- [ ] Implementar Swiper em seções do portal

**#9 - Refinamentos UI**
- [ ] Empty states
- [ ] Skeleton loaders
- [ ] Animações de transição

---

## 🚀 FASE 2: Flutter 100% (6-8 semanas)

### Objetivo
App Flutter completo, testado e pronto para publicação nas lojas.

### Semana 1-2: Features Sociais

**Social Feed Completo:**
- [ ] Feed de posts com scroll infinito
- [ ] Criar/editar posts
- [ ] Upload de imagens
- [ ] Curtir e comentar
- [ ] Compartilhar posts
- [ ] Stories (opcional - do Clone 3)

**Perfis:**
- [ ] Perfil do usuário (editar)
- [ ] Perfis públicos
- [ ] Seguir/deixar de seguir
- [ ] Lista de seguidores/seguindo

**Provider:**
- [ ] SocialProvider completo
- [ ] Cache local de posts
- [ ] Otimistic updates

### Semana 3-4: Marketplace - Delivery & Eventos

**Delivery:**
- [ ] Lista de restaurantes
- [ ] Filtros (categoria, distância, avaliação)
- [ ] Detalhes do restaurante
- [ ] Cardápio completo
- [ ] Adicionar ao carrinho
- [ ] Fazer pedido (UI)

**Eventos:**
- [ ] Lista de eventos
- [ ] Filtros (data, categoria, preço)
- [ ] Detalhes do evento
- [ ] Galeria de imagens
- [ ] Comprar ingressos (UI)

**Providers:**
- [ ] DeliveryProvider
- [ ] EventsProvider
- [ ] CartProvider

### Semana 5-6: Marketplace - Viagens, Serviços, Shop

**Viagens:**
- [ ] Lista de hotéis
- [ ] Filtros avançados
- [ ] Detalhes do hotel
- [ ] Galeria de fotos
- [ ] Fazer reserva (UI)

**Serviços:**
- [ ] Lista de serviços
- [ ] Categorias (salão, academia, etc.)
- [ ] Detalhes do serviço
- [ ] Agendar horário (UI)

**Shop:**
- [ ] Lista de produtos
- [ ] Categorias
- [ ] Detalhes do produto
- [ ] Adicionar ao carrinho

**Providers:**
- [ ] TravelProvider
- [ ] ServicesProvider
- [ ] ShopProvider

### Semana 7: Features Auxiliares

**Carrinho:**
- [ ] Gerenciar itens
- [ ] Calcular total
- [ ] Aplicar cupons
- [ ] Checkout (UI)

**Favoritos:**
- [ ] Lista de favoritos
- [ ] Adicionar/remover
- [ ] Categorizar

**Notificações:**
- [ ] Lista de notificações
- [ ] Marcar como lida
- [ ] Firebase Cloud Messaging (setup)

**Busca Universal:**
- [ ] Busca global
- [ ] Filtros laterais
- [ ] Tabs por categoria
- [ ] Resultados em tempo real

**Atividades:**
- [ ] Histórico de pedidos
- [ ] Histórico de reservas
- [ ] Timeline de atividades

**Configurações:**
- [ ] Editar perfil
- [ ] Preferências
- [ ] Privacidade
- [ ] Notificações

### Semana 8: Polimento e Testes

**UI/UX:**
- [ ] Animações e transições
- [ ] Modo escuro
- [ ] Responsividade (tablet)
- [ ] Acessibilidade

**Testes:**
- [ ] Testes unitários (models, providers)
- [ ] Testes de widgets
- [ ] Testes de integração
- [ ] Testes em dispositivos reais

**Performance:**
- [ ] Otimizar imagens
- [ ] Lazy loading
- [ ] Cache estratégico
- [ ] Reduzir tamanho do app

**Documentação:**
- [ ] Comentários no código
- [ ] README atualizado
- [ ] Guia de contribuição

---

## 💼 FASE 3: App Web 100% (2-3 semanas)

### Objetivo
Portal de parceiro completo e otimizado.

### Semana 1: Features Administrativas Avançadas

**Dashboard:**
- [ ] Métricas em tempo real
- [ ] Gráficos interativos (Recharts)
- [ ] Alertas e notificações
- [ ] Atalhos rápidos

**Pedidos:**
- [ ] Atualização em tempo real (Supabase Realtime)
- [ ] Filtros avançados
- [ ] Exportar relatórios
- [ ] Impressão de pedidos

**Financeiro:**
- [ ] Relatórios detalhados
- [ ] Gráficos de vendas
- [ ] Exportar para Excel/PDF
- [ ] Integração Stripe (preparação)

**Marketing:**
- [ ] Criar campanhas
- [ ] Analytics de campanhas
- [ ] Cupons avançados
- [ ] Email marketing (preparação)

### Semana 2: Integrações e Otimizações

**Integrações:**
- [ ] Preparar para Stripe
- [ ] Preparar para email (SendGrid/Mailgun)
- [ ] Webhooks (estrutura)

**Otimizações:**
- [ ] Code splitting
- [ ] Lazy loading de rotas
- [ ] Otimizar bundle size
- [ ] PWA (opcional)

**Segurança:**
- [ ] Validação de inputs
- [ ] Sanitização de dados
- [ ] Rate limiting (preparação)
- [ ] CSRF protection

### Semana 3: Testes e Documentação

**Testes:**
- [ ] Testes unitários
- [ ] Testes de integração
- [ ] Testes E2E (Playwright/Cypress)

**Documentação:**
- [ ] Documentação de API
- [ ] Guia do parceiro
- [ ] FAQ
- [ ] Vídeos tutoriais (opcional)

---

## 🔐 FASE 4: Backend Supabase - Segurança Máxima (3-4 semanas)

### Objetivo
Backend completo, seguro e escalável.

### Semana 1: Schema e Migrations

**Database Schema:**

```sql
-- Usuários e Autenticação
users (extends auth.users)
  - id (uuid, PK)
  - email
  - role (user | partner | admin)
  - created_at
  - updated_at

profiles
  - id (uuid, PK, FK users)
  - username (unique)
  - full_name
  - avatar_url
  - bio
  - location
  - phone
  - created_at
  - updated_at

-- Rede Social
posts
  - id (uuid, PK)
  - user_id (FK users)
  - content (text)
  - image_url
  - likes_count
  - comments_count
  - created_at
  - updated_at

comments
  - id (uuid, PK)
  - post_id (FK posts)
  - user_id (FK users)
  - content
  - created_at

likes
  - id (uuid, PK)
  - post_id (FK posts)
  - user_id (FK users)
  - created_at
  - UNIQUE(post_id, user_id)

followers
  - id (uuid, PK)
  - follower_id (FK users)
  - following_id (FK users)
  - created_at
  - UNIQUE(follower_id, following_id)

-- Estabelecimentos
businesses
  - id (uuid, PK)
  - owner_id (FK users)
  - name
  - category (delivery | events | travel | services | shop)
  - description
  - address
  - latitude
  - longitude
  - phone
  - email
  - website
  - rating_avg
  - rating_count
  - image_url
  - images (jsonb)
  - opening_hours (jsonb)
  - created_at
  - updated_at

-- Produtos/Serviços
items
  - id (uuid, PK)
  - business_id (FK businesses)
  - name
  - description
  - price
  - category
  - image_url
  - images (jsonb)
  - available
  - stock (int, nullable)
  - created_at
  - updated_at

-- Pedidos
orders
  - id (uuid, PK)
  - user_id (FK users)
  - business_id (FK businesses)
  - items (jsonb)
  - total
  - status (pending | confirmed | preparing | ready | delivered | cancelled)
  - delivery_address
  - payment_method
  - payment_status
  - created_at
  - updated_at

-- Reservas
reservations
  - id (uuid, PK)
  - user_id (FK users)
  - business_id (FK businesses)
  - item_id (FK items, nullable)
  - date
  - time
  - guests (int)
  - status (pending | confirmed | cancelled)
  - notes
  - created_at
  - updated_at

-- Avaliações
reviews
  - id (uuid, PK)
  - user_id (FK users)
  - business_id (FK businesses)
  - order_id (FK orders, nullable)
  - rating (1-5)
  - comment
  - images (jsonb)
  - created_at
  - updated_at

-- Favoritos
favorites
  - id (uuid, PK)
  - user_id (FK users)
  - business_id (FK businesses)
  - created_at
  - UNIQUE(user_id, business_id)

-- Notificações
notifications
  - id (uuid, PK)
  - user_id (FK users)
  - type
  - title
  - message
  - data (jsonb)
  - read
  - created_at

-- B2B (Marketplace de Parceiros)
b2b_connections
  - id (uuid, PK)
  - requester_id (FK businesses)
  - supplier_id (FK businesses)
  - status (pending | accepted | rejected)
  - created_at

b2b_quotes
  - id (uuid, PK)
  - requester_id (FK businesses)
  - supplier_id (FK businesses)
  - items (jsonb)
  - total
  - status (pending | accepted | rejected)
  - created_at
  - updated_at

-- Chat/Mensagens
conversations
  - id (uuid, PK)
  - user1_id (FK users)
  - user2_id (FK users)
  - last_message_at
  - created_at

messages
  - id (uuid, PK)
  - conversation_id (FK conversations)
  - sender_id (FK users)
  - content
  - read
  - created_at

-- Push Notifications
push_tokens
  - id (uuid, PK)
  - user_id (FK users)
  - token
  - platform (android | ios | web)
  - created_at
  - updated_at
```

**Migrations:**
- [ ] Criar todas as tabelas
- [ ] Criar índices otimizados
- [ ] Criar triggers (updated_at, contadores)
- [ ] Criar views (se necessário)

### Semana 2: Row Level Security (RLS) - CRÍTICO

**Políticas de Segurança:**

```sql
-- Profiles
-- Qualquer um pode ver perfis públicos
CREATE POLICY "Profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

-- Usuários podem atualizar apenas seu próprio perfil
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Posts
-- Qualquer um pode ver posts públicos
CREATE POLICY "Posts are viewable by everyone"
  ON posts FOR SELECT
  USING (true);

-- Usuários autenticados podem criar posts
CREATE POLICY "Authenticated users can create posts"
  ON posts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Usuários podem atualizar/deletar apenas seus posts
CREATE POLICY "Users can update own posts"
  ON posts FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own posts"
  ON posts FOR DELETE
  USING (auth.uid() = user_id);

-- Businesses
-- Qualquer um pode ver estabelecimentos
CREATE POLICY "Businesses are viewable by everyone"
  ON businesses FOR SELECT
  USING (true);

-- Apenas donos podem atualizar
CREATE POLICY "Owners can update own business"
  ON businesses FOR UPDATE
  USING (auth.uid() = owner_id);

-- Orders
-- Usuários veem apenas seus pedidos
CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  USING (auth.uid() = user_id);

-- Parceiros veem pedidos de seus estabelecimentos
CREATE POLICY "Partners can view business orders"
  ON orders FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM businesses
      WHERE businesses.id = orders.business_id
      AND businesses.owner_id = auth.uid()
    )
  );

-- Usuários podem criar pedidos
CREATE POLICY "Users can create orders"
  ON orders FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Apenas parceiros podem atualizar status
CREATE POLICY "Partners can update order status"
  ON orders FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM businesses
      WHERE businesses.id = orders.business_id
      AND businesses.owner_id = auth.uid()
    )
  );

-- Reviews
-- Qualquer um pode ver reviews
CREATE POLICY "Reviews are viewable by everyone"
  ON reviews FOR SELECT
  USING (true);

-- Usuários podem criar reviews
CREATE POLICY "Users can create reviews"
  ON reviews FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Usuários podem atualizar/deletar apenas suas reviews
CREATE POLICY "Users can update own reviews"
  ON reviews FOR UPDATE
  USING (auth.uid() = user_id);

-- Notifications
-- Usuários veem apenas suas notificações
CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT
  USING (auth.uid() = user_id);

-- Messages
-- Usuários veem apenas mensagens de suas conversas
CREATE POLICY "Users can view own messages"
  ON messages FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM conversations
      WHERE conversations.id = messages.conversation_id
      AND (conversations.user1_id = auth.uid() OR conversations.user2_id = auth.uid())
    )
  );
```

**Tarefas:**
- [ ] Implementar RLS em TODAS as tabelas
- [ ] Testar políticas exaustivamente
- [ ] Documentar políticas
- [ ] Criar testes automatizados de segurança

### Semana 3: Edge Functions e Storage

**Edge Functions (Deno):**

```typescript
// send-notification.ts
// Enviar notificações push via Firebase

// process-payment.ts
// Processar pagamentos via Stripe

// generate-report.ts
// Gerar relatórios em PDF

// send-email.ts
// Enviar emails transacionais

// moderate-content.ts
// Moderação de conteúdo (IA opcional)

// calculate-distance.ts
// Calcular distância entre pontos

// update-ratings.ts
// Atualizar médias de avaliações
```

**Storage Buckets:**

```
avatars/
  - Públicos
  - Max 2MB
  - Formatos: jpg, png, webp

posts/
  - Públicos
  - Max 5MB
  - Formatos: jpg, png, webp

businesses/
  - Públicos
  - Max 10MB
  - Formatos: jpg, png, webp

products/
  - Públicos
  - Max 5MB
  - Formatos: jpg, png, webp

reviews/
  - Públicos
  - Max 3MB
  - Formatos: jpg, png, webp

documents/
  - Privados (apenas dono)
  - Max 10MB
  - Formatos: pdf, doc, xlsx
```

**Storage Policies:**
- [ ] RLS para cada bucket
- [ ] Validação de tamanho
- [ ] Validação de tipo
- [ ] Otimização automática de imagens

**Tarefas:**
- [ ] Criar todas as Edge Functions
- [ ] Configurar buckets
- [ ] Implementar RLS em storage
- [ ] Testar uploads

### Semana 4: Segurança Avançada e Testes

**Segurança Adicional:**

**1. Rate Limiting:**
```sql
-- Limitar requisições por usuário
CREATE TABLE rate_limits (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES auth.users,
  endpoint text,
  count int,
  window_start timestamptz,
  created_at timestamptz DEFAULT now()
);
```

**2. Audit Log:**
```sql
-- Log de ações sensíveis
CREATE TABLE audit_logs (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES auth.users,
  action text,
  table_name text,
  record_id uuid,
  old_data jsonb,
  new_data jsonb,
  ip_address inet,
  user_agent text,
  created_at timestamptz DEFAULT now()
);
```

**3. Content Moderation:**
- [ ] Implementar filtro de palavras ofensivas
- [ ] Sistema de denúncias
- [ ] Moderação manual (admin)
- [ ] Banimento de usuários

**4. Validações:**
- [ ] Validar todos os inputs no backend
- [ ] Sanitizar dados
- [ ] Prevenir SQL injection (RLS já ajuda)
- [ ] Prevenir XSS
- [ ] Validar uploads (tipo, tamanho, conteúdo)

**5. Autenticação Avançada:**
- [ ] MFA (Multi-Factor Authentication)
- [ ] Login social (Google, Facebook, Apple)
- [ ] Magic links
- [ ] Refresh tokens
- [ ] Session management

**Testes de Segurança:**
- [ ] Penetration testing (básico)
- [ ] Testar bypass de RLS
- [ ] Testar injeções
- [ ] Testar uploads maliciosos
- [ ] Testar rate limiting
- [ ] Testar autenticação

**Monitoramento:**
- [ ] Logs de erro (Sentry)
- [ ] Logs de acesso
- [ ] Alertas de segurança
- [ ] Dashboard de métricas

---

## 🚀 FASE 5: Deploy e Produção (1-2 semanas)

### Semana 1: Deploy e Configuração

**Flutter:**
- [ ] Build Android (release)
- [ ] Build iOS (release)
- [ ] Build Web (release)
- [ ] Testar builds
- [ ] Configurar Firebase (FCM)
- [ ] Configurar analytics

**App Web:**
- [ ] Build produção
- [ ] Otimizar assets
- [ ] Configurar CDN
- [ ] Configurar SSL

**Supabase:**
- [ ] Migrar para produção
- [ ] Configurar backups automáticos
- [ ] Configurar monitoramento
- [ ] Configurar alertas

**Domínios:**
- [ ] Registrar meuagito.com
- [ ] Registrar portaldoparceiromeuagito.com
- [ ] Configurar DNS
- [ ] Configurar SSL/HTTPS
- [ ] Configurar CDN (Cloudflare)

**Integrações:**
- [ ] Stripe (produção)
- [ ] Firebase (produção)
- [ ] Email service (produção)
- [ ] Analytics (Google Analytics)

### Semana 2: Lançamento

**App Stores:**
- [ ] Criar conta Google Play Developer
- [ ] Criar conta Apple Developer
- [ ] Preparar assets (ícones, screenshots)
- [ ] Escrever descrições
- [ ] Submeter para review
- [ ] Publicar

**Web:**
- [ ] Deploy meuagito.com
- [ ] Deploy portaldoparceiromeuagito.com
- [ ] Testar em produção
- [ ] Configurar monitoramento

**Marketing:**
- [ ] Landing page
- [ ] Redes sociais
- [ ] Press release (opcional)
- [ ] Beta testers

**Pós-Lançamento:**
- [ ] Monitorar erros
- [ ] Coletar feedback
- [ ] Hotfixes se necessário
- [ ] Planejar próximas features

---

## 🔒 Checklist de Segurança Final

### Antes do Lançamento

**Autenticação:**
- [ ] MFA implementado
- [ ] Tokens seguros
- [ ] Session timeout configurado
- [ ] Password policies fortes

**Autorização:**
- [ ] RLS em TODAS as tabelas
- [ ] Testado exaustivamente
- [ ] Sem bypass possível
- [ ] Logs de acesso

**Dados:**
- [ ] Dados sensíveis criptografados
- [ ] Backups automáticos
- [ ] GDPR compliance (se aplicável)
- [ ] Política de privacidade

**API:**
- [ ] Rate limiting ativo
- [ ] CORS configurado
- [ ] HTTPS obrigatório
- [ ] Validação de inputs

**Storage:**
- [ ] RLS em buckets
- [ ] Validação de uploads
- [ ] Scan de malware (opcional)
- [ ] Limites de tamanho

**Monitoramento:**
- [ ] Logs de erro
- [ ] Logs de segurança
- [ ] Alertas configurados
- [ ] Dashboard de métricas

**Compliance:**
- [ ] Termos de uso
- [ ] Política de privacidade
- [ ] LGPD/GDPR (se aplicável)
- [ ] Cookies policy

---

## 📊 Métricas de Sucesso

**Técnicas:**
- Uptime > 99.9%
- Response time < 200ms
- Zero vulnerabilidades críticas
- Cobertura de testes > 80%

**Negócio:**
- 1000 usuários no primeiro mês
- 100 parceiros cadastrados
- 500 pedidos processados
- 4.5+ estrelas nas lojas

---

## 📞 Próximos Passos Imediatos

**Agora:**
1. Revisar e aprovar este roadmap
2. Definir prioridades
3. Começar FASE 1

**Primeira Semana:**
1. Setup Flutter completo
2. Implementar #5 (B2B Marketplace) no app-web
3. Criar primeiras telas Flutter

**Quer que eu comece?** 🚀
