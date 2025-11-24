import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { RESTAURANTS, EVENTS, PLACES, POSTS } from '../data/mock';
import { Search, Utensils, Calendar, Map, Users, Filter, Star, SlidersHorizontal, X } from 'lucide-react';
import clsx from 'clsx';

// Helper components for result cards (Same as before)
const ResultCard = ({ 
  type, 
  data, 
  onClick 
}: { 
  type: 'delivery' | 'event' | 'travel' | 'social', 
  data: any, 
  onClick: () => void 
}) => {
  if (type === 'delivery') {
    return (
      <div onClick={onClick} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex gap-4 cursor-pointer group">
        <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
          <img src={data.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
        </div>
        <div className="flex-grow">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-gray-900 group-hover:text-primary text-lg">{data.name}</h3>
            <span className="flex items-center text-xs font-bold bg-green-50 text-green-700 px-2 py-1 rounded">
              <Star size={10} className="mr-1 fill-current" /> {data.rating}
            </span>
          </div>
          <p className="text-sm text-gray-500 mb-2">{data.category} • {data.deliveryTime}</p>
          <div className="text-xs text-gray-400 flex items-center gap-1 bg-gray-50 w-fit px-2 py-1 rounded">
            <Utensils size={12} /> Restaurante
          </div>
        </div>
      </div>
    );
  }

  if (type === 'event') {
    return (
      <div onClick={onClick} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex gap-4 cursor-pointer group">
        <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 relative">
          <img src={data.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
          <div className="absolute top-0 left-0 bg-primary text-white text-xs font-bold px-2 py-1 rounded-br-lg">
            {new Date(data.date).getDate()}
          </div>
        </div>
        <div className="flex-grow">
          <h3 className="font-bold text-gray-900 group-hover:text-primary text-lg line-clamp-1">{data.title}</h3>
          <p className="text-sm text-gray-500 mb-2">{data.location}</p>
          <div className="flex justify-between items-center mt-1">
            <div className="text-xs text-gray-400 flex items-center gap-1 bg-gray-50 w-fit px-2 py-1 rounded">
              <Calendar size={12} /> Evento
            </div>
            <span className="font-bold text-gray-900">
              {data.price === 0 ? 'Grátis' : `R$ ${data.price}`}
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'travel') {
    return (
      <div onClick={onClick} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex gap-4 cursor-pointer group">
        <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
          <img src={data.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
        </div>
        <div className="flex-grow">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-gray-900 group-hover:text-primary text-lg">{data.name}</h3>
             <span className="flex items-center text-xs font-bold bg-yellow-50 text-yellow-700 px-2 py-1 rounded">
              <Star size={10} className="mr-1 fill-current" /> {data.rating}
            </span>
          </div>
          <p className="text-sm text-gray-500 mb-2 line-clamp-1">{data.location}</p>
          <div className="text-xs text-gray-400 flex items-center gap-1 bg-gray-50 w-fit px-2 py-1 rounded">
            <Map size={12} /> {data.type === 'hotel' ? 'Hospedagem' : 'Atração'}
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default function UniversalSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const query = searchParams.get('q') || '';
  const activeTab = searchParams.get('type') || 'all';
  
  const [localQuery, setLocalQuery] = useState(query);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ q: localQuery, type: activeTab });
  };

  const changeTab = (tab: string) => {
    setSearchParams({ q: query, type: tab });
    setIsMobileFilterOpen(false);
  };

  // --- Search Logic ---
  const results = useMemo(() => {
    const lowerQ = query.toLowerCase();
    if (!lowerQ) return { restaurants: [], events: [], places: [], posts: [] };

    return {
      restaurants: RESTAURANTS.filter(r => 
        r.name.toLowerCase().includes(lowerQ) || r.category.toLowerCase().includes(lowerQ)
      ),
      events: EVENTS.filter(e => 
        e.title.toLowerCase().includes(lowerQ) || e.category.toLowerCase().includes(lowerQ) || e.city.toLowerCase().includes(lowerQ)
      ),
      places: PLACES.filter(p => 
        p.name.toLowerCase().includes(lowerQ) || p.location.toLowerCase().includes(lowerQ)
      ),
      posts: POSTS.filter(p => 
        p.content.toLowerCase().includes(lowerQ) || p.author.name.toLowerCase().includes(lowerQ)
      )
    };
  }, [query]);

  const totalResults = results.restaurants.length + results.events.length + results.places.length + results.posts.length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Search Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40 px-4 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex gap-4">
          <form onSubmit={handleSearch} className="relative flex-grow flex items-center">
            <Search className="absolute left-4 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Busque por comida, eventos, hotéis ou pessoas..." 
              className="w-full pl-12 pr-4 py-3 bg-gray-100 border-transparent focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl transition-all outline-none text-gray-900"
            />
            <button type="submit" className="absolute right-2 bg-primary text-white px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-primary-dark transition-colors">
              Buscar
            </button>
          </form>
          
          <button 
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-700 font-bold flex items-center gap-2 hover:bg-gray-50"
          >
            <SlidersHorizontal size={20} />
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Filters (Desktop & Mobile Drawer) */}
        <aside className={clsx(
            "lg:block",
            isMobileFilterOpen ? "fixed inset-0 z-50 bg-black/50 flex justify-end" : "hidden"
        )}>
            <div className={clsx(
                "bg-white lg:bg-transparent w-full max-w-xs lg:max-w-none h-full lg:h-auto p-6 lg:p-0 overflow-y-auto lg:overflow-visible transition-transform duration-300",
                isMobileFilterOpen ? "translate-x-0 bg-white" : ""
            )}>
                {/* Mobile Header */}
                <div className="flex justify-between items-center mb-6 lg:hidden">
                    <h2 className="text-xl font-bold text-gray-900">Filtros</h2>
                    <button onClick={() => setIsMobileFilterOpen(false)}><X /></button>
                </div>

                <div className="space-y-8">
                    {/* Category Filter List */}
                    <div>
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <Filter size={18} /> Categorias
                        </h3>
                        <ul className="space-y-2">
                            {[
                                { id: 'all', label: 'Todos os resultados' },
                                { id: 'delivery', label: 'Delivery' },
                                { id: 'events', label: 'Eventos' },
                                { id: 'travel', label: 'Viagens' },
                                { id: 'social', label: 'Social' },
                            ].map(item => (
                                <li key={item.id}>
                                    <button 
                                        onClick={() => changeTab(item.id)}
                                        className={clsx(
                                            "w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors flex justify-between items-center",
                                            activeTab === item.id 
                                                ? "bg-primary/10 text-primary font-bold" 
                                                : "text-gray-600 hover:bg-gray-100"
                                        )}
                                    >
                                        {item.label}
                                        {activeTab === item.id && <div className="w-2 h-2 bg-primary rounded-full"></div>}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Dummy Faceted Filters */}
                    <div className="border-t border-gray-200 pt-6">
                        <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">Preço</h3>
                        <div className="space-y-2">
                            {['$', '$$ - $$$', '$$$$'].map((price, idx) => (
                                <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                                    <span className="text-sm text-gray-600 group-hover:text-gray-900">{price}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="border-t border-gray-200 pt-6">
                        <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">Avaliação</h3>
                        <div className="space-y-2">
                            {[5, 4, 3].map((stars) => (
                                <label key={stars} className="flex items-center gap-3 cursor-pointer group">
                                    <input type="radio" name="rating" className="border-gray-300 text-primary focus:ring-primary" />
                                    <div className="flex items-center text-yellow-400">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={14} className={i < stars ? "fill-current" : "text-gray-300"} />
                                        ))}
                                        <span className="text-sm text-gray-600 ml-2 group-hover:text-gray-900">& acima</span>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </aside>

        {/* Results Feed */}
        <main className="lg:col-span-3">
            {query && totalResults === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="text-gray-400" size={32} />
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Nenhum resultado encontrado</h2>
                <p className="text-gray-500">Tente outros termos ou remova os filtros.</p>
            </div>
            ) : (
            <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <h2 className="font-bold text-gray-900">{totalResults} resultados para "{query}"</h2>
                    <select className="text-sm border-gray-200 rounded-lg text-gray-600 focus:ring-primary focus:border-primary">
                        <option>Mais relevantes</option>
                        <option>Menor preço</option>
                        <option>Melhor avaliados</option>
                    </select>
                </div>

                {/* Delivery Section */}
                {(activeTab === 'all' || activeTab === 'delivery') && results.restaurants.length > 0 && (
                <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4 flex items-center gap-2">
                        <Utensils size={16} /> Restaurantes
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                    {results.restaurants.map(r => (
                        <ResultCard 
                        key={r.id} 
                        type="delivery" 
                        data={r} 
                        onClick={() => navigate(`/restaurant/${r.id}`)} 
                        />
                    ))}
                    </div>
                </div>
                )}

                {/* Events Section */}
                {(activeTab === 'all' || activeTab === 'events') && results.events.length > 0 && (
                <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4 flex items-center gap-2">
                        <Calendar size={16} /> Eventos
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                    {results.events.map(e => (
                        <ResultCard 
                        key={e.id} 
                        type="event" 
                        data={e} 
                        onClick={() => navigate(`/event/${e.id}`)} 
                        />
                    ))}
                    </div>
                </div>
                )}

                {/* Travel Section */}
                {(activeTab === 'all' || activeTab === 'travel') && results.places.length > 0 && (
                <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4 flex items-center gap-2">
                        <Map size={16} /> Viagens
                    </h3>
                    <div className="grid grid-cols-1 gap-4">
                    {results.places.map(p => (
                        <ResultCard 
                        key={p.id} 
                        type="travel" 
                        data={p} 
                        onClick={() => navigate(`/detail/${p.id}`)} 
                        />
                    ))}
                    </div>
                </div>
                )}

                {/* Social Section */}
                {(activeTab === 'all' || activeTab === 'social') && results.posts.length > 0 && (
                <div>
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4 flex items-center gap-2">
                        <Users size={16} /> Social
                    </h3>
                    <div className="space-y-4">
                    {results.posts.map(p => (
                        <div key={p.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                            <div className="flex items-center gap-2 mb-2">
                                <img src={p.author.avatar} className="w-8 h-8 rounded-full" />
                                <div>
                                    <span className="font-bold text-sm block text-gray-900">{p.author.name}</span>
                                    <span className="text-xs text-gray-500">Postado há {p.timestamp}</span>
                                </div>
                            </div>
                            <p className="text-gray-700 text-sm">{p.content}</p>
                        </div>
                    ))}
                    </div>
                </div>
                )}

            </div>
            )}

            {!query && (
                <div className="text-center py-20 opacity-50">
                    <Search size={48} className="mx-auto mb-4" />
                    <p>Use a barra de busca ou os filtros laterais para encontrar o que precisa.</p>
                </div>
            )}
        </main>
      </div>
    </div>
  );
}
