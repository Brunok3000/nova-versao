import { Post, Restaurant, Event, Place, Service, Product, User, Testimonial, PartnerChat, ChatMessage } from '../types';
import { Utensils, CalendarClock, Calendar, Map, ShoppingBag, Briefcase } from 'lucide-react'; // Importar Briefcase

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Dualite User',
  handle: '@dualite',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  followers: 1240,
  following: 450,
  isVerified: true,
  bio: 'Explorador digital e amante de gastronomia. Sempre em busca do próximo grande evento. 🚀',
  location: 'São Paulo, BR',
  website: 'dualite.dev',
  accountType: 'user'
};

export const PARTNER_USER: User = {
  id: 'p1',
  name: 'Dualite Pizza',
  handle: '@dualitepizza',
  avatar: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
  followers: 5600,
  following: 12,
  isVerified: true,
  bio: 'A melhor pizza artesanal da cidade. Ingredientes frescos e massa de fermentação natural. 🍕',
  location: 'Rua Augusta, 1500',
  website: 'pizza.dualite.dev',
  accountType: 'partner',
  businessInfo: { // Adicionando informações de negócio
    businessName: 'Dualite Pizza & Cia.',
    businessCategory: 'Restaurante',
    servicesOffered: ['Delivery', 'Retirada no Local', 'Eventos Corporativos'],
    productsOffered: ['Pizzas', 'Esfihas', 'Bebidas'],
    contactEmail: 'contato@dualitepizza.dev',
    contactPhone: '(11) 98765-4321'
  }
};

// Outros usuários para simulação
export const OTHER_USERS: User[] = [
  {
    id: 'u2',
    name: 'Isabela Costa',
    handle: '@isabela.c',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    followers: 890,
    following: 120,
    isFollowing: false,
    friendshipStatus: 'none',
    accountType: 'user'
  },
  {
    id: 'u3',
    name: 'Tech Daily',
    handle: '@techdaily',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80',
    isVerified: true,
    followers: 50000,
    following: 10,
    isFollowing: true,
    friendshipStatus: 'friends',
    accountType: 'user'
  },
  { // Novo usuário parceiro mockado para busca
    id: 'p2',
    name: 'Fornecedor de Queijos Premium',
    handle: '@queijospremium',
    avatar: 'https://images.unsplash.com/photo-1586716402203-7921974737c8?auto=format&fit=crop&w=150&q=80',
    followers: 150,
    following: 5,
    isVerified: true,
    bio: 'Distribuidor de queijos finos para restaurantes e pizzarias. Qualidade e sabor garantidos.',
    location: 'São Paulo, BR',
    website: 'queijospremium.dev',
    accountType: 'partner',
    businessInfo: {
      businessName: 'Queijos Premium Ltda.',
      businessCategory: 'Fornecedor',
      servicesOffered: ['Entrega B2B', 'Consultoria de Produtos'],
      productsOffered: ['Mussarela Especial', 'Queijo Brie', 'Parmesão Artesanal'],
      contactEmail: 'vendas@queijospremium.dev',
      contactPhone: '(11) 91234-5678'
    }
  }
];

export const PARTNER_CHATS: PartnerChat[] = [
  {
    chatId: 'chat1',
    customerName: OTHER_USERS[0].name,
    customerAvatar: OTHER_USERS[0].avatar,
    lastMessage: 'Olá! Tenho uma dúvida sobre meu pedido #1234. Ele já saiu para entrega?',
    timestamp: '10:45',
    unreadCount: 2,
    isPinned: false,
    isMuted: false,
    customerId: OTHER_USERS[0].id,
  },
  {
    chatId: 'chat2',
    customerName: OTHER_USERS[1].name,
    customerAvatar: OTHER_USERS[1].avatar,
    lastMessage: 'Vocês teriam a opção de pizza com borda recheada?',
    timestamp: 'Ontem',
    unreadCount: 0,
    isPinned: false,
    isMuted: false,
    customerId: OTHER_USERS[1].id,
  },
];

