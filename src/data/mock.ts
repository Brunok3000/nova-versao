import {
  User,
  Post,
  Comment,
  Restaurant,
  Event,
  Place,
  Service,
  Product,
  Chat,
  Message,
  Testimonial,
  ItemReview,
} from '../types';
import { Layers, Utensils, Calendar, Map, ShoppingBag, Briefcase, Scissors } from 'lucide-react';


// Mock Users
export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Bruno',
  handle: '@bruno_user',
  avatar: 'https://randomuser.me/api/portraits/men/3.jpg', // Usando avatar do Bruno
  followers: 1200,
  following: 300,
  isVerified: true,
  isFollowing: false,
  friendshipStatus: 'none',
  accountType: 'user', // REVERTIDO PARA 'user' para iniciar como usuário final
  bio: 'Entusiasta de tecnologia e inovação. Sempre em busca de novas experiências.',
  location: 'São Paulo, Brasil',
  website: 'https://seusite.com',
  businessInfo: { // Adicionar businessInfo para o CURRENT_USER se ele for parceiro
    businessName: 'Loja do Bruno',
    businessCategory: 'Restaurante',
    servicesOffered: ['Delivery', 'Retirada'],
    productsOffered: ['Ingredientes Frescos', 'Bebidas'],
    contactEmail: 'contato@lojadobruno.com',
    contactPhone: '+55 11 98765-4321',
    bannerUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1950&q=80', // Added
    gallery: [ // Added
      'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=60',
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=60',
      'https://images.unsplash.com/photo-1565299585323-21d1d33679c6?auto=format&fit=crop&w=800&q=60',
    ],
  },
};

export const USERS: User[] = [
  CURRENT_USER,
  {
    id: 'u2',
    name: 'Alice Silva',
    handle: '@alicesilva',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    followers: 5000,
    following: 150,
    isVerified: true,
    isFollowing: true,
    friendshipStatus: 'friends',
    accountType: 'user',
    bio: 'Amante de viagens e gastronomia. Compartilhando minhas aventuras!',
    location: 'Rio de Janeiro, Brasil',
  },
  {
    id: 'u3',
    name: 'Carlos Eduardo', // Alterado para Carlos Eduardo para evitar conflito com Bruno
    handle: '@carloseduardo',
    avatar: 'https://randomuser.me/api/portraits/men/5.jpg', // Usando outro avatar
    followers: 800,
    following: 200,
    isVerified: false,
    isFollowing: false,
    friendshipStatus: 'none',
    accountType: 'user',
    bio: 'Desenvolvedor front-end e gamer nas horas vagas.',
    location: 'Belo Horizonte, Brasil',
  },
  {
    id: 'u4',
    name: 'Carla Dias',
    handle: '@carladias',
    avatar: 'https://randomuser.me/api/portraits/women/4.jpg',
    followers: 2500,
    following: 100,
    isVerified: true,
    isFollowing: true,
    friendshipStatus: 'friends',
    accountType: 'partner',
    bio: 'Chef de cozinha e proprietária do "Sabor da Terra".',
    location: 'São Paulo, Brasil',
    businessInfo: {
      businessName: 'Sabor da Terra',
      businessCategory: 'Restaurante',
      servicesOffered: ['Delivery', 'Catering'],
      contactEmail: 'contato@sabordaterra.com',
      contactPhone: '+55 11 91234-5678',
      productsOffered: ['Marmitas', 'Sobremesas Caseiras'], // Adicionado para exemplo B2B
    },
  },
  {
    id: 'u5',
    name: 'Daniel Rocha',
    handle: '@danielrocha',
    avatar: 'https://randomuser.me/api/portraits/men/5.jpg',
    followers: 100,
    following: 50,
    isVerified: false,
    isFollowing: false,
    friendshipStatus: 'pending',
    accountType: 'user',
    bio: 'Estudante de design e entusiasta de arte.',
    location: 'Porto Alegre, Brasil',
  },
];

