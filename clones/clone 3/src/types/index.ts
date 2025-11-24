// --- Shared Types ---
export type AppMode = 'portal' | 'travel' | 'events' | 'social' | 'delivery' | 'partner';

export interface User {
  id: string;
  name: string;
  username: string; // Added
  email?: string;   // Added
  bio?: string;     // Added
  avatar: string;
  role: 'user' | 'partner';
  followers: number;
  following: number;
  isFriend?: boolean; // Context dependent
  isFollowing?: boolean; // Context dependent
}

// --- Capabilities Interface ---
// Defines what an entity can do
export interface ServiceCapabilities {
  hasDelivery?: boolean;
  hasTableReservation?: boolean;
  hasHotelReservation?: boolean;
  hasEvents?: boolean;
  deliveryLink?: string;
  eventsLink?: string;
}

// --- Travel (TripAdvisor) ---
export interface Review {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  visitDate?: string;
}

export interface Place extends ServiceCapabilities {
  id: string;
  name: string;
  type: 'hotel' | 'restaurant' | 'attraction';
  rating: number;
  reviewCount: number;
  location: string;
  priceLevel?: '$' | '$$' | '$$$' | '$$$$';
  priceRange?: string;
  image: string;
  images: string[];
  description: string;
  amenities: string[];
  ranking: string;
  reviews: Review[];
  badges?: string[];
  isFollowing?: boolean;
}

// --- Events (Sympla) ---
export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  city: string;
  image: string;
  category: string;
  price: number;
  organizer: string;
  organizerId?: string; // Link to partner profile
}

// --- Social (Facebook) ---
export interface Post {
  id: string;
  author: {
    id: string;
    name: string;
    avatar: string;
  };
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
}

// --- Delivery (iFood) ---
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
}

export interface Restaurant extends ServiceCapabilities {
  id: string;
  name: string;
  category: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: number; // 0 for free
  image: string;
  banner: string;
  isFavorite?: boolean;
  isFollowing?: boolean;
  menu?: {
    category: string;
    items: MenuItem[];
  }[];
}

export interface CartItem extends MenuItem {
  restaurantId: string;
  quantity: number;
}
