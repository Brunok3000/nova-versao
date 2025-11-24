import { Place, Event, Post, Restaurant, User } from '../types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Dualite User',
  username: '@dualite_user',
  email: 'user@dualite.dev',
  bio: 'Explorador de mundos & Crítico gastronômico. Apaixonado por tecnologia e boas experiências.',
  avatar: 'https://i.pravatar.cc/150?u=dualite',
  role: 'partner', // Can switch
  followers: 1205,
  following: 450
};

// --- TRAVEL DATA ---
export const PLACES: Place[] = [
  {
    id: '1',
    name: 'Copacabana Palace, A Belmond Hotel',
    type: 'hotel',
    rating: 5,
    reviewCount: 5432,
    location: 'Rio de Janeiro, Brasil',
    priceLevel: '$$$$',
    priceRange: 'R$ 2.500 - R$ 5.000',
    image: 'https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    images: [],
    description: 'Luxo atemporal de frente para a praia. O hotel mais icônico do Rio de Janeiro oferece gastronomia premiada e serviço impecável.',
    amenities: ['Piscina', 'Spa', 'Wi-Fi Gratuito', 'Restaurante Estrelado'],
    ranking: 'Nº 1 de 540 hotéis',
    reviews: [],
    // Capabilities
    hasHotelReservation: true,
    hasTableReservation: true, // Tem restaurante dentro
    hasEvents: true // Tem salão de festas
  },
  {
    id: '2',
    name: 'Cristo Redentor',
    type: 'attraction',
    rating: 5,
    reviewCount: 89000,
    location: 'Rio de Janeiro, Brasil',
    priceLevel: '$$',
    image: 'https://images.unsplash.com/photo-1598981493900-2467c2b51e68?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    images: [],
    description: 'Uma das Sete Maravilhas do Mundo Moderno.',
    amenities: ['Vista Panorâmica'],
    ranking: 'Nº 1 de 750 atrações',
    reviews: [],
    hasEvents: false
  }
];

// --- EVENTS DATA ---
export const EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Festival de Verão 2025',
    date: '2025-11-15T14:00:00',
    location: 'Parque Ibirapuera',
    city: 'São Paulo, SP',
    image: 'https://images.unsplash.com/photo-1459749411177-287ce3274392?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Show',
    price: 150.00,
    organizer: 'Live Nation',
    organizerId: 'p1'
  },
  {
    id: 'e2',
    title: 'Workshop de React Avançado',
    date: '2025-10-20T09:00:00',
    location: 'Online',
    city: 'Online',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Curso',
    price: 0,
    organizer: 'Dualite Devs',
    organizerId: 'p2'
  },
  {
    id: 'e3',
    title: 'Stand-up Comedy Night',
    date: '2025-10-25T20:00:00',
    location: 'Teatro Gazeta',
    city: 'São Paulo, SP',
    image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Teatro',
    price: 60.00,
    organizer: 'Comedy Club',
    organizerId: 'p3'
  }
];

// --- SOCIAL DATA ---
export const POSTS: Post[] = [
  {
    id: 'p1',
    author: { id: 'u2', name: 'Ana Clara', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d' },
    content: 'Acabei de chegar no Rio! Que cidade maravilhosa 🏖️☀️ #ferias #rj',
    image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    likes: 124,
    comments: 12,
    shares: 2,
    timestamp: '2 h'
  },
  {
    id: 'p2',
    author: { id: 'u3', name: 'Carlos Eduardo', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
    content: 'Alguém tem indicação de bons restaurantes de sushi na Zona Sul?',
    likes: 15,
    comments: 24,
    shares: 0,
    timestamp: '5 h'
  }
];

// --- DELIVERY DATA ---
export const RESTAURANTS: Restaurant[] = [
  {
    id: 'r1',
    name: 'Méqui - Av. Paulista',
    category: 'Lanches',
    rating: 4.8,
    deliveryTime: '25-35 min',
    deliveryFee: 5.99,
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    hasDelivery: true,
    hasTableReservation: false, // Fast food geralmente não reserva
    menu: [
      {
        category: 'Destaques',
        items: [
          { id: 'm1', name: 'Big Mac', description: 'Dois hambúrgueres, alface, queijo, molho especial...', price: 24.90, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
          { id: 'm2', name: 'McChicken', description: 'Frango empanado, maionese e alface.', price: 22.90, image: 'https://images.unsplash.com/photo-1619250907688-c69602933c05?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' }
        ]
      },
      {
        category: 'Acompanhamentos',
        items: [
          { id: 'm3', name: 'Batata Frita Média', description: 'Crocante e salgadinha.', price: 12.90, image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' }
        ]
      }
    ]
  },
  {
    id: 'r2',
    name: 'Sushi House',
    category: 'Japonesa',
    rating: 4.5,
    deliveryTime: '40-50 min',
    deliveryFee: 0,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1553621042-f6e147245754?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    hasDelivery: true,
    hasTableReservation: true, // Restaurante japonês aceita reserva
    menu: [
      {
        category: 'Combinados',
        items: [
          { id: 's1', name: 'Combo Salmão 20', description: '20 peças variadas de salmão.', price: 69.90, image: 'https://images.unsplash.com/photo-1617196034496-64ac796002bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' }
        ]
      }
    ]
  },
  {
    id: 'r3',
    name: 'Pizzaria do Bairro',
    category: 'Pizza',
    rating: 4.2,
    deliveryTime: '30-40 min',
    deliveryFee: 7.50,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    banner: 'https://images.unsplash.com/photo-1574126154517-d1e0d89e7344?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    hasDelivery: true,
    hasTableReservation: true,
    menu: []
  }
];