// Mock Comments
export const COMMENTS: Comment[] = [
  {
    id: 'c1',
    user: USERS[1],
    content: 'Que lugar incrível! Preciso visitar!',
    timestamp: '2023-10-26T10:00:00Z',
    likes: 5,
    isLiked: false,
    dislikes: 0,
    isDisliked: false,
    replies: [],
  },
  {
    id: 'c2',
    user: USERS[2],
    content: 'Adorei a dica, vou experimentar!',
    timestamp: '2023-10-26T11:30:00Z',
    likes: 2,
    isLiked: true,
    dislikes: 0,
    isDisliked: false,
    replies: [
      {
        id: 'c3',
        user: USERS[0],
        content: 'Fico feliz que tenha gostado!',
        timestamp: '2023-10-26T12:00:00Z',
        likes: 1,
        isLiked: false,
        dislikes: 0,
        isDisliked: false,
        replies: [],
      },
    ],
  },
];

// Mock Posts
export const POSTS: Post[] = [
  {
    id: 'p1',
    user: USERS[0],
    content: 'Explorando novos sabores na cidade! 🍜 #gastronomia #foodie',
    image: 'https://source.unsplash.com/random/800x600?food',
    likes: 150,
    isLiked: true,
    dislikes: 2,
    isDisliked: false,
    comments: COMMENTS,
    timestamp: '2023-10-26T09:00:00Z',
  },
  {
    id: 'p2',
    user: USERS[1],
    content: 'Dia de trilha com vistas espetaculares! ⛰️ #natureza #aventura',
    image: 'https://source.unsplash.com/random/800x600?mountain',
    likes: 300,
    isLiked: false,
    dislikes: 0,
    isDisliked: false,
    comments: [],
    timestamp: '2023-10-25T14:00:00Z',
  },
  {
    id: 'p3',
    user: USERS[2],
    content: 'Novo setup para o trabalho remoto! 💻 #homeoffice #produtividade',
    image: 'https://source.unsplash.com/random/800x600?workspace',
    likes: 80,
    isLiked: false,
    dislikes: 1,
    isDisliked: false,
    comments: [],
    timestamp: '2023-10-24T18:00:00Z',
  },
  {
    id: 'p4',
    user: USERS[3],
    content: 'Receita nova no forno! Quem adivinha o que é? 😋 #culinaria #chef',
    image: 'https://source.unsplash.com/random/800x600?cooking',
    likes: 200,
    isLiked: true,
    dislikes: 0,
    isDisliked: false,
    comments: [],
    timestamp: '2023-10-23T11:00:00Z',
  },
];

// Mock Item Reviews
export const ITEM_REVIEWS: ItemReview[] = [
  {
    id: 'ir1',
    author: USERS[1],
    rating: 5,
    title: 'Experiência incrível!',
    comment: 'O melhor restaurante da cidade, comida deliciosa e atendimento impecável. Recomendo o risoto de camarão!',
    photos: ['https://source.unsplash.com/random/400x300?restaurant-food', 'https://source.unsplash.com/random/400x300?restaurant-interior'],
    timestamp: '2023-11-01T14:30:00Z',
  },
  {
    id: 'ir2',
    author: USERS[2],
    rating: 4,
    title: 'Bom, mas pode melhorar',
    comment: 'A comida estava boa, mas o tempo de espera foi um pouco longo. O ambiente é agradável.',
    photos: [],
    timestamp: '2023-10-29T19:00:00Z',
  },
  {
    id: 'ir3',
    author: USERS[0],
    rating: 5,
    title: 'Evento sensacional!',
    comment: 'Organização perfeita, bandas excelentes e muita energia. Mal posso esperar pelo próximo!',
    photos: ['https://source.unsplash.com/random/400x300?concert', 'https://source.unsplash.com/random/400x300?crowd'],
    timestamp: '2023-10-20T23:00:00Z',
  },
  {
    id: 'ir4',
    author: USERS[4],
    rating: 3,
    title: 'Produto ok',
    comment: 'O produto cumpre o que promete, mas a cor não era exatamente como na foto. Entrega rápida.',
    photos: ['https://source.unsplash.com/random/400x300?product-review'],
    timestamp: '2023-11-05T10:00:00Z',
  },
];


