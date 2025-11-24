import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
    Search as SearchIcon, Filter, ArrowRight, Star, MapPin, 
    Calendar, ShoppingBag, Scissors, Map, Briefcase, Mail, Phone, Tag, Package
} from 'lucide-react';
import { RESTAURANTS, EVENTS, PLACES, SERVICES, PRODUCTS, OTHER_USERS, PARTNER_USER } from '../data/mock';
import { useApp } from '../context/AppContext'; // Importar useApp para verificar o tipo de usuário

export default function Search() {
  const [searchParams] = useSearchParams();
  const { currentUser } = useApp(); // Obter o usuário atual
  const query = searchParams.get('q') || '';
  const type = searchParams.get('type') || 'all';
  const subfilter = searchParams.get('subfilter');

  // Helpers para Filtragem Genérica
  const filterGeneric = (items: any[]) => {
      if (!query) return items;
      const lowerQuery = query.toLowerCase();
      return items.filter(item => 
        item.name?.toLowerCase().includes(lowerQuery) || 
        item.title?.toLowerCase().includes(lowerQuery) ||
        item.category?.toLowerCase().includes(lowerQuery) ||
        item.businessInfo?.businessName?.toLowerCase().includes(lowerQuery) || // Para parceiros
        item.businessInfo?.businessCategory?.toLowerCase().includes(lowerQuery) || // Para parceiros
        item.businessInfo?.servicesOffered?.some((s: string) => s.toLowerCase().includes(lowerQuery)) || // Para parceiros
        item.businessInfo?.productsOffered?.some((p: string) => p.toLowerCase().includes(lowerQuery)) // Para parceiros
      );
  };

  // Resultados Filtrados
  const filteredRestaurants = (type === 'all' || type === 'restaurant') ? filterGeneric(RESTAURANTS) : [];
  const filteredEvents = (type === 'all' || type === 'event') ? filterGeneric(EVENTS) : [];
  const filteredPlaces = (type === 'all' || type === 'place') ? filterGeneric(PLACES) : [];
  const filteredServices = (type === 'all' || type === 'service') ? filterGeneric(SERVICES) : [];
  const filteredProducts = (type === 'all' || type === 'product') ? filterGeneric(PRODUCTS) : [];
  
  // Filtragem de Parceiros (APENAS SE O USUÁRIO ATUAL FOR UM PARCEIRO)
  const allPartners = [PARTNER_USER, ...OTHER_USERS.filter(u => u.accountType === 'partner')];
  const filteredPartners = (type === 'partner' && currentUser.accountType === 'partner') ? filterGeneric(allPartners) : [];

  const hasResults = 
    filteredRestaurants.length > 0 || 
    filteredEvents.length > 0 || 
    filteredPlaces.length > 0 || 
    filteredServices.length > 0 || 
    filteredProducts.length > 0 ||
    filteredPartners.length > 0; // Incluir parceiros na verificação

  return (
    <div className="p-6 max-w-5xl mx-auto min-h-screen">
      <div className="mb-8">
        <Link to="/" className="text-sm text-zinc-500 hover:text-white mb-2 block">&larr; Voltar para o Portal</Link>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <SearchIcon className="text-primary" />
          Resultados da Busca
        </h1>
        <div className="flex gap-2 mt-2 text-zinc-400 text-sm">
          {query && <span>Termo: <strong className="text-white">"{query}"</strong></span>}
          {type !== 'all' && <span>• Categoria: <strong className="text-white capitalize">{type === 'partner' ? 'Parceiros' : type}</strong></span>}
          {subfilter && <span>• Filtro: <strong className="text-white">{subfilter}</strong></span>}
        </div>
      </div>

      <div className="space-y-8">
        
        {/* RESTAURANTES */}
        {filteredRestaurants.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-4 text-zinc-200 flex items-center gap-2"><ShoppingBag size={18} /> Restaurantes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRestaurants.map((item) => (
                <Link key={item.id} to={`/delivery/${item.id}`} className="glass p-4 rounded-xl flex gap-4 hover:bg-zinc-800/50 transition-colors group">
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{item.name}</h3>
                    <p className="text-sm text-zinc-400">{item.category}</p>
                    <div className="flex items-center gap-1 text-xs text-yellow-500 mt-1">
                      <Star size={12} fill="currentColor" /> {item.rating}
                    </div>
                  </div>
                  <div className="self-center">
                    <ArrowRight size={20} className="text-zinc-600 group-hover:text-primary" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* EVENTOS */}
        {filteredEvents.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-4 text-zinc-200 flex items-center gap-2"><Calendar size={18} /> Eventos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredEvents.map((item) => (
                <Link key={item.id} to={`/events/${item.id}`} className="glass p-4 rounded-xl flex gap-4 hover:bg-zinc-800/50 transition-colors group">
                  <img src={item.image} alt={item.title} className="w-20 h-20 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{item.title}</h3>
                    <div className="flex flex-col gap-1 mt-1 text-xs text-zinc-400">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {item.date}</span>
                      <span className="flex items-center gap-1"><MapPin size={12} /> {item.location}</span>
                    </div>
                  </div>
                  <div className="self-center">
                    <ArrowRight size={20} className="text-zinc-600 group-hover:text-primary" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* VIAGENS */}
        {filteredPlaces.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-4 text-zinc-200 flex items-center gap-2"><Map size={18} /> Viagens</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPlaces.map((item) => (
                <Link key={item.id} to={`/travel/${item.id}`} className="glass p-4 rounded-xl flex gap-4 hover:bg-zinc-800/50 transition-colors group">
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{item.name}</h3>
                    <p className="text-sm text-zinc-400">{item.location}</p>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs bg-zinc-800 px-2 py-0.5 rounded text-zinc-300">{item.price}</span>
                        <div className="flex items-center gap-1 text-xs text-yellow-500">
                            <Star size={12} fill="currentColor" /> {item.rating}
                        </div>
                    </div>
                  </div>
                  <div className="self-center">
                    <ArrowRight size={20} className="text-zinc-600 group-hover:text-primary" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* SERVIÇOS */}
        {filteredServices.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-4 text-zinc-200 flex items-center gap-2"><Scissors size={18} /> Serviços</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredServices.map((item) => (
                <Link key={item.id} to={`/services/${item.id}`} className="glass p-4 rounded-xl flex gap-4 hover:bg-zinc-800/50 transition-colors group">
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{item.name}</h3>
                    <p className="text-sm text-zinc-400">{item.type}</p>
                    <p className="text-xs text-zinc-500 mt-1">{item.address}</p>
                  </div>
                  <div className="self-center">
                    <ArrowRight size={20} className="text-zinc-600 group-hover:text-primary" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* PRODUTOS */}
        {filteredProducts.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-4 text-zinc-200 flex items-center gap-2"><ShoppingBag size={18} /> Produtos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredProducts.map((item) => (
                <Link key={item.id} to={`/shop/${item.id}`} className="glass p-4 rounded-xl flex gap-4 hover:bg-zinc-800/50 transition-colors group">
                  <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{item.name}</h3>
                    <p className="text-sm text-zinc-400">{item.store}</p>
                    <p className="font-bold text-white mt-1">R$ {item.price.toFixed(2)}</p>
                  </div>
                  <div className="self-center">
                    <ArrowRight size={20} className="text-zinc-600 group-hover:text-primary" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* PARCEIROS (APENAS SE O USUÁRIO ATUAL FOR UM PARCEIRO) */}
        {currentUser.accountType === 'partner' && filteredPartners.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-4 text-zinc-200 flex items-center gap-2"><Briefcase size={18} /> Fornecedores Parceiros</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPartners.map((partner) => (
                <Link key={partner.id} to={`/profile/${partner.id}`} className="glass p-4 rounded-xl flex gap-4 hover:bg-zinc-800/50 transition-colors group">
                  <img src={partner.avatar} alt={partner.name} className="w-20 h-20 rounded-full object-cover" />
                  <div className="flex-1">
                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{partner.name}</h3>
                    <p className="text-sm text-zinc-400">{partner.businessInfo?.businessCategory}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                        {partner.businessInfo?.productsOffered?.slice(0, 2).map((prod, idx) => (
                            <span key={idx} className="text-xs bg-zinc-800 px-2 py-0.5 rounded-full text-zinc-500 flex items-center gap-1">
                                <Package size={10} /> {prod}
                            </span>
                        ))}
                        {partner.businessInfo?.servicesOffered?.slice(0, 2).map((service, idx) => (
                            <span key={idx} className="text-xs bg-zinc-800 px-2 py-0.5 rounded-full text-zinc-500 flex items-center gap-1">
                                <Tag size={10} /> {service}
                            </span>
                        ))}
                    </div>
                  </div>
                  <div className="self-center">
                    <ArrowRight size={20} className="text-zinc-600 group-hover:text-primary" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {!hasResults && (
          <div className="text-center py-20">
            <Filter size={48} className="mx-auto text-zinc-700 mb-4" />
            <h3 className="text-lg font-medium text-zinc-400">Nenhum resultado encontrado</h3>
            <p className="text-zinc-600">Tente buscar por outros termos ou categorias.</p>
          </div>
        )}
      </div>
    </div>
  );
}