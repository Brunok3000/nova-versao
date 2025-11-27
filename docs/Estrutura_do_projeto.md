# 📁 Estrutura Completa do Projeto MEU AGITO v2.1.0

**Data de Documentação:** 26/11/2025  
**Versão do Projeto:** 2.0.0  
**Framework:** React 18.2.0 + Vite 5.1.4 + TypeScript 5.2.2

---

## 🌳 Árvore de Diretórios Completa

```
app01/
│
├── 📄 ARQUIVOS DE CONFIGURAÇÃO RAIZ
│   ├── AI_RULES.md
│   ├── APP_DOCUMENTATION.md
│   ├── Estrutura_do_projeto.md
│   ├── GAP_ANALYSIS.md
│   ├── README.md
│   ├── create_github_repo.ps1
│   ├── eslint.config.js
│   ├── eslint.dualite.config.js
│   ├── index.html
│   ├── netlify.toml
│   ├── package-lock.json
│   ├── package.json
│   ├── pnpm-lock.yaml
│   ├── postcss.config.js
│   │   │
│   │   ├── 📂 modals/
│   │   │   ├── CreateReviewModal.tsx
│   │   │   ├── PartnerProfileModal.tsx
│   │   │   ├── PostActivityModal.tsx
│   │   │   └── ReservationModal.tsx
│   │   │
│   │   ├── 📂 reservation/
│   │   │   ├── DateTimePicker.tsx
│   │   │   └── GuestSelector.tsx
│   │   │
│   │   ├── 📂 reviews/
│   │   │   ├── ReviewCard.tsx
│   │   │   ├── ReviewList.tsx
│   │   │   └── ReviewStats.tsx
│   │   │
│   │   ├── 📂 search/
│   │   │   ├── DistanceFilter.tsx
│   │   │   ├── PriceRangeFilter.tsx
│   │   │   └── RatingFilter.tsx
│   │   │
│   │   ├── 📂 shared/
│   │   │   ├── ActionButtons.tsx
│   │   │   └── MapComponent.tsx
│   │   │
│   │   ├── 📂 social/
│   │   │   ├── CommentItem.tsx
│   │   │   └── PostCard.tsx
│   │   │
│   │   └── 📂 ui/ (shadcn/ui)
│   │       ├── avatar.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── scroll-area.tsx
│   │       └── toast.tsx
│   │
│   ├── 📂 context/
│   │   ├── AppContext.tsx
│   │   ├── CartContext.tsx
│   │   ├── FavoritesContext.tsx
│   │   ├── NotificationContext.tsx
│   │   ├── PartnerContext.tsx
│   │   ├── ReviewsContext.tsx
│   │   ├── SocialContext.tsx
│   │   └── ToastContext.tsx
│   │
│   ├── 📂 data/
│   │   └── mock.ts
│   │
│   ├── 📂 hooks/
│   │   ├── useGeolocation.ts
│   │   └── useIsMobile.ts
│   │
│   ├── 📂 layouts/ (vazia)
│   │
│   ├── 📂 lib/
│   │   ├── chatApi.ts
│   │   └── utils.ts
│   │
│   ├── 📂 pages/
│   │   │
│   │   ├── 📄 Páginas Raiz
│   │   │   ├── Activity.tsx
│   │   │   ├── Cart.tsx
│   │   │   ├── Favorites.tsx
│   │   │   ├── HomeRedirector.tsx
│   │   │   ├── NotFound.tsx
│   │   │   ├── Notifications.tsx
│   │   │   ├── Portal.tsx
│   │   │   ├── Profile.tsx
│   │   │   ├── Search.tsx
│   │   │   └── Settings.tsx
│   │   │
│   │   ├── 📂 auth/
│   │   │   ├── ForgotPassword.tsx
│   │   │   ├── Login.tsx
│   │   │   └── Register.tsx
│   │   │
│   │   ├── 📂 delivery/
│   │   │   ├── DeliveryHome.tsx
│   │   │   └── RestaurantDetails.tsx
│   │   │
│   │   ├── 📂 events/
│   │   │   ├── EventDetails.tsx
│   │   │   └── EventsHome.tsx
│   │   │
│   │   ├── 📂 partner/
│   │   │   ├── PartnerAvailability.tsx
│   │   │   ├── PartnerChat.tsx
│   │   │   ├── PartnerEarnings.tsx
│   │   │   ├── PartnerFinance.tsx
│   │   │   ├── PartnerMarketing.tsx
│   │   │   ├── PartnerMenu.tsx
│   │   │   ├── PartnerOrders.tsx
│   │   │   ├── PartnerPortal.tsx
│   │   │   ├── PartnerProfile.tsx
│   │   │   ├── PartnerReports.tsx
│   │   │   ├── PartnerReviews.tsx
│   │   │   ├── PartnerSchedule.tsx
│   │   │   └── SmartPricing.tsx
│   │   │
│   │   ├── 📂 services/
│   │   │   ├── ServiceDetails.tsx
│   │   │   └── ServicesHome.tsx
│   │   │
│   │   ├── 📂 shop/
│   │   │   ├── ProductDetails.tsx
│   │   │   └── ShopHome.tsx
│   │   │
│   │   ├── 📂 social/
│   │   │   ├── PublicProfile.tsx
│   │   │   └── SocialFeed.tsx
│   │   │
│   │   └── 📂 travel/
│   │       ├── TravelDetails.tsx
│   │       └── TravelHome.tsx
│   │
│   ├── 📂 types/
│   │   └── index.ts
│   │
│   └── 📂 utils/
│       └── distanceCalculator.ts
│
└── 📂 PASTAS DE BUILD/DEPENDÊNCIAS
    ├── dist/
    ├── node_modules/
    └── .git/
```