export const CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg1',
    chatId: 'chat1',
    sender: OTHER_USERS[0],
    content: 'Olá! Tenho uma dúvida sobre meu pedido #1234. Ele já saiu para entrega?',
    timestamp: '10:45'
  },
  {
    id: 'msg2',
    chatId: 'chat1',
    sender: PARTNER_USER, 
    content: 'Olá, Isabela! Verifiquei aqui e seu pedido já está a caminho. O entregador deve chegar em cerca de 15 minutos.',
    timestamp: '10:46'
  },
    {
    id: 'msg3',
    chatId: 'chat1',
    sender: OTHER_USERS[0],
    content: 'Ótimo, muito obrigada!',
    timestamp: '10:47'
  },
  {
    id: 'msg4',
    chatId: 'chat2',
    sender: OTHER_USERS[1],
    content: 'Vocês teriam a opção de pizza com borda recheada?',
    timestamp: 'Ontem'
  },
];

export const POSTS: Post[] = [
  {
    id: 'p1',
    user: OTHER_USERS[0],
    content: 'Fim de semana incrível explorando as cachoeiras de Minas! 🌿✨ #natureza #viagem',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    likes: 245,
    isLiked: false,
    dislikes: 0,
    isDisliked: false,
    timestamp: '2h',
    comments: [
      {
        id: 'c1',
        user: CURRENT_USER,
        content: 'Que lugar maravilhoso! Onde fica exatamente?',
        timestamp: '1h',
        likes: 5,
        isLiked: false,
        dislikes: 0,
        isDisliked: false,
        replies: [
           {
             id: 'c1-r1',
             user: OTHER_USERS[0],
             content: 'Fica perto de Capitólio! Vale muito a pena.',
             timestamp: '30min',
             likes: 2,
             isLiked: true,
             dislikes: 0,
             isDisliked: false,
             replies: []
           }
        ]
      }
    ]
  },
  {
    id: 'p2',
    user: OTHER_USERS[1],
    content: 'O novo design system do Rede está simplesmente de outro mundo. Minimalismo e funcionalidade em perfeita harmonia.',
    likes: 1200,
    isLiked: true,
    dislikes: 2,
    isDisliked: false,
    timestamp: '5h',
    comments: []
  }
];

export const MY_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: OTHER_USERS[0],
    content: 'Trabalhar com o Dualite foi uma experiência transformadora. Profissional incrível!',
    status: 'approved',
    timestamp: '2 dias atrás'
  },
  {
    id: 't2',
    author: OTHER_USERS[1],
    content: 'Melhor parceiro de código que já tive. Recomendo demais.',
    status: 'pending', // Pendente de aprovação
    timestamp: 'Hoje'
  }
];

// Mantenha o restante das exportações (RESTAURANTS, EVENTS, etc.) inalteradas
export const RESTAURANTS: Restaurant[] = [
  {
    id: 'r1',
    name: 'Hokkaido Sushi',
    category: 'Japonesa',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    deliveryTime: '30-40 min',
    minOrder: 50,
    hasFreeDelivery: true,
    coordinates: { lat: -23.561684, lng: -46.655981 }
  },
  {
    id: 'r2',
    name: 'Burger & Co.',
    category: 'Hambúrguer',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    deliveryTime: '25-35 min',
    minOrder: 30,
    hasFreeDelivery: false,
    coordinates: { lat: -23.550520, lng: -46.633308 }
  }
];