// Mock Restaurants
export const RESTAURANTS: Restaurant[] = [
  {
    id: 'r1',
    name: 'Sabor da Esquina',
    category: 'Brasileira',
    rating: 4.5,
    image: 'https://source.unsplash.com/random/800x600?restaurant,brazilian',
    deliveryTime: '30-45 min',
    minOrder: 25,
    hasFreeDelivery: true,
    coordinates: { lat: -23.55052, lng: -46.633309 },
    reviews: [ITEM_REVIEWS[0], ITEM_REVIEWS[1]], // Adicionando reviews
  },
  {
    id: 'r2',
    name: 'Pizzaria do Chefe',
    category: 'Pizza',
    rating: 4.8,
    image: 'https://source.unsplash.com/random/800x600?restaurant,pizza',
    deliveryTime: '40-50 min',
    minOrder: 30,
    hasFreeDelivery: false,
    coordinates: { lat: -23.56135, lng: -46.65601 },
    reviews: [],
  },
  {
    id: 'r3',
    name: 'Temaki Express',
    category: 'Japonesa',
    rating: 4.2,
    image: 'https://source.unsplash.com/random/800x600?restaurant,japanese',
    deliveryTime: '20-30 min',
    minOrder: 20,
    hasFreeDelivery: true,
    coordinates: { lat: -23.5489, lng: -46.6388 },
    reviews: [],
  },
  {
    id: 'r4',
    name: 'Burger Mania',
    category: 'Hamburgueria',
    rating: 4.6,
    image: 'https://source.unsplash.com/random/800x600?restaurant,burger',
    deliveryTime: '35-45 min',
    minOrder: 28,
    hasFreeDelivery: false,
    coordinates: { lat: -23.555, lng: -46.645 },
    reviews: [],
  },
];

// Mock Events
export const EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Festival de Música Urbana',
    date: '2023-12-15',
    location: 'Parque Ibirapuera',
    image: 'https://source.unsplash.com/random/800x600?concert,festival',
    price: 80.00,
    category: 'Música',
    tickets: [
      { id: 't1', name: 'Pista', sector: 'Geral', price: 80, available: 500 },
      { id: 't2', name: 'VIP', sector: 'Front Stage', price: 150, available: 100 },
    ],
    coordinates: { lat: -23.5871, lng: -46.6564 },
    reviews: [ITEM_REVIEWS[2]], // Adicionando reviews
  },
  {
    id: 'e2',
    title: 'Exposição de Arte Moderna',
    date: '2023-11-20',
    location: 'Pinacoteca do Estado',
    image: 'https://source.unsplash.com/random/800x600?art,museum',
    price: 25.00,
    category: 'Arte',
    tickets: [
      { id: 't3', name: 'Entrada', sector: 'Geral', price: 25, available: 200 },
    ],
    coordinates: { lat: -23.5363, lng: -46.6363 },
    reviews: [],
  },
  {
    id: 'e3',
    title: 'Workshop de Culinária Vegana',
    date: '2023-11-25',
    location: 'Casa do Saber',
    image: 'https://source.unsplash.com/random/800x600?cooking,vegan',
    price: 120.00,
    category: 'Culinária',
    tickets: [
      { id: 't4', name: 'Participação', sector: 'Geral', price: 120, available: 30 },
    ],
    coordinates: { lat: -23.561, lng: -46.656 },
    reviews: [],
  },
];

