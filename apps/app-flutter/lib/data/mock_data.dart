import '../models/user.dart';
import '../models/post.dart';
import '../models/restaurant.dart';
import '../models/event.dart';
import '../models/hotel.dart';
import '../models/service.dart';
import '../models/product.dart';
import '../models/notification.dart' as models;

class MockData {
  // USERS
  static final List<User> users = [
    User(
      id: '1',
      name: 'Ana Silva',
      handle: '@anasilva',
      email: 'ana@example.com',
      avatar: 'https://i.pravatar.cc/150?img=1',
      followers: 1234,
      following: 567,
      isVerified: true,
      bio: 'Amante de boa comida e viagens ✈️',
      location: 'São Paulo, SP',
    ),
    User(
      id: '2',
      name: 'Carlos Santos',
      handle: '@carlossantos',
      email: 'carlos@example.com',
      avatar: 'https://i.pravatar.cc/150?img=2',
      followers: 890,
      following: 234,
      isVerified: false,
      bio: 'Fotógrafo profissional 📸',
      location: 'Rio de Janeiro, RJ',
    ),
    User(
      id: '3',
      name: 'Maria Oliveira',
      handle: '@mariaoliveira',
      email: 'maria@example.com',
      avatar: 'https://i.pravatar.cc/150?img=3',
      followers: 2345,
      following: 890,
      isVerified: true,
      bio: 'Chef de cozinha | Gastronomia 👨‍🍳',
      location: 'Belo Horizonte, MG',
    ),
    User(
      id: '4',
      name: 'João Pedro',
      handle: '@joaopedro',
      email: 'joao@example.com',
      avatar: 'https://i.pravatar.cc/150?img=4',
      followers: 567,
      following: 123,
      isVerified: false,
      bio: 'Desenvolvedor | Tech enthusiast 💻',
      location: 'Curitiba, PR',
    ),
  ];

  // POSTS
  static final List<Post> posts = [
    Post(
      id: '1',
      user: users[0],
      content: 'Que dia incrível! Experimentei o novo restaurante italiano no centro e estava simplesmente perfeito! 🍝✨',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800',
      likes: 234,
      isLiked: false,
      dislikes: 2,
      isDisliked: false,
      comments: [],
      timestamp: '2h atrás',
    ),
    Post(
      id: '2',
      user: users[1],
      content: 'Sessão de fotos no pôr do sol hoje! A natureza sempre surpreende 📸🌅',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      likes: 567,
      isLiked: true,
      dislikes: 1,
      isDisliked: false,
      comments: [],
      timestamp: '5h atrás',
    ),
    Post(
      id: '3',
      user: users[2],
      content: 'Novo menu especial disponível! Venham experimentar nossos pratos exclusivos 👨‍🍳',
      likes: 123,
      isLiked: false,
      dislikes: 0,
      isDisliked: false,
      comments: [],
      timestamp: '1d atrás',
    ),
    Post(
      id: '4',
      user: users[3],
      content: 'Finalmente terminei meu projeto! Depois de semanas de trabalho duro, está no ar 🚀💻',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
      likes: 89,
      isLiked: false,
      dislikes: 0,
      isDisliked: false,
      comments: [],
      timestamp: '2d atrás',
    ),
  ];

  // RESTAURANTS
  static final List<Restaurant> restaurants = [
    Restaurant(
      id: 'r1',
      name: 'Bella Italia',
      category: 'Italiana',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
      deliveryTime: '30-40 min',
      minOrder: 25.0,
      hasFreeDelivery: true,
    ),
    Restaurant(
      id: 'r2',
      name: 'Sushi Master',
      category: 'Japonesa',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800',
      deliveryTime: '40-50 min',
      minOrder: 35.0,
      hasFreeDelivery: false,
    ),
    Restaurant(
      id: 'r3',
      name: 'Burger House',
      category: 'Hamburgueria',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800',
      deliveryTime: '25-35 min',
      minOrder: 20.0,
      hasFreeDelivery: true,
    ),
    Restaurant(
      id: 'r4',
      name: 'Pizza Napoli',
      category: 'Pizzaria',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
      deliveryTime: '35-45 min',
      minOrder: 30.0,
      hasFreeDelivery: true,
    ),
  ];