export const EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Neon Lights Festival',
    date: '15 Nov • 20:00',
    location: 'Arena Allianz',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    price: 180,
    category: 'Música',
    coordinates: { lat: -23.527343, lng: -46.678682 },
    tickets: [
      { id: 't1', sector: 'Pista Premium', name: 'Inteira', price: 360, available: 100 },
      { id: 't2', sector: 'Pista Premium', name: 'Meia-Entrada', price: 180, description: 'Estudantes, Idosos e PNE', available: 50 },
      { id: 't3', sector: 'Pista Premium', name: 'Ingresso Social', price: 200, description: 'Mediante doação de 1kg de alimento', available: 50 },
      { id: 't4', sector: 'Camarote Open Bar', name: 'Único', price: 650, description: 'Bebidas e comida inclusas. +18 anos', available: 20 },
    ]
  },
  {
    id: 'e2',
    title: 'Tech Summit 2025',
    date: '20 Out • 09:00',
    location: 'Centro de Convenções',
    image: 'https://images.unsplash.com/photo-1540575467063-178a509324fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
    price: 450,
    category: 'Tecnologia',
    coordinates: { lat: -23.513849, lng: -46.627836 },
    tickets: [
      { id: 't5', sector: 'Auditório Principal', name: 'Passe Completo', price: 450, available: 200 },
      { id: 't6', sector: 'Auditório Principal', name: 'Estudante', price: 225, description: 'Obrigatório comprovante de matrícula', available: 50 },
      { id: 't7', sector: 'Área VIP', name: 'Networking Pass', price: 890, description: 'Acesso ao lounge exclusivo e jantar', available: 10 },
    ]
  }
];

export const PLACES: Place[] = [
  {
    id: 't1',
    name: 'Copacabana Palace',
    location: 'Rio de Janeiro',
    image: 'https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    rating: 5.0,
    price: '$$$$',
    description: 'O hotel mais icônico do Rio de Janeiro, frente para o mar de Copacabana. Luxo, história e sofisticação.',
    coordinates: { lat: -22.967316, lng: -43.179188 },
    rooms: [
      { 
        id: 'r1', name: 'Suíte Vista Cidade', price: 1850, capacity: 2, 
        image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=400&q=80',
        amenities: ['Wi-Fi', 'Café da Manhã', 'Banheira'], 
        description: 'Quarto espaçoso com vista para a cidade maravilhosa.' 
      },
      { 
        id: 'r2', name: 'Suíte Vista Mar', price: 2450, capacity: 2, 
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80',
        amenities: ['Wi-Fi', 'Café da Manhã', 'Varanda', 'Jacuzzi'], 
        description: 'Acorde com a brisa do mar e uma vista inesquecível de Copacabana.' 
      }
    ]
  },
  {
    id: 't2',
    name: 'Pousada do Sol',
    location: 'Bahia',
    image: 'https://images.unsplash.com/photo-1571896349842-33c5276199d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    price: '$$$',
    description: 'Refúgio tropical com bangalôs privativos e acesso direto à praia. Perfeito para relaxar.',
    coordinates: { lat: -16.467377, lng: -39.071949 },
    rooms: [
      { 
        id: 'r3', name: 'Bangalô Jardim', price: 450, capacity: 2, 
        image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=400&q=80',
        amenities: ['Rede', 'Ar Condicionado', 'Frigobar'], 
        description: 'Charme e privacidade em meio à natureza.' 
      },
      { 
        id: 'r4', name: 'Bangalô Frente Mar', price: 680, capacity: 3, 
        image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=400&q=80',
        amenities: ['Rede', 'Ar Condicionado', 'Acesso à Praia', 'Café no Quarto'], 
        description: 'Pé na areia com todo conforto que você merece.' 
      }
    ]
  },
  {
    id: 't3',
    name: 'Mountain View Resort',
    location: 'Campos do Jordão',
    image: 'https://images.unsplash.com/photo-1519449556851-5720b33024e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    price: '$$$$',
    description: 'Clima de montanha, lareira e vinhos. A experiência de inverno definitiva.',
    coordinates: { lat: -22.739722, lng: -45.591389 },
    rooms: [
      { 
        id: 'r5', name: 'Chalé Alpino', price: 980, capacity: 4, 
        image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=400&q=80',
        amenities: ['Lareira', 'Aquecedor', 'Vinho de Boas-vindas'], 
        description: 'Perfeito para famílias ou casais que buscam aconchego.' 
      }
    ]
  }
];