// Mock Places (Travel)
export const PLACES: Place[] = [
  {
    id: 'pl1',
    name: 'Hotel Vista Mar',
    location: 'Praia Grande, SP',
    rating: 4.7,
    image: 'https://source.unsplash.com/random/800x600?hotel,beach',
    price: 'R$ 350/noite',
    description: 'Hotel luxuoso com vista para o mar, piscina e spa.',
    rooms: [
      { id: 'rm1', name: 'Standard', price: 350, image: 'https://source.unsplash.com/random/400x300?hotel-room', capacity: 2, amenities: ['Wi-Fi', 'TV', 'Ar Condicionado'] },
      { id: 'rm2', name: 'Deluxe', price: 500, image: 'https://source.unsplash.com/random/400x300?luxury-room', capacity: 3, amenities: ['Wi-Fi', 'TV', 'Ar Condicionado', 'Varanda'] },
    ],
    coordinates: { lat: -24.0076, lng: -46.4098 },
    reviews: [],
  },
  {
    id: 'pl2',
    name: 'Pousada da Montanha',
    location: 'Campos do Jordão, SP',
    rating: 4.5,
    image: 'https://source.unsplash.com/random/800x600?pousada,mountain',
    price: 'R$ 280/noite',
    description: 'Aconchegante pousada nas montanhas, com lareira e café da manhã colonial.',
    rooms: [
      { id: 'rm3', name: 'Chalé', price: 280, image: 'https://source.unsplash.com/random/400x300?chalet', capacity: 2, amenities: ['Lareira', 'Wi-Fi', 'Aquecedor'] },
    ],
    coordinates: { lat: -22.7396, lng: -45.594 },
    reviews: [],
  },
];

// Mock Services
export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Eletricista 24h',
    type: 'Reparos Elétricos',
    rating: 4.9,
    image: 'https://source.unsplash.com/random/800x600?electrician',
    address: 'Rua das Flores, 123',
    isOpen: true,
    coordinates: { lat: -23.560, lng: -46.640 },
    reviews: [],
  },
  {
    id: 's2',
    name: 'Limpeza Residencial',
    type: 'Serviços Domésticos',
    rating: 4.7,
    image: 'https://source.unsplash.com/random/800x600?cleaning-service',
    address: 'Av. Paulista, 1000',
    isOpen: true,
    coordinates: { lat: -23.561, lng: -46.656 },
    reviews: [],
  },
];

// Mock Products (Shopping)
export const PRODUCTS: Product[] = [
  {
    id: 'pr1',
    name: 'Fone de Ouvido Bluetooth',
    price: 199.90,
    store: 'Tech Store',
    image: 'https://source.unsplash.com/random/800x600?headphones',
    category: 'Eletrônicos',
    colors: ['Preto', 'Branco', 'Azul'],
    reviews: [ITEM_REVIEWS[3]], // Adicionando reviews
  },
  {
    id: 'pr2',
    name: 'Camiseta Algodão Premium',
    price: 79.90,
    store: 'Moda Urbana',
    image: 'https://source.unsplash.com/random/800x600?tshirt',
    category: 'Vestuário',
    colors: ['Cinza', 'Verde', 'Vermelho'],
    sizes: ['P', 'M', 'G', 'GG'],
    reviews: [],
  },
  {
    id: 'pr3',
    name: 'Livro: O Guia do Mochileiro',
    price: 45.00,
    store: 'Livraria Central',
    image: 'https://source.unsplash.com/random/800x600?book',
    category: 'Livros',
    reviews: [],
  },
];

// Mock Chats
export const CHATS: Chat[] = [
  {
    chatId: 'chat1',
    customerName: 'Alice Silva',
    customerAvatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    lastMessage: 'Olá, gostaria de saber sobre o pedido #1234.',
    timestamp: '2023-11-07T10:30:00Z',
    unreadCount: 1,
    isPinned: true,
    isMuted: false,
    customerId: 'u2',
  },
  {
    chatId: 'chat2',
    customerName: 'Bruno Costa', // Alterado para Bruno Costa
    customerAvatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    lastMessage: 'Qual o horário de funcionamento hoje?',
    timestamp: '2023-11-07T09:15:00Z',
    unreadCount: 0,
    isPinned: false,
    isMuted: false,
    customerId: 'u3',
  },
  {
    chatId: 'chat3',
    customerName: 'Daniel Rocha',
    customerAvatar: 'https://randomuser.me/api/portraits/men/5.jpg',
    lastMessage: 'Recebi o produto, muito obrigado!',
    timestamp: '2023-11-06T18:00:00Z',
    unreadCount: 0,
    isPinned: false,
    isMuted: true,
    customerId: 'u5',
  },
];