---

## 📄 1. ARQUIVOS DE CONFIGURAÇÃO RAIZ

#### `AI_RULES.md`
Regras e diretrizes para desenvolvimento com IA.

#### `APP_DOCUMENTATION.md`
Documentação técnica e funcional completa do app.

#### `GAP_ANALYSIS.md`
Análise de gaps e roadmap de implementação.

#### `README.md`
Instruções de setup e informações básicas.

#### `package.json`
Dependências e scripts do projeto.

#### `tsconfig.json`
Configuração principal do TypeScript.

#### `vite.config.ts`
Configuração do bundler Vite.

#### `tailwind.config.js`
Configuração do Tailwind CSS.

---

## 📂 2. ESTRUTURA DO `src/`

### 🎯 Arquivos de Entrada

#### `src/main.tsx`
Ponto de entrada da aplicação React. Renderiza o `App` e envolve com Context Providers.

#### `src/App.tsx`
Componente raiz com roteamento e definição de shells (layouts).

#### `src/index.css`
Estilos globais e diretivas do Tailwind.

---

### 📂 3. `src/components/` - COMPONENTES REUTILIZÁVEIS

#### 📁 `common/`
- **`ImageGallery.tsx`**: Galeria de imagens com navegação.
- **`NotificationToasts.tsx`**: Componente para exibir notificações toast.
- **`RatingStars.tsx`**: Exibição visual de estrelas de avaliação.

#### 📁 `layout/`
- **`AppShell.tsx`**: Layout principal para clientes (sidebar + header).
- **`ClientBottomNavigationBar.tsx`**: Navegação inferior para mobile (cliente).
- **`ClientMobileHeader.tsx`**: Header mobile para clientes.
- **`FilterSidebar.tsx`**: Sidebar de filtros para busca.
- **`PartnerAppShell.tsx`**: Layout principal para parceiros.
- **`PartnerBottomNavigationBar.tsx`**: Navegação inferior para mobile (parceiro).
- **`PartnerMobileHeader.tsx`**: Header mobile para parceiros.
- **`PartnerSidebar.tsx`**: Sidebar de navegação do portal parceiro.
- **`SmartShell.tsx`**: Layout inteligente que alterna entre cliente/parceiro.

#### 📁 `modals/`
- **`CreateReviewModal.tsx`**: Modal para criar nova avaliação.
- **`PartnerProfileModal.tsx`**: Modal para editar perfil do parceiro.
- **`PostActivityModal.tsx`**: Modal para criar post de atividade.
- **`ReservationModal.tsx`**: Modal unificado para reservas e agendamentos.

#### 📁 `reservation/`
- **`DateTimePicker.tsx`**: Seletor de data e hora.
- **`GuestSelector.tsx`**: Seletor de quantidade de hóspedes/pessoas.

#### 📁 `reviews/`
- **`ReviewCard.tsx`**: Card individual de avaliação.
- **`ReviewList.tsx`**: Lista de avaliações com filtros.
- **`ReviewStats.tsx`**: Estatísticas visuais de avaliações.

#### 📁 `search/`
- **`DistanceFilter.tsx`**: Filtro por distância (raio).
- **`PriceRangeFilter.tsx`**: Filtro por faixa de preço.
- **`RatingFilter.tsx`**: Filtro por avaliação mínima.

#### 📁 `shared/`
- **`ActionButtons.tsx`**: Botões de ação (favoritar, compartilhar).
- **`MapComponent.tsx`**: Componente de mapa interativo.

#### 📁 `social/`
- **`CommentItem.tsx`**: Item de comentário em posts.
- **`PostCard.tsx`**: Card de post no feed social.

#### 📁 `ui/` (shadcn/ui)
- **`avatar.tsx`**: Componente de avatar de usuário.
- **`button.tsx`**: Botão estilizado com variantes.
- **`card.tsx`**: Componentes de card (header, content, footer).
- **`input.tsx`**: Input de texto estilizado.
- **`label.tsx`**: Label para formulários.
- **`scroll-area.tsx`**: Área de scroll customizada.
- **`toast.tsx`**: Primitivos de toast.

