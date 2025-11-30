# Guia de Migração React → Flutter

## Visão Geral

Este diretório contém o código React original das features de usuário/rede social que serão reimplementadas em Flutter. Use este código como **referência** para entender a lógica, estrutura de dados e fluxos da aplicação.

## Estrutura de Referência

```
reference/react-code/
├── features/
│   ├── user/              # 14 features de usuário
│   │   ├── social/        # Feed, posts, perfis
│   │   ├── delivery/      # Restaurantes e pedidos
│   │   ├── events/        # Eventos e ingressos
│   │   ├── travel/        # Hotéis e viagens
│   │   ├── services/      # Serviços (salão, academia, etc.)
│   │   ├── shop/          # Marketplace
│   │   ├── cart/          # Carrinho de compras
│   │   ├── activity/      # Histórico
│   │   ├── favorites/     # Favoritos
│   │   ├── notifications/ # Notificações
│   │   ├── profile/       # Perfil do usuário
│   │   ├── settings/      # Configurações
│   │   ├── search/        # Busca universal
│   │   └── portal/        # Portal inicial
│   └── shared/            # Componentes compartilhados
│
├── components/            # Componentes React reutilizáveis
│   ├── common/           # Botões, inputs, etc.
│   ├── layout/           # Layouts e shells
│   ├── modals/           # Modais
│   ├── reservation/      # Componentes de reserva
│   ├── reviews/          # Sistema de avaliações
│   ├── search/           # Busca
│   ├── social/           # Componentes sociais
│   └── ui/               # UI básica
│
├── contexts/             # State management (Context API)
│   ├── SocialContext.tsx      # Estado da rede social
│   ├── CartContext.tsx        # Carrinho de compras
│   ├── FavoritesContext.tsx   # Favoritos
│   └── NotificationContext.tsx # Notificações
│
├── hooks/                # Custom hooks React
├── types/                # TypeScript types
├── data/                 # Dados mock
├── lib/                  # Utilitários e Supabase
└── pages/                # Páginas (auth, etc.)
```

## Mapeamento React → Flutter

### State Management

**React (Context API):**
```typescript
// SocialContext.tsx
const [posts, setPosts] = useState<Post[]>([]);
const [loading, setLoading] = useState(false);
```

**Flutter (Provider):**
```dart
// social_provider.dart
class SocialProvider extends ChangeNotifier {
  List<Post> _posts = [];
  bool _loading = false;
  
  List<Post> get posts => _posts;
  bool get loading => _loading;
}
```

### Componentes → Widgets

**React:**
```tsx
// PostCard.tsx
const PostCard = ({ post }: { post: Post }) => {
  return (
    <div className="post-card">
      <img src={post.image} />
      <p>{post.content}</p>
    </div>
  );
};
```

**Flutter:**
```dart
// post_card.dart
class PostCard extends StatelessWidget {
  final Post post;
  
  const PostCard({required this.post});
  
  @override
  Widget build(BuildContext context) {
    return Card(
      child: Column(
        children: [
          Image.network(post.image),
          Text(post.content),
        ],
      ),
    );
  }
}
```

### Navegação

**React (React Router):**
```tsx
<Route path="/delivery/:id" element={<RestaurantDetails />} />
```

**Flutter (Go Router):**
```dart
GoRoute(
  path: '/delivery/:id',
  builder: (context, state) => RestaurantDetailsScreen(
    id: state.params['id']!,
  ),
)
```

### Supabase Integration

**React:**
```typescript
// lib/supabase/database.ts
import { supabase } from './client';

export const getPosts = async () => {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('created_at', { ascending: false });
  
  return data;
};
```

**Flutter:**
```dart
// services/supabase_service.dart
import 'package:supabase_flutter/supabase_flutter.dart';

class SupabaseService {
  final supabase = Supabase.instance.client;
  
  Future<List<Post>> getPosts() async {
    final response = await supabase
      .from('posts')
      .select()
      .order('created_at', ascending: false);
    
    return (response as List)
      .map((json) => Post.fromJson(json))
      .toList();
  }
}
```

## Features Principais

### 1. Social Feed (Rede Social)

**Arquivos React:**
- `features/user/social/SocialFeed.tsx`
- `features/user/social/PublicProfile.tsx`
- `contexts/SocialContext.tsx`
- `components/social/`

**Funcionalidades:**
- Feed de posts
- Criar/editar posts
- Curtir e comentar
- Seguir/deixar de seguir usuários
- Perfis públicos

**Flutter equivalente:**
- `screens/social/social_feed_screen.dart`
- `screens/social/public_profile_screen.dart`
- `providers/social_provider.dart`
- `widgets/social/`

### 2. Delivery

**Arquivos React:**
- `features/user/delivery/DeliveryHome.tsx`
- `features/user/delivery/RestaurantDetails.tsx`

**Funcionalidades:**
- Listar restaurantes
- Filtrar por categoria/localização
- Ver cardápio
- Adicionar ao carrinho
- Fazer pedido

### 3. Events

**Arquivos React:**
- `features/user/events/EventsHome.tsx`
- `features/user/events/EventDetails.tsx`

**Funcionalidades:**
- Listar eventos
- Filtrar por data/categoria
- Comprar ingressos
- Ver detalhes do evento

### 4. Travel

**Arquivos React:**
- `features/user/travel/TravelHome.tsx`
- `features/user/travel/TravelDetails.tsx`

**Funcionalidades:**
- Buscar hotéis
- Filtrar por preço/avaliação
- Fazer reserva
- Ver disponibilidade