// Mock Messages for a specific chat (e.g., chat1)
export const CHAT_MESSAGES: Message[] = [
  {
    id: 'msg1',
    text: 'Olá, gostaria de saber sobre o pedido #1234.',
    timestamp: '2023-11-07T10:28:00Z',
    senderId: 'u2', // Alice
  },
  {
    id: 'msg2',
    text: 'Olá Alice! O pedido #1234 está a caminho e deve chegar em 15 minutos.',
    timestamp: '2023-11-07T10:30:00Z',
    senderId: 'p_u1', // PARTNER_USER (Partner)
  },
];

// Mock Testimonials
export const MY_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test1',
    author: USERS[1], // Alice
    toUserId: CURRENT_USER.id, // Testimonial for Bruno (CURRENT_USER)
    content: 'O serviço foi excelente e superou minhas expectativas! Recomendo a todos.',
    status: 'approved',
    timestamp: '2023-10-01T10:00:00Z',
  },
  {
    id: 'test2',
    author: USERS[2], // Carlos
    toUserId: CURRENT_USER.id, // Testimonial for Bruno (CURRENT_USER)
    content: 'Tive um pequeno problema com a entrega, mas foi rapidamente resolvido. Bom atendimento.',
    status: 'pending',
    timestamp: '2023-10-05T14:00:00Z',
  },
  {
    id: 'test3',
    author: USERS[4], // Daniel
    toUserId: USERS[1].id, // Testimonial for Alice
    content: 'Produto de alta qualidade e chegou antes do prazo. Muito satisfeito!',
    status: 'approved',
    timestamp: '2023-10-10T11:30:00Z',
  },
];

// Mock data for Portal categories and sub-filters
export const PORTAL_CATEGORIES = [
  { id: 'all', name: 'Todas as Categorias', icon: Layers, searchType: 'all' },
  { id: 'delivery', name: 'Restaurantes & Delivery', icon: Utensils, searchType: 'restaurant' },
  { id: 'events', name: 'Eventos & Ingressos', icon: Calendar, searchType: 'event' },
  { id: 'travel', name: 'Viagens & Hotéis', icon: Map, searchType: 'place' },
  { id: 'services', name: 'Serviços', icon: Scissors, searchType: 'service' },
  { id: 'shop', name: 'Shopping', icon: ShoppingBag, searchType: 'product' },
  { id: 'partner', name: 'Parceiros B2B', icon: Briefcase, searchType: 'partner' },
];

export const SUB_FILTERS_DATA: Record<string, { label: string; options: string[] }> = {
  delivery: {
    label: 'Tipo de Cozinha',
    options: ['Todas', 'Brasileira', 'Japonesa', 'Italiana', 'Mexicana', 'Vegetariana', 'Fast Food'],
  },
  events: {
    label: 'Gênero do Evento',
    options: ['Todos', 'Música', 'Arte', 'Esportes', 'Teatro', 'Workshop', 'Infantil'],
  },
  travel: {
    label: 'Tipo de Hospedagem',
    options: ['Todas', 'Hotéis', 'Pousadas', 'Resorts', 'Hostels', 'Apartamentos'],
  },
  services: {
    label: 'Área de Serviço',
    options: ['Todas', 'Beleza', 'Saúde', 'Reparos', 'Consultoria', 'Educação', 'Automotivo'],
  },
  shop: {
    label: 'Departamento',
    options: ['Todos', 'Eletrônicos', 'Vestuário', 'Livros', 'Casa e Decoração', 'Esportes', 'Beleza'],
  },
  partner: {
    label: 'Tipo de Negócio',
    options: ['Todos', 'Restaurante', 'Fornecedor de Alimentos', 'Agência de Marketing', 'Logística', 'Tecnologia'],
  },
};

