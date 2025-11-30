import { User } from '@/types';

export const SEED_USERS: (User & { password: string })[] = [
    // --- RESTAURANTES ---
    {
        id: 'partner_rest_1',
        name: 'Sabor Mineiro',
        handle: '@sabormineiro',
        email: 'contato@sabormineiro.com.br',
        password: 'senha123',
        avatar: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=150&h=150&fit=crop',
        followers: 1200,
        following: 50,
        isVerified: true,
        isFollowing: false,
        friendshipStatus: 'none',
        accountType: 'partner',
        bio: 'A melhor comida mineira da região. Pão de queijo, feijão tropeiro e muito mais!',
        location: 'Centro, Belo Horizonte',
        website: 'https://sabormineiro.com.br',
        businessInfo: {
            businessName: 'Sabor Mineiro',
            businessCategory: 'Restaurante',
            contactEmail: 'contato@sabormineiro.com.br',
            contactPhone: '(31) 99999-0001',
            bannerUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=400&fit=crop',
            servicesOffered: ['Delivery', 'Reservas', 'Eventos'],
            productsOffered: ['Feijoada', 'Pão de Queijo', 'Frango com Quiabo'],
            gallery: [
                'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
                'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop'
            ]
        }
    },
    {
        id: 'partner_rest_2',
        name: 'Pizza Express',
        handle: '@pizzaexpress',
        email: 'pedidos@pizzaexpress.com.br',
        password: 'senha123',
        avatar: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=150&h=150&fit=crop',
        followers: 850,
        following: 20,
        isVerified: false,
        isFollowing: false,
        friendshipStatus: 'none',
        accountType: 'partner',
        bio: 'Pizzas artesanais com entrega rápida.',
        location: 'Savassi, Belo Horizonte',
        website: 'https://pizzaexpress.com.br',
        businessInfo: {
            businessName: 'Pizza Express',
            businessCategory: 'Restaurante',
            contactEmail: 'pedidos@pizzaexpress.com.br',
            contactPhone: '(31) 99999-0002',
            bannerUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=400&fit=crop',
            servicesOffered: ['Delivery', 'Takeout'],
            productsOffered: ['Pizza Calabresa', 'Pizza Margherita', 'Pizza Quatro Queijos'],
            gallery: [
                'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop'
            ]
        }
    },

    // --- EVENTOS ---
    {
        id: 'partner_event_1',
        name: 'Festival de Jazz',
        handle: '@jazzfestival',
        email: 'info@jazzfestival.com.br',
        password: 'senha123',
        avatar: 'https://images.unsplash.com/photo-1514525253440-b393452e3726?w=150&h=150&fit=crop',
        followers: 5000,
        following: 10,
        isVerified: true,
        isFollowing: true,
        friendshipStatus: 'none',
        accountType: 'partner',
        bio: 'O maior festival de jazz da cidade. Música boa, comida e diversão.',
        location: 'Praça da Liberdade',
        website: 'https://jazzfestival.com.br',
        businessInfo: {
            businessName: 'Festival de Jazz',
            businessCategory: 'Eventos',
            contactEmail: 'info@jazzfestival.com.br',
            contactPhone: '(31) 99999-0003',
            bannerUrl: 'https://images.unsplash.com/photo-1514525253440-b393452e3726?w=800&h=400&fit=crop',
            servicesOffered: ['Shows', 'Workshops', 'Gastronomia'],
            productsOffered: ['Ingresso VIP', 'Ingresso Pista', 'Camiseta Oficial'],
            gallery: [
                'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400&h=300&fit=crop',
                'https://images.unsplash.com/photo-1459749411177-0473ef71607b?w=400&h=300&fit=crop'
            ]
        }
    },

    // --- SERVIÇOS ---
    {
        id: 'partner_service_1',
        name: 'Barbearia do Zé',
        handle: '@barbeariadoze',
        email: 'ze@barbearia.com',
        password: 'senha123',
        avatar: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=150&h=150&fit=crop',
        followers: 300,
        following: 5,
        isVerified: false,
        isFollowing: false,
        friendshipStatus: 'none',
        accountType: 'partner',
        bio: 'Corte de cabelo e barba com estilo clássico.',
        location: 'Floresta, Belo Horizonte',
        businessInfo: {
            businessName: 'Barbearia do Zé',
            businessCategory: 'Serviços',
            contactEmail: 'ze@barbearia.com',
            contactPhone: '(31) 99999-0004',
            bannerUrl: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&h=400&fit=crop',
            servicesOffered: ['Corte de Cabelo', 'Barba', 'Pigmentação'],
            productsOffered: ['Pomada Modeladora', 'Óleo para Barba'],
            gallery: [
                'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=300&fit=crop'
            ]
        }
    },

    // --- LOJA ---
    {
        id: 'partner_shop_1',
        name: 'Tech Store',
        handle: '@techstore',
        email: 'vendas@techstore.com.br',
        password: 'senha123',
        avatar: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=150&h=150&fit=crop',
        followers: 2000,
        following: 100,
        isVerified: true,
        isFollowing: false,
        friendshipStatus: 'none',
        accountType: 'partner',
        bio: 'Tudo em tecnologia: smartphones, notebooks e acessórios.',
        location: 'Shopping Cidade',
        website: 'https://techstore.com.br',
        businessInfo: {
            businessName: 'Tech Store',
            businessCategory: 'Loja',
            contactEmail: 'vendas@techstore.com.br',
            contactPhone: '(31) 99999-0005',
            bannerUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=400&fit=crop',
            servicesOffered: ['Assistência Técnica', 'Instalação'],
            productsOffered: ['iPhone 15', 'MacBook Air', 'AirPods'],
            gallery: [
                'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=400&h=300&fit=crop'
            ]
        }
    }
];
