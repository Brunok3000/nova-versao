import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EVENTS } from '../../data/mock';
import { Calendar, MapPin, Search, Ticket } from 'lucide-react';

export default function EventsHome() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
        navigate(`/search?q=${encodeURIComponent(query)}&type=events`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="bg-primary text-white pt-10 pb-20 px-4 rounded-b-[2.5rem] shadow-lg shadow-primary/20">
        <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">Viva momentos únicos</h1>
            <p className="text-white/80 mb-8 text-lg">Descubra os melhores eventos acontecendo perto de você.</p>
            
            <form onSubmit={handleSearch} className="bg-white rounded-2xl p-2 max-w-3xl mx-auto flex flex-col md:flex-row gap-2 shadow-xl">
                <div className="flex-grow flex items-center px-4 py-3 bg-gray-50 rounded-xl border border-transparent focus-within:border-primary/50 focus-within:bg-white transition-all">
                    <Search className="text-gray-400 mr-2" />
                    <input 
                        type="text" 
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Busque por shows, teatro, workshops..." 
                        className="bg-transparent w-full text-gray-900 focus:outline-none placeholder-gray-400" 
                    />
                </div>
                <button type="submit" className="bg-gray-900 text-white font-bold py-3 px-8 rounded-xl hover:bg-gray-800 transition-colors">
                    Buscar
                </button>
            </form>
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-6xl mx-auto px-4 -mt-10 mb-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-center border border-gray-100">
            {[
                { label: 'Festas', icon: Ticket },
                { label: 'Teatros', icon: Calendar },
                { label: 'Cursos', icon: MapPin }, // Placeholder icons
                { label: 'Esportes', icon: Ticket }
            ].map((cat, idx) => (
                <div key={idx} className="p-4 rounded-xl hover:bg-primary/5 cursor-pointer transition-colors group flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 group-hover:bg-primary group-hover:text-white transition-colors">
                        <cat.icon size={20} />
                    </div>
                    <span className="font-bold text-gray-700 group-hover:text-primary transition-colors">{cat.label}</span>
                </div>
            ))}
        </div>
      </div>

      {/* Events List */}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Destaques da semana</h2>
            <a href="#" className="text-primary font-bold text-sm hover:underline">Ver todos</a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {EVENTS.map(event => (
                <div onClick={() => navigate(`/event/${event.id}`)} key={event.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer border border-gray-100">
                    <div className="h-52 overflow-hidden relative">
                        <img src={event.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-bold text-primary shadow-sm">
                            {event.category}
                        </div>
                    </div>
                    <div className="p-6">
                        <div className="text-xs font-bold text-primary uppercase mb-2 tracking-wider">
                            {new Date(event.date).toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' })}
                        </div>
                        <h3 className="font-bold text-gray-900 text-xl mb-3 line-clamp-2 group-hover:text-primary transition-colors">{event.title}</h3>
                        <div className="flex items-center text-gray-500 text-sm mb-5">
                            <MapPin size={16} className="mr-1.5 text-gray-400" /> {event.city}
                        </div>
                        <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                            <span className="text-sm text-gray-500 font-medium">A partir de</span>
                            <span className="font-bold text-xl text-gray-900">
                                {event.price === 0 ? 'Grátis' : `R$ ${event.price.toFixed(2)}`}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