  // EVENTS
  static final List<Event> events = [
    Event(
      id: 'e1',
      title: 'Festival de Música 2024',
      date: '2024-12-15',
      location: 'Parque Ibirapuera, SP',
      image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800',
      price: 150.0,
      category: 'Música',
      tickets: [],
    ),
    Event(
      id: 'e2',
      title: 'Stand-Up Comedy Night',
      date: '2024-12-20',
      location: 'Teatro Municipal, RJ',
      image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=800',
      price: 80.0,
      category: 'Comédia',
      tickets: [],
    ),
    Event(
      id: 'e3',
      title: 'Exposição de Arte Moderna',
      date: '2024-12-10',
      location: 'MASP, SP',
      image: 'https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=800',
      price: 40.0,
      category: 'Arte',
      tickets: [],
    ),
  ];

  // HOTELS
  static final List<Hotel> hotels = [
    Hotel(
      id: 'h1',
      name: 'Hotel Copacabana Palace',
      location: 'Rio de Janeiro, RJ',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      price: 'R\$ 800/noite',
      description: 'Hotel de luxo à beira-mar',
      rooms: [],
    ),
    Hotel(
      id: 'h2',
      name: 'Pousada do Sol',
      location: 'Búzios, RJ',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      price: 'R\$ 350/noite',
      description: 'Pousada charmosa com vista para o mar',
      rooms: [],
    ),
    Hotel(
      id: 'h3',
      name: 'Resort Tropical',
      location: 'Porto de Galinhas, PE',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
      price: 'R\$ 600/noite',
      description: 'Resort all-inclusive com piscinas',
      rooms: [],
    ),
  ];

  // SERVICES
  static final List<Service> services = [
    Service(
      id: 's1',
      name: 'Salão Beleza Total',
      type: 'Salão de Beleza',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800',
      address: 'Av. Paulista, 1000 - SP',
      isOpen: true,
    ),
    Service(
      id: 's2',
      name: 'Academia FitLife',
      type: 'Academia',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800',
      address: 'Rua das Flores, 500 - SP',
      isOpen: true,
    ),
    Service(
      id: 's3',
      name: 'Spa Relaxamento',
      type: 'Spa',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800',
      address: 'Av. Atlântica, 200 - RJ',
      isOpen: false,
    ),
  ];

  // PRODUCTS
  static final List<Product> products = [
    Product(
      id: 'p1',
      name: 'Tênis Esportivo Nike',
      price: 399.90,
      store: 'Nike Store',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      category: 'Calçados',
      colors: ['Preto', 'Branco', 'Azul'],
      sizes: ['38', '39', '40', '41', '42'],
    ),
    Product(
      id: 'p2',
      name: 'Camiseta Básica',
      price: 79.90,
      store: 'Fashion Store',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
      category: 'Roupas',
      colors: ['Branco', 'Preto', 'Cinza'],
      sizes: ['P', 'M', 'G', 'GG'],
    ),
    Product(
      id: 'p3',
      name: 'Relógio Smartwatch',
      price: 899.90,
      store: 'Tech Store',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      category: 'Eletrônicos',
    ),
    Product(
      id: 'p4',
      name: 'Mochila Executiva',
      price: 249.90,
      store: 'Bags & Co',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
      category: 'Acessórios',
      colors: ['Preto', 'Marrom'],
    ),
  ];

  // NOTIFICATIONS
  static final List<models.Notification> notifications = [
    models.Notification(
      id: 'n1',
      type: 'like',
      title: 'Nova curtida',
      message: 'Ana Silva curtiu sua publicação',
      imageUrl: 'https://i.pravatar.cc/150?img=1',
      read: false,
      timestamp: DateTime.now().subtract(const Duration(minutes: 5)).toIso8601String(),
    ),
    models.Notification(
      id: 'n2',
      type: 'comment',
      title: 'Novo comentário',
      message: 'Carlos Santos comentou: "Que foto incrível!"',
      imageUrl: 'https://i.pravatar.cc/150?img=2',
      read: false,
      timestamp: DateTime.now().subtract(const Duration(hours: 1)).toIso8601String(),
    ),
    models.Notification(
      id: 'n3',
      type: 'follow',
      title: 'Novo seguidor',
      message: 'Maria Oliveira começou a seguir você',
      imageUrl: 'https://i.pravatar.cc/150?img=3',
      read: true,
      timestamp: DateTime.now().subtract(const Duration(hours: 3)).toIso8601String(),
    ),
  ];
}
