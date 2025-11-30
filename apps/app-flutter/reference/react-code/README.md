# Índice de Referências React

Este diretório contém o código React original que será reimplementado em Flutter.

## 📂 Estrutura

### Features de Usuário

#### Social (Rede Social)
- `features/user/social/SocialFeed.tsx` - Feed principal de posts
- `features/user/social/PublicProfile.tsx` - Perfil público de usuários
- `contexts/SocialContext.tsx` - State management da rede social

**Funcionalidades:**
- Feed de posts com scroll infinito
- Criar, editar e deletar posts
- Curtir e comentar
- Seguir/deixar de seguir usuários
- Ver perfis públicos

#### Delivery
- `features/user/delivery/DeliveryHome.tsx` - Lista de restaurantes
- `features/user/delivery/RestaurantDetails.tsx` - Detalhes e cardápio

**Funcionalidades:**
- Listar restaurantes por categoria
- Filtrar por localização, avaliação, tempo de entrega
- Ver cardápio completo
- Adicionar itens ao carrinho
- Fazer pedido

#### Events
- `features/user/events/EventsHome.tsx` - Lista de eventos
- `features/user/events/EventDetails.tsx` - Detalhes do evento

**Funcionalidades:**
- Listar eventos por data/categoria
- Filtrar eventos
- Ver detalhes (local, horário, preço)
- Comprar ingressos

#### Travel
- `features/user/travel/TravelHome.tsx` - Lista de hotéis
- `features/user/travel/TravelDetails.tsx` - Detalhes do hotel

**Funcionalidades:**
- Buscar hotéis
- Filtrar por preço, avaliação, comodidades
- Ver fotos e avaliações
- Fazer reserva

#### Services
- `features/user/services/ServicesHome.tsx` - Lista de serviços
- `features/user/services/ServiceDetails.tsx` - Detalhes do serviço

**Funcionalidades:**
- Listar serviços (salão, academia, etc.)
- Ver disponibilidade
- Agendar horário
- Avaliar serviço

#### Shop (Marketplace)
- `features/user/shop/ShopHome.tsx` - Lista de produtos
- `features/user/shop/ProductDetails.tsx` - Detalhes do produto

**Funcionalidades:**
- Listar produtos por categoria
- Buscar produtos
- Filtrar por preço, marca
- Ver detalhes e fotos
- Adicionar ao carrinho

#### Cart (Carrinho)
- `features/user/cart/Cart.tsx` - Carrinho de compras
- `contexts/CartContext.tsx` - State management do carrinho

**Funcionalidades:**
- Gerenciar itens (adicionar, remover, atualizar quantidade)
- Calcular subtotal, taxas, total
- Aplicar cupons de desconto
- Finalizar compra

#### Outras Features
- `features/user/activity/Activity.tsx` - Histórico de atividades
- `features/user/favorites/Favorites.tsx` - Itens favoritos
- `features/user/notifications/Notifications.tsx` - Notificações
- `features/user/profile/Profile.tsx` - Perfil do usuário
- `features/user/settings/Settings.tsx` - Configurações
- `features/user/search/Search.tsx` - Busca universal
- `features/user/portal/Portal.tsx` - Portal inicial

### Componentes Reutilizáveis

#### Common
- `components/common/` - Botões, inputs, badges, etc.

#### Layout
- `components/layout/AppShell.tsx` - Layout principal do app
- `components/layout/SmartShell.tsx` - Layout adaptativo
- `components/layout/Header.tsx` - Cabeçalho
- `components/layout/Sidebar.tsx` - Barra lateral
- `components/layout/BottomNav.tsx` - Navegação inferior

#### Modals
- `components/modals/Modal.tsx` - Modal genérico
- `components/modals/ReservationModal.tsx` - Modal de reserva
- `components/modals/ImageGalleryModal.tsx` - Galeria de imagens

#### Reviews
- `components/reviews/ReviewCard.tsx` - Card de avaliação
- `components/reviews/ReviewForm.tsx` - Formulário de avaliação
- `components/reviews/StarRating.tsx` - Componente de estrelas

#### Social
- `components/social/PostCard.tsx` - Card de post
- `components/social/CommentSection.tsx` - Seção de comentários

#### UI
- `components/ui/Card.tsx` - Card genérico
- `components/ui/Button.tsx` - Botão
- `components/ui/Input.tsx` - Input
- `components/ui/Badge.tsx` - Badge
- `components/ui/Avatar.tsx` - Avatar
- `components/ui/Spinner.tsx` - Loading spinner

### State Management (Contexts)

- `contexts/SocialContext.tsx` - Rede social (posts, seguir, etc.)
- `contexts/CartContext.tsx` - Carrinho de compras
- `contexts/FavoritesContext.tsx` - Favoritos
- `contexts/NotificationContext.tsx` - Notificações

### Hooks Customizados

- `hooks/` - Custom hooks React para lógica reutilizável

### Types (TypeScript)

- `types/` - Interfaces e tipos TypeScript
  - Post, User, Restaurant, Event, Hotel, Service, Product
  - Cart, Order, Review, Notification

### Data (Mock)

- `data/` - Dados mock para desenvolvimento

### Lib (Utilitários)

- `lib/supabase/` - Integração com Supabase
  - `client.ts` - Cliente Supabase
  - `database.ts` - Queries e mutations
  - `auth.ts` - Autenticação
  - `storage.ts` - Upload de arquivos
  - `roleGuard.ts` - Proteção de rotas

### Pages (Páginas)

- `pages/auth/Login.tsx` - Tela de login
- `pages/auth/Register.tsx` - Tela de registro
- `pages/auth/ForgotPassword.tsx` - Recuperação de senha
- `pages/NotFound.tsx` - Página 404
- `pages/HomeRedirector.tsx` - Redirecionador inicial

## 🎯 Como Usar Esta Referência

1. **Entenda a estrutura**: Navegue pelos arquivos para ver como está organizado
2. **Leia o código**: Veja a lógica de cada feature
3. **Identifique padrões**: Note como componentes são reutilizados
4. **Veja integrações**: Como Supabase é usado
5. **Adapte para Flutter**: Use como base para criar widgets Flutter

## 📖 Guia de Migração

Consulte [MIGRATION_GUIDE.md](MIGRATION_GUIDE.md) para:
- Mapeamento React → Flutter
- Exemplos de código
- Padrões de state management
- Integração com Supabase
- Estrutura de navegação

## ⚠️ Importante

- Este código é **apenas referência**
- Não será executado no Flutter
- Adapte a lógica para Dart/Flutter
- Mantenha compatibilidade com Supabase (mesmas tabelas/queries)

---

**Última atualização:** 30/11/2025
