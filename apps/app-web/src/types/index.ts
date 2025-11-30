export interface BusinessInfo {
  businessName?: string;
  businessCategory?: string; // Ex: 'Restaurante', 'Fornecedor de Ingredientes', 'Agência de Eventos'
  servicesOffered?: string[]; // Ex: ['Delivery', 'Catering', 'Consultoria']
  productsOffered?: string[]; // Ex: ['Queijos Artesanais', 'Bebidas Premium']
  contactEmail?: string;
  contactPhone?: string;
  bannerUrl?: string; // NEW
  gallery?: string[]; // NEW
}

export interface User {
  id: string;
  name: string;
  handle: string;
  email: string; // Made required
  avatar: string;
  followers: number;
  following: number;
  isVerified?: boolean;
  isFollowing?: boolean;
  friendshipStatus?: 'none' | 'pending' | 'friends';
  accountType?: 'user' | 'partner';
  bio?: string;
  location?: string;
  website?: string;
  businessInfo?: BusinessInfo; // Novo campo para informações de negócio
}

export interface Comment {
  id: string;
  user: User;
  content: string;
  timestamp: string;
  likes: number;
  isLiked: boolean;
  dislikes: number;
  isDisliked: boolean;
  replies: Comment[];
}

export interface Post {
  id: string;
  user: User;
  content: string;
  image?: string;
  likes: number;
  isLiked: boolean;
  dislikes: number;
  isDisliked: boolean;
  comments: Comment[];
  timestamp: string;
}

export interface Testimonial {
  id: string;
  author: User;
  toUserId: string; // NEW: User ID for whom the testimonial is written
  content: string;
  status: 'pending' | 'approved';
  timestamp: string;
}

// Nova interface para avaliações de itens (restaurantes, produtos, etc.)
export interface ItemReview {
  id: string;
  author: User;
  itemId: string; // ID do item avaliado
  itemType: 'restaurant' | 'event' | 'place' | 'service' | 'product';
  rating: number; // 1 a 5 estrelas
  title: string;
  comment: string;
  photos?: string[]; // URLs das fotos
  timestamp: string;
  helpful: number; // Quantos marcaram como útil
  verified: boolean; // Compra/uso verificado
}

export interface ReviewStats {
  average: number;
  count: number;
  distribution: Record<number, number>; // { 1: 5, 2: 10, 3: 20, 4: 30, 5: 100 }
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Restaurant {
  id: string;
  name: string;
  category: string;
  rating: number;
  image: string;
  deliveryTime: string;
  minOrder: number;
  hasFreeDelivery: boolean;
  coordinates?: Coordinates;
  reviews?: ItemReview[]; // Adicionado
  ownerId?: string; // NEW
}

export interface TicketOption {
  id: string;
  name: string;
  sector: string;
  price: number;
  description?: string;
  available: number;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  image: string;
  price: number;
  category: string;
  tickets: TicketOption[];
  coordinates?: Coordinates;
  reviews?: ItemReview[]; // Adicionado
  ownerId?: string; // NEW
}

export interface RoomOption {
  id: string;
  name: string;
  price: number;
  image: string;
  capacity: number;
  amenities: string[];
  description: string;
}

export interface Place {
  id: string;
  name: string;
  location: string;
  rating: number;
  image: string;
  price: string;
  description?: string;
  rooms: RoomOption[];
  coordinates?: Coordinates;
  reviews?: ItemReview[]; // Adicionado
  ownerId?: string; // NEW
}

export interface Service {
  id: string;
  name: string;
  type: string;
  rating: number;
  image: string;
  address: string;
  isOpen: boolean;
  coordinates?: Coordinates;
  reviews?: ItemReview[]; // Adicionado
  ownerId?: string; // NEW
}

export interface Product {
  id: string;
  name: string;
  price: number;
  store: string;
  image: string;
  category: string;
  colors?: string[];
  sizes?: string[];
  description?: string;
  reviews?: ItemReview[];
  ownerId?: string; // NEW // Adicionado
}

export interface Chat {
  chatId: string;
  customerName: string;
  customerAvatar: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  isPinned: boolean;
  isMuted: boolean;
  customerId: string;
}

export interface Message {
  id: string;
  text: string;
  timestamp: string;
  senderId: string;
}