import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Utensils, Calendar, Map, ArrowRight, Search, Sparkles, 
  CalendarClock, ShoppingBag, SlidersHorizontal, X, MapPin, Navigation,
  ChevronDown, Filter, Check, Layers, Briefcase, List, DollarSign, Star, Percent, BarChart2, MessageSquare, GalleryHorizontal, Zap
} from 'lucide-react';
import { RESTAURANTS, EVENTS, PORTAL_CATEGORIES, SUB_FILTERS_DATA } from '../../data/mock';
import { cn } from '../../lib/utils';
import { useToast } from '../../context/ToastContext';
import { useApp } from '../../context/AppContext'; // Importar useApp

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

const ALL_QUICK_ACCESS = [ // Renomeado para evitar conflito e permitir filtragem
  { label: 'Pedir Comida', icon: Utensils, color: 'bg-red-500', path: '/delivery', desc: 'Restaurantes e Mercados' },
  { label: 'Agendar', icon: CalendarClock, color: 'bg-blue-500', path: '/services', desc: 'Beleza, Saúde e Serviços' },
  { label: 'Eventos', icon: Calendar, color: 'bg-orange-500', path: '/events', desc: 'Shows e Teatros' },
  { label: 'Viajar', icon: Map, color: 'bg-emerald-500', path: '/travel', desc: 'Hotéis e Experiências' },
  { label: 'Comprar', icon: ShoppingBag, color: 'bg-pink-500', path: '/shop', desc: 'Produtos de Parceiros' },
  { label: 'Parceiros', icon: Briefcase, color: 'bg-purple-500', path: '/search?type=partner', desc: 'Encontre Fornecedores B2B', forPartnerOnly: true }, // Novo item com flag
];

// Links específicos para o parceiro
const PARTNER_TOOLS = [
  { label: 'Meu Catálogo', icon: List, path: '/partner/menu', desc: 'Gerencie seus produtos e serviços' },
  { label: 'Meus Pedidos', icon: ShoppingBag, path: '/partner/orders', desc: 'Acompanhe e gerencie pedidos' },
  { label: 'Minhas Finanças', icon: DollarSign, path: '/partner/finance', desc: 'Extrato e saques' },
  { label: 'Minhas Avaliações', icon: Star, path: '/partner/reviews', desc: 'Responda aos clientes' },
  { label: 'Marketing e Cupons', icon: Percent, path: '/partner/marketing', desc: 'Crie promoções' },
  { label: 'Minha Agenda', icon: Calendar, path: '/partner/schedule', desc: 'Bloqueie dias e horários' },
  { label: 'Relatórios', icon: BarChart2, path: '/partner/reports', desc: 'Análise de vendas e clientes' },
  { label: 'Chat com Clientes', icon: MessageSquare, path: '/partner/chat', desc: 'Comunique-se com seus clientes' },
  { label: 'Perfil da Loja', icon: GalleryHorizontal, path: '/partner/profile', desc: 'Personalize sua página' },
  { label: 'Precificação IA', icon: Zap, path: '/partner/pricing', desc: 'Sugestões de preços otimizadas' },
];