// Mock data for Partner User (used in chat and other partner-specific contexts)
export const PARTNER_USER: User = {
  id: 'p_u1',
  name: 'Loja do Bruno', // RENOMEADO
  handle: '@lojadobruno', // HANDLE ATUALIZADO
  avatar: 'https://source.unsplash.com/random/100x100?store-logo',
  followers: 1500,
  following: 50,
  isVerified: true,
  isFollowing: false,
  friendshipStatus: 'none',
  accountType: 'partner',
  bio: 'Oferecendo os melhores produtos e serviços com qualidade e agilidade.',
  location: 'São Paulo, Brasil',
  website: 'https://lojadobruno.com', // WEBSITE ATUALIZADO
  businessInfo: {
    businessName: 'Loja do Bruno', // RENOMEADO
    businessCategory: 'Restaurante',
    servicesOffered: ['Delivery', 'Retirada'],
    productsOffered: ['Ingredientes Frescos', 'Bebidas'],
    contactEmail: 'contato@lojadobruno.com', // EMAIL ATUALIZADO
    contactPhone: '+55 11 98765-4321',
    bannerUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1950&q=80', // Added
    gallery: [ // Added
      'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=800&q=60',
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=60',
      'https://images.unsplash.com/photo-1565299585323-21d1d33679c6?auto=format&fit=crop&w=800&q=60',
    ],
  },
};

// Mock data for Partner Chats (used in PartnerChat.tsx)
export const PARTNER_CHATS: Chat[] = [
  {
    chatId: 'chat1',
    customerName: 'Alice Silva',
    customerAvatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    lastMessage: 'Olá, gostaria de saber sobre o pedido #1234.',
    timestamp: '10:30',
    unreadCount: 1,
    isPinned: true,
    isMuted: false,
    customerId: 'u2',
  },
  {
    chatId: 'chat2',
    customerName: 'Bruno Costa',
    customerAvatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    lastMessage: 'Qual o horário de funcionamento hoje?',
    timestamp: '09:15',
    unreadCount: 0,
    isPinned: false,
    isMuted: false,
    customerId: 'u3',
  },
];

// Mock data for Partner Reports
export const REPORTS_DATA = {
  kpiData: {
    totalRevenue: { value: 12450.75, change: 12, period: 'mês passado' },
    newCustomers: { value: 150, change: 8, period: 'mês passado' },
    averageOrderValue: { value: 83.00, change: 5, period: 'mês passado' },
    conversionRate: { value: 4.2, change: 1.5, period: 'mês passado' },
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
    { name: 'Pizza Calabresa', sales: 300, fill: '#0088FE' },
    { name: 'X-Bacon Supremo', sales: 200, fill: '#00C49F' },
    { name: 'Suco de Laranja', sales: 150, fill: '#FFBB28' },
    { name: 'Combo Família', sales: 100, fill: '#FF8042' },
  ],
  customerDemographics: {
    byAge: [
      { name: '18-24', value: 20 },
      { name: '25-34', value: 40 },
      { name: '35-44', value: 25 },
      { name: '45+', value: 15 },
    ],
    byGender: [
      { name: 'Feminino', value: 55, fill: '#8884d8' },
      { name: 'Masculino', value: 40, fill: '#82ca9d' },
      { name: 'Outro', value: 5, fill: '#ffc658' },
    ],
  },
  trafficSource: [
    { name: 'Orgânico', value: 40, fill: '#0088FE' },
    { name: 'Redes Sociais', value: 30, fill: '#00C49F' },
    { name: 'Anúncios Pagos', value: 20, fill: '#FFBB28' },
    { name: 'Direto', value: 10, fill: '#FF8042' },
  ],
};

// Mock Other Users (excluding CURRENT_USER)
export const OTHER_USERS: User[] = USERS.filter(user => user.id !== CURRENT_USER.id);