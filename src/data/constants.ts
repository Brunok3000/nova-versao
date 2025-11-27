import { Layers, Utensils, Calendar, Map, ShoppingBag, Briefcase, Scissors } from 'lucide-react';

/**
 * CONSTANTES ESTÁTICAS DA APLICAÇÃO
 * Apenas dados de configuração que não mudam
 * Dados dinâmicos virão do banco de dados (SQL.js)
 */

// ============================================
// CATEGORIAS DO PORTAL
// ============================================
export const PORTAL_CATEGORIES = [
  { id: 'all', name: 'Todas as Categorias', icon: Layers, searchType: 'all' },
  { id: 'delivery', name: 'Restaurantes & Delivery', icon: Utensils, searchType: 'restaurant' },
  { id: 'events', name: 'Eventos & Ingressos', icon: Calendar, searchType: 'event' },
  { id: 'travel', name: 'Viagens & Hotéis', icon: Map, searchType: 'place' },
  { id: 'services', name: 'Serviços', icon: Scissors, searchType: 'service' },
  { id: 'shop', name: 'Shopping', icon: ShoppingBag, searchType: 'product' },
  { id: 'partner', name: 'Parceiros B2B', icon: Briefcase, searchType: 'partner' },
];

// ============================================
// FILTROS DE SUBCATEGORIAS
// ============================================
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

// ============================================
// DADOS DE RELATÓRIOS (Para Portal Parceiro)
// ============================================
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
    { name: 'Feijoada Completa', sales: 300, fill: '#0088FE' },
    { name: 'Moqueca de Peixe', sales: 200, fill: '#00C49F' },
    { name: 'Picanha na Brasa', sales: 150, fill: '#FFBB28' },
    { name: 'Bobó de Camarão', sales: 100, fill: '#FF8042' },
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
