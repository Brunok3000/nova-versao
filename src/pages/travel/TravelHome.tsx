import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Search } from 'lucide-react';
import { PLACES } from '../../data/mock';

export default function TravelHome() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      
      {/* Vertical Search Bar */}
      <div className="mb-8 relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
        <input 
          type="text" 
          placeholder="Buscar destinos, hotéis ou passagens..." 
          className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl py-4 pl-12 pr-4 text-base focus:border-primary outline-none shadow-sm"
        />
      </div>

      <div className="relative rounded-3xl overflow-hidden h-[400px] mb-10 group">
        <img 
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
          alt="Travel Hero" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 md:p-12 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">O mundo espera.</h1>
          <p className="text-lg text-zinc-300 mb-6">Descubra hotéis únicos e experiências inesquecíveis curadas para você.</p>
          <button className="bg-white text-black px-8 py-3 rounded-full font-bold text-lg hover:bg-zinc-200 transition-colors">
            Planejar Viagem
          </button>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-6">Destinos em Alta</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PLACES.map(place => (
          <Link to={`/travel/${place.id}`} key={place.id} className="group cursor-pointer block">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] mb-4 relative">
              <img src={place.image} alt={place.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-3 right-3 bg-black/50 backdrop-blur px-2 py-1 rounded text-xs font-bold text-white flex items-center gap-1">
                <Star size={10} className="fill-white" /> {place.rating}
              </div>
            </div>
            <h3 className="font-bold text-xl group-hover:text-primary transition-colors">{place.name}</h3>
            <p className="text-zinc-400 flex items-center gap-1 text-sm mt-1">
              <MapPin size={14} /> {place.location} • <span className="text-zinc-300">{place.price}</span>
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
