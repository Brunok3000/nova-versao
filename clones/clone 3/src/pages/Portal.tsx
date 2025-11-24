import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Map, Calendar, Utensils, Users, ArrowRight, Search, ChevronDown } from 'lucide-react';

export default function Portal() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
        navigate(`/search?q=${encodeURIComponent(query)}&type=${activeFilter}`);
    }
  };

  const filters = [
    { id: 'all', label: 'Todas as categorias' },
    { id: 'delivery', label: 'Restaurantes & Delivery' },
    { id: 'events', label: 'Eventos & Ingressos' },
    { id: 'travel', label: 'Viagens & Hotéis' },
    { id: 'social', label: 'Pessoas & Posts' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-white border-b border-gray-100 pb-20 pt-12 relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 -left-24 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">
            Tudo acontece na <span className="text-primary">Rede</span>.
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            O seu super app para conectar, descobrir, pedir e viajar. 
            Uma experiência unificada para o seu dia a dia.
          </p>
          
          {/* Advanced Search Container - List Style Dropdown */}
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSearch} className="relative flex items-center bg-white rounded-2xl shadow-xl shadow-primary/5 border border-gray-200 p-2">
                
                {/* Filter List (Dropdown Style) */}
                <div className="relative border-r border-gray-200 pr-2 hidden md:block">
                    <div className="relative">
                        <select 
                            value={activeFilter}
                            onChange={(e) => setActiveFilter(e.target.value)}
                            className="appearance-none bg-transparent font-bold text-gray-700 py-3 pl-4 pr-10 cursor-pointer focus:outline-none hover:text-primary transition-colors"
                        >
                            {filters.map(f => (
                                <option key={f.id} value={f.id}>{f.label}</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none w-4 h-4" />
                    </div>
                </div>

                {/* Mobile Filter Icon (Fallback) */}
                <div className="md:hidden pl-3 pr-2 text-gray-400">
                    <Search size={20} />
                </div>

                {/* Input */}
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="flex-grow py-3 px-4 bg-transparent text-lg outline-none text-gray-900 placeholder-gray-400"
                    placeholder="O que você procura hoje?"
                />
                
                {/* Button */}
                <button 
                    type="submit"
                    className="px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20 flex-shrink-0"
                >
                    Buscar
                </button>
            </form>
            
            {/* Mobile only category hint */}
            <div className="md:hidden mt-3 flex justify-center">
                 <select 
                    value={activeFilter}
                    onChange={(e) => setActiveFilter(e.target.value)}
                    className="bg-gray-100 text-xs font-bold text-gray-600 py-1 px-3 rounded-full border-none outline-none"
                >
                    {filters.map(f => (
                        <option key={f.id} value={f.id}>{f.label}</option>
                    ))}
                </select>
            </div>
          </div>

        </div>
      </div>

      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Explore por categoria</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Social Card */}
          <Link to="/social" className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 h-80 flex flex-col">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Users className="w-32 h-32 text-primary" />
            </div>
            <div className="p-8 flex-grow flex flex-col justify-end z-10">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Social</h2>
              <p className="text-gray-500 mb-4 text-sm">Conecte-se com amigos, compartilhe momentos e veja o que está acontecendo.</p>
              <div className="flex items-center text-primary font-bold text-sm group-hover:translate-x-1 transition-transform">
                Acessar Feed <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </Link>

          {/* Delivery Card */}
          <Link to="/delivery" className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 h-80 flex flex-col">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Utensils className="w-32 h-32 text-primary" />
            </div>
            <div className="p-8 flex-grow flex flex-col justify-end z-10">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                <Utensils className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Delivery</h2>
              <p className="text-gray-500 mb-4 text-sm">Fome de quê? Peça seus pratos favoritos e receba no conforto de casa.</p>
              <div className="flex items-center text-primary font-bold text-sm group-hover:translate-x-1 transition-transform">
                Pedir Agora <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </Link>

          {/* Events Card */}
          <Link to="/events" className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 h-80 flex flex-col">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Calendar className="w-32 h-32 text-primary" />
            </div>
            <div className="p-8 flex-grow flex flex-col justify-end z-10">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                <Calendar className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Eventos</h2>
              <p className="text-gray-500 mb-4 text-sm">Shows, teatros, workshops e experiências inesquecíveis perto de você.</p>
              <div className="flex items-center text-primary font-bold text-sm group-hover:translate-x-1 transition-transform">
                Explorar <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </Link>

          {/* Travel Card */}
          <Link to="/travel" className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 h-80 flex flex-col">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Map className="w-32 h-32 text-primary" />
            </div>
            <div className="p-8 flex-grow flex flex-col justify-end z-10">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                <Map className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Viagens</h2>
              <p className="text-gray-500 mb-4 text-sm">Descubra novos destinos, reserve hotéis e planeje suas próximas férias.</p>
              <div className="flex items-center text-primary font-bold text-sm group-hover:translate-x-1 transition-transform">
                Viajar <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </Link>

        </div>
      </div>
    </div>
  );
}
