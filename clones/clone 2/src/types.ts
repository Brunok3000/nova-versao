export type Category = 'todos' | 'combos' | 'hamburgueres' | 'pizzas' | 'bebidas' | 'sobremesas';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  
  // Detalhes Avançados
  ingredients?: string;
  calories?: number;
  prepTime?: number; // em minutos
  servingSize?: number; // serve quantas pessoas
  
  // Combos
  comboItems?: string[]; // Lista de nomes dos produtos incluídos no combo
  
  // Marcadores
  isVegan?: boolean;
  isGlutenFree?: boolean;
  isSpicy?: boolean;
  isPopular?: boolean;
  isAvailable?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}