export default function PartnerPortal() { // Renomeado para PartnerPortal
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { currentUser } = useApp(); // Usar o usuário atual
  const [query, setQuery] = useState('');
  
  // Estados do Modal e Filtros
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Dropdown States
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isSubFilterDropdownOpen, setIsSubFilterDropdownOpen] = useState(false);
  
  // Selection States (Inicializando como null para ficar em branco)
  const [selectedMainCategory, setSelectedMainCategory] = useState<string | null>(null);
  const [selectedSubFilter, setSelectedSubFilter] = useState<string | null>(null);

  // Filtrar QUICK_ACCESS baseado no tipo de usuário
  const QUICK_ACCESS = ALL_QUICK_ACCESS.filter(card => 
    !card.forPartnerOnly || (card.forPartnerOnly && currentUser.accountType === 'partner')
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
        const mainCategoryConfig = PORTAL_CATEGORIES.find(cat => cat.id === selectedMainCategory);
        const searchType = mainCategoryConfig ? mainCategoryConfig.searchType : 'all';
        
        let searchPath = `/partner/search?q=${encodeURIComponent(query)}&type=${searchType}`; // Ajustado para rota de parceiro
        if (selectedSubFilter && selectedSubFilter !== 'Todas') {
            searchPath += `&subfilter=${encodeURIComponent(selectedSubFilter)}`;
        }
        navigate(searchPath);
    } else {
        addToast('Por favor, digite algo para buscar!', 'info');
    }
  };

  const handleApplyFilters = () => {
    // Se nenhuma categoria foi selecionada, busca global
    const mainCategoryConfig = PORTAL_CATEGORIES.find(cat => cat.id === selectedMainCategory);
    const searchType = mainCategoryConfig ? mainCategoryConfig.searchType : 'all';
    
    let searchPath = `/partner/search?type=${searchType}`; // Ajustado para rota de parceiro
    if (query.trim()) {
        searchPath += `&q=${encodeURIComponent(query)}`;
    }
    if (selectedSubFilter && selectedSubFilter !== 'Todas') {
        searchPath += `&subfilter=${encodeURIComponent(selectedSubFilter)}`;
    }
    
    setIsFilterOpen(false);
    navigate(searchPath);
  };

  const handleClearFilters = () => {
    setSelectedMainCategory(null); // Reseta para branco
    setSelectedSubFilter(null);
    setQuery('');
    addToast('Filtros limpos!', 'info');
  };

  // Helpers para dados atuais
  const currentCategory = PORTAL_CATEGORIES.find(c => c.id === selectedMainCategory);
  const currentSubFilters = selectedMainCategory ? SUB_FILTERS_DATA[selectedMainCategory] : null;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-10 relative min-h-screen">
      
      {/* Hero Section & Search */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-8"
      >
        {/* Header Title */}
        <motion.div variants={item} className="text-center md:text-left max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Portal <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Parceiro</span>
          </h1>
        </motion.div>
        
        {/* Search Bar with Filter */}
        <motion.div variants={item} className="w-full">
          <div className="flex gap-3 max-w-3xl md:mx-0">
            <div className="relative group flex-1">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-zinc-500 group-focus-within:text-primary transition-colors" />
              </div>
              <input 
                type="text" 
                placeholder="Buscar serviços, produtos, locais..." 
                className="w-full bg-surface border border-border rounded-2xl py-4 pl-12 pr-4 text-base shadow-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button 
              onClick={() => setIsFilterOpen(true)}
              className="bg-surface border border-border hover:bg-surfaceHighlight hover:border-zinc-600 text-zinc-300 px-5 rounded-2xl transition-all active:scale-95 flex items-center gap-2 shadow-lg"
            >
              <SlidersHorizontal size={20} />
              <span className="hidden md:inline font-medium">Filtros</span>
            </button>
          </div>
        </motion.div>

        {/* Quick Access Grid */}
        <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"> {/* Alterado para 6 colunas */}
          {QUICK_ACCESS.map((card) => (
            <Link 
              key={card.label} 
              to={card.path}
              className="group relative overflow-hidden rounded-2xl glass p-5 hover:bg-surfaceHighlight transition-all duration-300 border border-border hover:border-zinc-600 flex flex-col justify-between min-h-[140px]"
            >
              <div className={`w-10 h-10 rounded-lg ${card.color} bg-opacity-20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                <card.icon className={`text-${card.color.split('-')[1]}-400`} size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-base leading-tight mb-1">{card.label}</h3>
                <p className="text-[10px] text-zinc-500 leading-tight">{card.desc}</p>
              </div>
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0">
                <ArrowRight size={14} className="text-zinc-400" />
              </div>
            </Link>
          ))}
        </motion.div>
      </motion.div>

      {/* Nova Seção: Ferramentas do Parceiro */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-4"
      >
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Briefcase className="text-primary" size={20} />
            Ferramentas do Parceiro
          </h2>
          <Link to="/partner/settings" className="text-sm text-primary hover:text-primary/80 font-medium">Ver tudo</Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {PARTNER_TOOLS.map((tool) => (
            <Link 
              key={tool.label} 
              to={tool.path}
              className="group relative overflow-hidden rounded-2xl glass p-5 hover:bg-surfaceHighlight transition-all duration-300 border border-border hover:border-zinc-600 flex flex-col justify-between min-h-[140px]"
            >
              <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 text-primary">
                <tool.icon size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-base leading-tight mb-1">{tool.label}</h3>
                <p className="text-[10px] text-zinc-500 leading-tight">{tool.desc}</p>
              </div>
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0">
                <ArrowRight size={14} className="text-zinc-400" />
              </div>
            </Link>
          ))}
        </div>
      </motion.section>


      {/* Filter Modal */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            {/* Modal Wrapper para centralização */}
            <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
              <motion.div 
                initial={{ opacity: 0, y: 100, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 100, scale: 0.95 }}
                className="w-full max-w-md md:w-[600px] bg-[#18181b] border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] pointer-events-auto"
              >
                <div className="p-5 border-b border-zinc-800 flex justify-between items-center flex-shrink-0">
                  <h3 className="font-bold text-lg flex items-center gap-2">
                    <Filter size={18} className="text-primary" />
                    Filtros Avançados
                  </h3>
                  <button onClick={() => setIsFilterOpen(false)} className="p-1 hover:bg-zinc-800 rounded-full">
                    <X size={20} className="text-zinc-400" />
                  </button>
                </div>
                
                <div className="p-6 space-y-8 overflow-y-auto custom-scrollbar min-h-[300px]">
                  
                  {/* Localização */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                      <MapPin size={14} /> Onde?
                    </label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="Rua, Bairro ou Cidade" 
                        className="flex-1 bg-zinc-900/50 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm focus:border-primary outline-none transition-colors"
                      />
                      <button className="bg-zinc-800 hover:bg-zinc-700 px-3 py-2 rounded-lg border border-zinc-700 transition-colors text-zinc-300">
                        <Navigation size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="h-px bg-zinc-800" />

                  {/* 1. Dropdown de Categoria Principal */}
                  <div className="space-y-3 relative">
                    <label className="text-sm font-medium text-zinc-300">O que você procura?</label>
                    
                    <div className="relative">
                      <button 
                        onClick={() => {
                            setIsCategoryDropdownOpen(!isCategoryDropdownOpen);
                            setIsSubFilterDropdownOpen(false); // Fecha o outro se abrir este
                        }}
                        className={cn(
                          "w-full flex items-center justify-between bg-zinc-900 border rounded-xl px-4 py-3 text-sm transition-colors",
                          isCategoryDropdownOpen ? "border-primary ring-1 ring-primary/50" : "border-zinc-700 hover:border-zinc-600"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-1.5 bg-zinc-800 rounded-md text-zinc-400">
                            {currentCategory ? React.createElement(currentCategory.icon, { size: 16 }) : <Layers size={16} />}
                          </div>
                          <span className={cn("font-medium", currentCategory ? "text-zinc-200" : "text-zinc-500")}>
                            {currentCategory ? currentCategory.name : "Selecione uma categoria..."}
                          </span>
                        </div>
                        <ChevronDown size={16} className={cn("text-zinc-500 transition-transform", isCategoryDropdownOpen && "rotate-180")} />
                      </button>

                      {/* Lista Suspensa (Dropdown List) */}
                      <AnimatePresence>
                        {isCategoryDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className="absolute top-full left-0 right-0 mt-2 bg-[#18181b] border border-zinc-700 rounded-xl shadow-2xl z-50 overflow-hidden py-1"
                          >
                            {PORTAL_CATEGORIES.map((category) => (
                              <button
                                key={category.id}
                                onClick={() => {
                                  setSelectedMainCategory(category.id);
                                  setSelectedSubFilter(null); // Reseta subfiltro ao trocar categoria
                                  setIsCategoryDropdownOpen(false);
                                }}
                                className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-800 transition-colors text-left"
                              >
                                <div className="flex items-center gap-3">
                                  {/* Renderiza o ícone da categoria */}
                                  {React.createElement(category.icon, { size: 16, className: selectedMainCategory === category.id ? "text-primary" : "text-zinc-500" })}
                                  <span className={cn("text-sm", selectedMainCategory === category.id ? "text-white font-medium" : "text-zinc-400")}>
                                    {category.name}
                                  </span>
                                </div>
                                {selectedMainCategory === category.id && <Check size={14} className="text-primary" />}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* 2. Dropdown de Sub-Filtros (Só aparece se tiver categoria selecionada) */}
                  <AnimatePresence mode="wait">
                    {currentSubFilters && (
                      <motion.div
                        key={selectedMainCategory} // Recria o componente se mudar a categoria
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3 relative"
                      >
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                          {currentSubFilters.label}
                        </label>
                        
                        <div className="relative">
                          <button 
                            onClick={() => {
                                setIsSubFilterDropdownOpen(!isSubFilterDropdownOpen);
                                setIsCategoryDropdownOpen(false);
                            }}
                            className={cn(
                              "w-full flex items-center justify-between bg-zinc-900 border rounded-xl px-4 py-3 text-sm transition-colors",
                              isSubFilterDropdownOpen ? "border-primary ring-1 ring-primary/50" : "border-zinc-700 hover:border-zinc-600"
                            )}
                          >
                            <span className={cn("font-medium", selectedSubFilter ? "text-zinc-200" : "text-zinc-500")}>
                                {selectedSubFilter || `Selecione ${currentSubFilters.label.toLowerCase()}...`}
                            </span>
                            <ChevronDown size={16} className={cn("text-zinc-500 transition-transform", isSubFilterDropdownOpen && "rotate-180")} />
                          </button>

                          <AnimatePresence>
                            {isSubFilterDropdownOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute top-full left-0 right-0 mt-2 bg-[#18181b] border border-zinc-700 rounded-xl shadow-2xl z-50 overflow-hidden py-1 max-h-[200px] overflow-y-auto custom-scrollbar"
                                >
                                    {currentSubFilters.options.map((option) => (
                                        <button
                                            key={option}
                                            onClick={() => {
                                                setSelectedSubFilter(option);
                                                setIsSubFilterDropdownOpen(false);
                                            }}
                                            className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-800 transition-colors text-left"
                                        >
                                            <span className={cn("text-sm", selectedSubFilter === option ? "text-white font-medium" : "text-zinc-400")}>
                                                {option}
                                            </span>
                                            {selectedSubFilter === option && <Check size={14} className="text-primary" />}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

                <div className="p-5 border-t border-zinc-800 flex gap-3 bg-[#18181b] flex-shrink-0 mt-auto">
                  <button 
                    type="button"
                    onClick={handleClearFilters}
                    className="flex-1 py-3 rounded-xl font-semibold text-zinc-400 hover:bg-zinc-800 transition-colors"
                  >
                    Limpar
                  </button>
                  <button 
                    type="button"
                    onClick={handleApplyFilters}
                    className="flex-[2] py-3 rounded-xl font-bold bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
                  >
                    Ver Resultados
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Featured Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-4"
      >
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Sparkles className="text-accent" size={20} />
            Destaques da Semana
          </h2>
          <Link to="/events" className="text-sm text-primary hover:text-primary/80 font-medium">Ver tudo</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EVENTS.map((event) => (
            <div key={event.id} className="group rounded-2xl overflow-hidden bg-surface border border-border hover:border-primary/30 transition-all">
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur px-3 py-1 rounded-full text-xs font-medium text-white">
                  {event.category}
                </div>
              </div>
              <div className="p-5">
                <div className="text-xs text-primary font-semibold mb-1">{event.date}</div>
                <h3 className="font-bold text-lg mb-1">{event.title}</h3>
                <p className="text-zinc-400 text-sm mb-4">{event.location}</p>
                <div className="flex justify-between items-center">
                  <span className="font-semibold">R$ {event.price},00</span>
                  <button className="px-4 py-2 rounded-lg bg-white text-black text-sm font-bold hover:bg-zinc-200 transition-colors">
                    Comprar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

       {/* Food Section */}
       <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-4"
      >
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Pedir Novamente</h2>
          <Link to="/delivery" className="text-sm text-primary hover:text-primary/80 font-medium">Ver restaurantes</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {RESTAURANTS.map((rest) => (
            <div key={rest.id} className="flex items-center gap-4 p-4 rounded-xl glass hover:bg-surfaceHighlight transition-colors cursor-pointer group">
              <img src={rest.image} alt={rest.name} className="w-20 h-20 rounded-lg object-cover" />
              <div className="flex-1">
                <h3 className="font-bold group-hover:text-primary transition-colors">{rest.name}</h3>
                <p className="text-sm text-zinc-400">{rest.category} • {rest.deliveryTime}</p>
                <div className="flex items-center gap-1 mt-1 text-accent text-sm">
                  <span>★</span> <span className="text-zinc-300">{rest.rating}</span>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full bg-surface border border-border flex items-center justify-center text-zinc-400 hover:text-white hover:bg-primary transition-all">
                <ArrowRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}