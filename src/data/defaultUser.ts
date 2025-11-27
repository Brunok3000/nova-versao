import { User } from '../types';

/**
 * Usuário padrão temporário para representar um estado de NÃO LOGADO.
 * Este será substituído pelo usuário logado do banco de dados.
 */
export const DEFAULT_USER: User = {
    id: 'guest_user', // ID único para o usuário não logado
    name: 'Convidado',
    handle: '@guest',
    email: '', // Email vazio para usuário não logado
    avatar: 'https://i.pravatar.cc/150?img=68', // Avatar genérico
    followers: 0,
    following: 0,
    isVerified: false,
    isFollowing: false,
    friendshipStatus: 'none',
    accountType: 'user', // Tipo padrão
    bio: 'Explore o Rede!',
    location: '',
    website: '',
};