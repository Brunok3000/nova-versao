import React from 'react';
import { Link } from 'react-router-dom';
import { RESTAURANTS } from '../../data/mock';
import { Star, Clock, Bike, Search } from 'lucide-react';

export default function DeliveryHome() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      
      {/* Vertical Search Bar */}
      <div className="mb-8 relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
        <input 
          type="text" 
          placeholder="Buscar pratos, restaurantes ou mercados..." 
          className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl py-4 pl-12 pr-4 text-base focus:border-primary outline-none shadow-sm"
        />
      </div>

      {/* Banners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="h-40 rounded-2xl bg-gradient-to-r from-orange-600 to-red-600 p-6 flex flex-col justify-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-white mb-1">Fome de Burger?</h2>
            <p className="text-white/80 mb-4">Entrega grátis em selecionados</p>
            <button className="bg-white text-orange-600 px-4 py-2 rounded-full text-sm font-bold">Ver Ofertas</button>
          </div>
          <div className="absolute right-0 bottom-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-10 translate-y-10" />
        </div>
        <div className="h-40 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 p-6 flex flex-col justify-center relative overflow-hidden">
           <div className="relative z-10">
            <h2 className="text-2xl font-bold text-white mb-1">Opções Saudáveis</h2>
            <p className="text-white/80 mb-4">Saladas, pokes e mais</p>
            <button className="bg-white text-emerald-600 px-4 py-2 rounded-full text-sm font-bold">Explorar</button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-4 overflow-x-auto pb-6 hide-scrollbar">
        {['Tudo', 'Brasileira', 'Japonesa', 'Burger', 'Pizza', 'Doces', 'Bebidas'].map((cat, i) => (
          <button 
            key={cat}
            className={`px-6 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${i === 0 ? 'bg-white text-black' : 'bg-surface border border-border text-zinc-400 hover:text-white hover:border-zinc-600'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Restaurant List */}
      <h2 className="text-xl font-bold mb-4">Restaurantes Próximos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {RESTAURANTS.map((rest) => (
          <Link to={`/delivery/${rest.id}`} key={rest.id} className="group bg-surface border border-border rounded-xl overflow-hidden hover:border-zinc-600 transition-all cursor-pointer block">
            <div className="h-40 overflow-hidden relative">
              <img src={rest.image} alt={rest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              {rest.hasFreeDelivery && (
                <div className="absolute top-3 left-3 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">
                  Entrega Grátis
                </div>
              )}
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-bold text-lg">{rest.name}</h3>
                <div className="flex items-center gap-1 bg-zinc-800 px-1.5 py-0.5 rounded text-sm">
                  <Star size={12} className="text-yellow-500 fill-yellow-500" />
                  <span>{rest.rating}</span>
                </div>
              </div>
              <p className="text-zinc-400 text-sm mb-3">{rest.category}</p>
              <div className="flex items-center gap-4 text-xs text-zinc-500 font-medium">
                <span className="flex items-center gap-1"><Clock size={14} /> {rest.deliveryTime}</span>
                <span className="flex items-center gap-1"><Bike size={14} /> R$ 5,99</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
