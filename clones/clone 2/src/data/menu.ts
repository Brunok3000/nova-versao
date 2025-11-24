import { Product } from '../types';

export const categories = [
  { id: 'todos', label: 'Todos' },
  { id: 'combos', label: 'Combos & Ofertas' },
  { id: 'hamburgueres', label: 'Hambúrgueres' },
  { id: 'pizzas', label: 'Pizzas' },
  { id: 'bebidas', label: 'Bebidas' },
  { id: 'sobremesas', label: 'Sobremesas' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'X-Bacon Supremo',
    description: 'Pão brioche, 2 blends de 150g, muito bacon crocante, queijo cheddar e maionese da casa.',
    price: 32.90,
    category: 'hamburgueres',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
    isPopular: true,
    calories: 850,
    prepTime: 15
  },
  {
    id: '2',
    name: 'Clássico Salad',
    description: 'Pão de gergelim, burger 180g, alface americana, tomate, cebola roxa e queijo prato.',
    price: 24.50,
    category: 'hamburgueres',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
    prepTime: 12
  },
  {
    id: '3',
    name: 'Pizza Margherita',
    description: 'Molho de tomate artesanal, mussarela de búfala, manjericão fresco e azeite.',
    price: 45.00,
    category: 'pizzas',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
    servingSize: 2,
    isVegan: true
  },
  {
    id: '4',
    name: 'Pizza Calabresa',
    description: 'Mussarela, calabresa fatiada, cebola e orégano.',
    price: 42.00,
    category: 'pizzas',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
    servingSize: 2
  },
  {
    id: '5',
    name: 'Coca-Cola Lata',
    description: 'Lata 350ml gelada.',
    price: 6.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
  },
  {
    id: '6',
    name: 'Suco de Laranja',
    description: 'Natural, feito na hora. 500ml.',
    price: 12.00,
    category: 'bebidas',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
  },
  {
    id: '7',
    name: 'Brownie com Sorvete',
    description: 'Brownie de chocolate meio amargo com bola de sorvete de creme.',
    price: 18.90,
    category: 'sobremesas',
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
  },
  {
    id: '8',
    name: 'Cheesecake de Frutas Vermelhas',
    description: 'Base crocante, creme suave e calda de frutas vermelhas frescas.',
    price: 22.00,
    category: 'sobremesas',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
  },
  {
    id: 'combo-1',
    name: 'Combo Casal',
    description: 'O combo perfeito para dividir. Economize pedindo tudo junto!',
    price: 85.00,
    category: 'combos',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
    comboItems: ['Pizza Calabresa', '2x Coca-Cola Lata', 'Brownie com Sorvete'],
    isPopular: true
  }
];
