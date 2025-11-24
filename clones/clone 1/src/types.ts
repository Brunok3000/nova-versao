export interface Place {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviews: number;
  address: string;
  image: string;
  isOpen: boolean;
  distance: string;
  priceRange: 'cheap' | 'moderate' | 'expensive';
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}