export const SERVICES: Service[] = [
  { 
    id: 's1', 
    name: 'Barbearia Vintage', 
    type: 'Beleza', 
    rating: 4.9, 
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=1000',
    address: 'Rua Augusta, 1200',
    isOpen: true,
    coordinates: { lat: -23.556275, lng: -46.658248 }
  },
  {
    id: 's2',
    name: 'Clínica Bem Estar', 
    type: 'Saúde',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000',
    address: 'Av. Paulista, 2000',
    isOpen: true,
    coordinates: { lat: -23.559341, lng: -46.658555 }
  },
  {
    id: 's3', 
    name: 'Personal Trainer Pro', 
    type: 'Fitness', 
    rating: 4.8, 
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000',
    address: 'Smart Fit Jardins',
    isOpen: false,
    coordinates: { lat: -23.566981, lng: -46.652913 }
  },
];

export const PRODUCTS: Product[] = [
  { 
    id: 'p1', 
    name: 'Kit Skin Care Natural', 
    price: 129.90, 
    store: 'Natura Vida', 
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=1000',
    category: 'Beleza',
    description: 'Kit completo para cuidados diários com a pele. Inclui sabonete, tônico e hidratante feitos com ingredientes 100% naturais.',
    sizes: ['Padrão']
  },
  {
    id: 'p2', 
    name: 'Café Especial 500g', 
    price: 45.00, 
    store: 'Coffee Lab', 
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=1000',
    category: 'Alimentos',
    description: 'Grãos selecionados de alta altitude. Notas de chocolate e caramelo.',
    sizes: ['Grão', 'Moído']
  },
  {
    id: 'p3', 
    name: 'Tênis Running Pro', 
    price: 399.90, 
    store: 'Sport Center', 
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000',
    category: 'Esportes',
    colors: ['#ef4444', '#3b82f6', '#000000'],
    sizes: ['38', '39', '40', '41', '42', '43'],
    description: 'Tecnologia de amortecimento avançada para sua melhor performance em corridas de rua ou esteira.'
  },
  { 
    id: 'p4', 
    name: 'Fone Bluetooth Noise Cancelling', 
    price: 899.00, 
    store: 'Tech Store', 
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000',
    category: 'Eletrônicos',
    colors: ['#000000', '#ffffff', '#52525b'],
    description: 'Isolamento acústico ativo e bateria de 30 horas. Som de alta fidelidade.'
  },
];

export const PORTAL_CATEGORIES = [
  { id: 'delivery', name: 'Delivery', icon: Utensils, searchType: 'restaurant' },
  { id: 'services', name: 'Serviços', icon: CalendarClock, searchType: 'service' },
  { id: 'events', name: 'Eventos', icon: Calendar, searchType: 'event' },
  { id: 'travel', name: 'Viagens', icon: Map, searchType: 'place' },
  { id: 'shop', name: 'Shopping', icon: ShoppingBag, searchType: 'product' },
  { id: 'partners', name: 'Parceiros', icon: Briefcase, searchType: 'partner' }, // Nova categoria
];

export const SUB_FILTERS_DATA: Record<string, { label: string; options: string[] }> = {
  delivery: {
    label: 'Tipo de Cozinha',
    options: ['Brasileira', 'Japonesa', 'Italiana', 'Lanches', 'Doces', 'Saudável']
  },
  services: {
    label: 'Categoria',
    options: ['Cabelo', 'Barba', 'Manicure', 'Massagem', 'Médico', 'Dentista', 'Personal Trainer']
  },
  events: {
    label: 'Gênero',
    options: ['Show', 'Teatro', 'Stand-up', 'Workshop', 'Esporte', 'Infantil']
  },
  travel: {
    label: 'Tipo de Hospedagem',
    options: ['Hotel', 'Pousada', 'Resort', 'Hostel', 'Apartamento']
  },
  shop: {
    label: 'Departamento',
    options: ['Eletrônicos', 'Roupas', 'Beleza', 'Casa', 'Esportes']
  },
  partners: { // Novos sub-filtros para parceiros
    label: 'Tipo de Negócio',
    options: ['Restaurante', 'Fornecedor', 'Serviços B2B', 'Distribuidor', 'Agência de Eventos']
  }
};

