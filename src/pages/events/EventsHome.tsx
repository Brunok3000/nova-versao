import React from 'react';
import { Link } from 'react-router-dom';
import { EVENTS } from '../../data/mock';
import { Calendar, MapPin, Ticket, Search } from 'lucide-react';

export default function EventsHome() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      
      {/* Vertical Search Bar */}
      <div className="mb-8 relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
        <input 
          type="text" 
          placeholder="Buscar shows, teatros, artistas..." 
          className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl py-4 pl-12 pr-4 text-base focus:border-primary outline-none shadow-sm"
        />
      </div>

      <h1 className="text-3xl font-bold mb-8">Descubra Eventos</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {EVENTS.map((event) => (
          <Link to={`/events/${event.id}`} key={event.id} className="flex flex-col md:flex-row bg-surface border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-colors group block">
            <div className="md:w-2/5 relative overflow-hidden">
              <img src={event.image} alt={event.title} className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent md:hidden" />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <span className="text-primary text-sm font-bold bg-primary/10 px-3 py-1 rounded-full">{event.category}</span>
                <span className="text-zinc-400 text-sm font-mono">R$ {event.price}</span>
              </div>
              
              <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
              
              <div className="space-y-2 mb-6 text-zinc-400 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-zinc-500" />
                  {event.date}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-zinc-500" />
                  {event.location}
                </div>
              </div>

              <div className="mt-auto pt-4 border-t border-border flex justify-between items-center">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-surface flex items-center justify-center text-[10px]">
                      U{i}
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-surface flex items-center justify-center text-[10px] text-zinc-400">
                    +40
                  </div>
                </div>
                <button className="flex items-center gap-2 bg-white text-black px-5 py-2 rounded-lg font-bold text-sm hover:bg-zinc-200 transition-colors">
                  <Ticket size={16} />
                  Ingressos
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
