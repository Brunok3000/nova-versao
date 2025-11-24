import { Place, Category } from '../types';

export const categories: Category[] = [
  { id: 'all', name: 'Todos', icon: 'LayoutGrid' },
  { id: 'restaurant', name: 'Restaurantes', icon: 'Utensils' },
  { id: 'cafe', name: 'Cafés', icon: 'Coffee' },
  { id: 'service', name: 'Serviços', icon: 'Briefcase' }, // Nova Categoria
  { id: 'gym', name: 'Academias', icon: 'Dumbbell' },
  { id: 'market', name: 'Mercados', icon: 'ShoppingBasket' },
  { id: 'pharmacy', name: 'Farmácias', icon: 'Pill' },
];

export const places: Place[] = [
  {
    id: '1',
    name: 'Sabor Brasileiro',
    category: 'restaurant',
    rating: 4.8,
    reviews: 128,
    address: 'Av. Paulista, 1000 - Bela Vista',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1000',
    isOpen: true,
    distance: '0.5 km',
    priceRange: 'moderate',
    tags: ['Brasileira', 'Almoço', 'Jantar']
  },
  {
    id: '2',
    name: 'Café do Ponto',
    category: 'cafe',
    rating: 4.5,
    reviews: 85,
    address: 'Rua Augusta, 500 - Consolação',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=1000',
    isOpen: true,
    distance: '1.2 km',
    priceRange: 'cheap',
    tags: ['Café', 'Bolos', 'WiFi']
  },
  {
    id: '3',
    name: 'Iron Gym',
    category: 'gym',
    rating: 4.9,
    reviews: 230,
    address: 'Rua Oscar Freire, 200 - Jardins',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000',
    isOpen: false,
    distance: '2.0 km',
    priceRange: 'moderate',
    tags: ['Musculação', 'Crossfit', 'Yoga']
  },
  {
    id: '4',
    name: 'Mercado Fresco',
    category: 'market',
    rating: 4.2,
    reviews: 45,
    address: 'Alameda Santos, 800 - Cerqueira César',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000',
    isOpen: true,
    distance: '0.8 km',
    priceRange: 'expensive',
    tags: ['Orgânicos', 'Frutas', 'Importados']
  },
  {
    id: '5',
    name: 'Burger Kingo',
    category: 'restaurant',
    rating: 4.0,
    reviews: 312,
    address: 'Shopping Cidade São Paulo',
    image: 'https://images.unsplash.com/photo-1586190848861-99c957454801?auto=format&fit=crop&q=80&w=1000',
    isOpen: true,
    distance: '0.3 km',
    priceRange: 'cheap',
    tags: ['Hambúrguer', 'Fast Food']
  },
  {
    id: '6',
    name: 'Drogaria Saúde',
    category: 'pharmacy',
    rating: 4.7,
    reviews: 22,
    address: 'Av. Brigadeiro Luís Antônio, 1500',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=1000',
    isOpen: true,
    distance: '1.5 km',
    priceRange: 'moderate',
    tags: ['Medicamentos', 'Perfumaria']
  },
  // Novos Estabelecimentos de Serviços
  {
    id: '7',
    name: 'Barbearia Vintage',
    category: 'service',
    rating: 4.9,
    reviews: 156,
    address: 'Rua da Consolação, 300',
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&q=80&w=1000',
    isOpen: true,
    distance: '1.0 km',
    priceRange: 'moderate',
    tags: ['Cabelo', 'Barba', 'Masculino']
  },
  {
    id: '8',
    name: 'Lavanderia Express',
    category: 'service',
    rating: 4.6,
    reviews: 42,
    address: 'Rua Haddock Lobo, 800',
    image: 'https://images.unsplash.com/photo-1545173168-9f1947eebb8f?auto=format&fit=crop&q=80&w=1000',
    isOpen: true,
    distance: '0.7 km',
    priceRange: 'cheap',
    tags: ['Lavagem', 'Secagem', 'Roupas']
  },
  {
    id: '9',
    name: 'Pet Shop Patinhas',
    category: 'service',
    rating: 4.8,
    reviews: 98,
    address: 'Alameda Lorena, 450',
    image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=1000',
    isOpen: true,
    distance: '1.8 km',
    priceRange: 'moderate',
    tags: ['Banho', 'Tosa', 'Veterinário']
  },
  {
    id: '10',
    name: 'Oficina AutoCenter',
    category: 'service',
    rating: 4.4,
    reviews: 67,
    address: 'Rua Santo Amaro, 120',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=1000',
    isOpen: false,
    distance: '3.2 km',
    priceRange: 'expensive',
    tags: ['Mecânica', 'Revisão', 'Pneus']
  }
];