export const REPORTS_DATA = {
  kpiData: {
    totalRevenue: { value: 45231.89, change: 12.5, period: 'últimos 30 dias' },
    newCustomers: { value: 120, change: 8, period: 'últimos 30 dias' },
    averageOrderValue: { value: 89.50, change: -2.1, period: 'últimos 30 dias' },
    conversionRate: { value: 4.5, change: 0.3, period: 'últimos 30 dias' },
  },
  salesOverTime: [
    { name: 'Jan', sales: 4000 },
    { name: 'Fev', sales: 3000 },
    { name: 'Mar', sales: 5000 },
    { name: 'Abr', sales: 4500 },
    { name: 'Mai', sales: 6000 },
    { name: 'Jun', sales: 5500 },
    { name: 'Jul', sales: 7000 },
  ],
  topProducts: [
    { name: 'Pizza Calabresa', sales: 1200, fill: '#8884d8' },
    { name: 'Pizza 4 Queijos', sales: 980, fill: '#82ca9d' },
    { name: 'Pizza Frango Catupiry', sales: 750, fill: '#ffc658' },
    { name: 'Refrigerante 2L', sales: 500, fill: '#ff8042' },
    { name: 'Outros', sales: 800, fill: '#d0ed57' },
  ],
   customerDemographics: {
    byAge: [
      { name: '18-24', value: 30 },
      { name: '25-34', value: 45 },
      { name: '35-44', value: 15 },
      { name: '45+', value: 10 },
    ],
    byGender: [
      { name: 'Feminino', value: 55 },
      { name: 'Masculino', value: 40 },
      { name: 'Outro', value: 5 },
    ],
  },
  trafficSource: [
    { name: 'Direto', value: 400, fill: '#0088FE' },
    { name: 'Google', value: 300, fill: '#00C49F' },
    { name: 'Instagram', value: 200, fill: '#FFBB28' },
    { name: 'Blog', value: 100, fill: '#FF8042' },
  ],
};

export const SMART_PRICING_SUGGESTIONS = [
  {
    id: 'prod1',
    name: 'Pizza Calabresa',
    image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=200&q=80',
    category: 'Pizzas Salgadas',
    currentPrice: 48.00,
    suggestedPrice: 52.50,
    reason: 'Alta demanda no seu bairro e baixa concorrência neste sabor. Aumento de 9% pode otimizar a receita sem impactar significativamente o volume de vendas.',
    confidence: 'high',
    expectedImpact: {
      revenue: 9, // % de aumento
      orders: -2, // % de queda
    }
  },
  {
    id: 'prod2',
    name: 'Refrigerante 2L',
    image: 'https://images.unsplash.com/photo-1554866585-CD94860890b7?auto=format&fit=crop&w=200&q=80',
    category: 'Bebidas',
    currentPrice: 12.00,
    suggestedPrice: 11.00,
    reason: 'Preço acima da média dos concorrentes locais. Reduzir o preço pode aumentar o volume de vendas de bebidas e o valor total do carrinho.',
    confidence: 'medium',
    expectedImpact: {
      revenue: 5, // % de aumento
      orders: 15, // % de aumento
    }
  },
  {
    id: 'prod3',
    name: 'Pizza Doce de Nutella',
    image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=200&q=80',
    category: 'Pizzas Doces',
    currentPrice: 55.00,
    suggestedPrice: 55.00,
    reason: 'O preço atual está competitivo e bem posicionado no mercado. Nenhuma alteração é recomendada no momento.',
    confidence: 'high',
    expectedImpact: {
      revenue: 0,
      orders: 0,
    }
  },
];