### 5. Services

**Arquivos React:**
- `features/user/services/ServicesHome.tsx`
- `features/user/services/ServiceDetails.tsx`

**Funcionalidades:**
- Listar serviços (salão, academia, etc.)
- Agendar horário
- Ver disponibilidade
- Avaliar serviço

### 6. Shop (Marketplace)

**Arquivos React:**
- `features/user/shop/ShopHome.tsx`
- `features/user/shop/ProductDetails.tsx`

**Funcionalidades:**
- Listar produtos
- Filtrar/buscar
- Adicionar ao carrinho
- Checkout

### 7. Cart (Carrinho)

**Arquivos React:**
- `features/user/cart/Cart.tsx`
- `contexts/CartContext.tsx`

**Funcionalidades:**
- Gerenciar itens
- Calcular total
- Aplicar cupons
- Finalizar compra

## Estrutura de Dados (Types)

Consulte `types/` para ver todas as interfaces TypeScript:

```typescript
// types/index.ts
interface Post {
  id: string;
  user_id: string;
  content: string;
  image_url?: string;
  created_at: string;
  likes_count: number;
  comments_count: number;
}

interface Restaurant {
  id: string;
  name: string;
  category: string;
  rating: number;
  delivery_time: string;
  menu_items: MenuItem[];
}

// ... etc
```

**Flutter equivalente:**
```dart
// models/post.dart
class Post {
  final String id;
  final String userId;
  final String content;
  final String? imageUrl;
  final DateTime createdAt;
  final int likesCount;
  final int commentsCount;
  
  Post({
    required this.id,
    required this.userId,
    required this.content,
    this.imageUrl,
    required this.createdAt,
    required this.likesCount,
    required this.commentsCount,
  });
  
  factory Post.fromJson(Map<String, dynamic> json) {
    return Post(
      id: json['id'],
      userId: json['user_id'],
      content: json['content'],
      imageUrl: json['image_url'],
      createdAt: DateTime.parse(json['created_at']),
      likesCount: json['likes_count'] ?? 0,
      commentsCount: json['comments_count'] ?? 0,
    );
  }
}
```

## Fluxos Principais

### Autenticação

1. Login/Register (`pages/auth/`)
2. Verificar sessão
3. Redirecionar para feed ou login

### Fazer Pedido (Delivery)

1. Navegar para Delivery
2. Selecionar restaurante
3. Adicionar itens ao carrinho
4. Ir para checkout
5. Confirmar pedido
6. Processar pagamento

### Publicar Post

1. Abrir modal de criar post
2. Escrever conteúdo
3. Adicionar imagem (opcional)
4. Publicar
5. Atualizar feed

## Componentes Reutilizáveis

### Botões
- `components/common/Button.tsx`
- Variantes: primary, secondary, outline, ghost

### Cards
- `components/ui/Card.tsx`
- Usado em: posts, produtos, eventos, etc.

### Modais
- `components/modals/Modal.tsx`
- `components/modals/ReservationModal.tsx`
- `components/modals/ImageGalleryModal.tsx`

### Reviews
- `components/reviews/ReviewCard.tsx`
- `components/reviews/ReviewForm.tsx`
- `components/reviews/StarRating.tsx`

## Integração Supabase

### Configuração

**React:**
```typescript
// lib/supabase/client.ts
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.VITE_SUPABASE_URL!,
  process.env.VITE_SUPABASE_ANON_KEY!
);
```

**Flutter:**
```dart
// main.dart
await Supabase.initialize(
  url: dotenv.env['SUPABASE_URL']!,
  anonKey: dotenv.env['SUPABASE_ANON_KEY']!,
);
```

### Queries Comuns

Veja `lib/supabase/database.ts` para exemplos de:
- CRUD operations
- Joins
- Filters
- Realtime subscriptions
- Storage (upload de imagens)

## Estilização

### React (Tailwind CSS)
```tsx
<div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-md">
```

### Flutter (Material Design)
```dart
Container(
  padding: EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(8),
    boxShadow: [
      BoxShadow(
        color: Colors.black12,
        blurRadius: 4,
      ),
    ],
  ),
  child: Row(
    children: [...],
  ),
)
```

## Próximos Passos

1. **Estudar a estrutura**: Navegue pelos arquivos para entender a organização
2. **Identificar features prioritárias**: Comece pelas mais importantes (social, delivery)
3. **Criar models Dart**: Baseado nos types TypeScript
4. **Implementar providers**: Equivalente aos contexts React
5. **Criar screens**: Baseado nas páginas React
6. **Integrar Supabase**: Usar supabase_flutter package
7. **Testar**: Validar cada feature

## Recursos

- [Flutter Documentation](https://flutter.dev/docs)
- [Supabase Flutter](https://supabase.com/docs/guides/getting-started/tutorials/with-flutter)
- [Provider Package](https://pub.dev/packages/provider)
- [Go Router](https://pub.dev/packages/go_router)

## Notas Importantes

> [!IMPORTANT]
> - Este código React é apenas **referência**, não será executado no Flutter
> - Adapte a lógica para os padrões Flutter/Dart
> - Mantenha a mesma estrutura de dados (compatível com Supabase)
> - Use os mesmos endpoints da API

> [!TIP]
> - Comece simples: implemente uma feature por vez
> - Reutilize widgets: crie componentes genéricos
> - Teste em dispositivos reais: não apenas emulador
> - Use Hot Reload: acelera o desenvolvimento

---

**Última atualização:** 30/11/2025  
**Versão do código React:** 2.1.0