---

### 📂 4. `src/context/` - GERENCIAMENTO DE ESTADO

- **`AppContext.tsx`**: Estado global (usuário, tema, loading).
- **`CartContext.tsx`**: Gerenciamento do carrinho de compras.
- **`FavoritesContext.tsx`**: Gerenciamento de itens favoritos.
- **`NotificationContext.tsx`**: Sistema de notificações.
- **`PartnerContext.tsx`**: Estado do portal parceiro (menu, pedidos, finanças).
- **`ReviewsContext.tsx`**: Gerenciamento de avaliações.
- **`SocialContext.tsx`**: Estado social (posts, feed, amigos).
- **`ToastContext.tsx`**: Sistema de feedback visual (toasts).

---

### 📂 5. `src/data/` - DADOS

- **`mock.ts`**: Dados mockados completos para desenvolvimento (usuários, itens, posts).

---

### 📂 6. `src/hooks/` - CUSTOM HOOKS

- **`useGeolocation.ts`**: Hook para acessar localização do dispositivo.
- **`useIsMobile.ts`**: Hook para detectar tamanho de tela (responsividade).

---

### 📂 7. `src/lib/` - UTILITÁRIOS E APIS

- **`chatApi.ts`**: API simulada para sistema de chat.
- **`utils.ts`**: Funções utilitárias gerais (formatação, classes).

---

### 📂 8. `src/pages/` - PÁGINAS DA APLICAÇÃO

#### 📄 Páginas Raiz
- **`Activity.tsx`**: Histórico de atividades.
- **`Cart.tsx`**: Carrinho de compras.
- **`Favorites.tsx`**: Lista de favoritos.
- **`HomeRedirector.tsx`**: Redirecionamento inicial inteligente.
- **`NotFound.tsx`**: Página 404.
- **`Notifications.tsx`**: Central de notificações.
- **`Portal.tsx`**: Portal principal do cliente.
- **`Profile.tsx`**: Perfil do usuário.
- **`Search.tsx`**: Busca global.
- **`Settings.tsx`**: Configurações da conta.

#### 📁 `auth/`
- **`ForgotPassword.tsx`**: Recuperação de senha.
- **`Login.tsx`**: Login de usuário.
- **`Register.tsx`**: Cadastro de usuário.

#### 📁 `delivery/`
- **`DeliveryHome.tsx`**: Home da vertical Delivery.
- **`RestaurantDetails.tsx`**: Detalhes de restaurante.

#### 📁 `events/`
- **`EventDetails.tsx`**: Detalhes de evento.
- **`EventsHome.tsx`**: Home da vertical Eventos.

#### 📁 `partner/`
- **`PartnerAvailability.tsx`**: Gestão de disponibilidade.
- **`PartnerChat.tsx`**: Chat com clientes.
- **`PartnerEarnings.tsx`**: Relatórios de ganhos.
- **`PartnerFinance.tsx`**: Gestão financeira detalhada.
- **`PartnerMarketing.tsx`**: Ferramentas de marketing (cupons).
- **`PartnerMenu.tsx`**: Gestão de cardápio/catálogo.
- **`PartnerOrders.tsx`**: Gestão de pedidos.
- **`PartnerPortal.tsx`**: Portal do parceiro.
- **`PartnerProfile.tsx`**: Perfil do estabelecimento.
- **`PartnerReports.tsx`**: Relatórios e analytics.
- **`PartnerReviews.tsx`**: Gestão de avaliações recebidas.
- **`PartnerSchedule.tsx`**: Agenda do parceiro.
- **`SmartPricing.tsx`**: Precificação inteligente.

#### 📁 `services/`
- **`ServiceDetails.tsx`**: Detalhes de serviço.
- **`ServicesHome.tsx`**: Home da vertical Serviços.

#### 📁 `shop/`
- **`ProductDetails.tsx`**: Detalhes de produto.
- **`ShopHome.tsx`**: Home da vertical Shopping.

#### 📁 `social/`
- **`PublicProfile.tsx`**: Perfil público de usuários.
- **`SocialFeed.tsx`**: Feed de notícias social.

#### 📁 `travel/`
- **`TravelDetails.tsx`**: Detalhes de viagem/hospedagem.
- **`TravelHome.tsx`**: Home da vertical Viagens.

---

### 📂 9. `src/types/` - DEFINIÇÕES

- **`index.ts`**: Definições de tipos TypeScript globais (User, Item, Review, etc).

---

### 📂 10. `src/utils/` - FUNÇÕES

- **`distanceCalculator.ts`**: Funções para cálculo de distância entre coordenadas.

---

**Documentação gerada em:** 26/11/2025