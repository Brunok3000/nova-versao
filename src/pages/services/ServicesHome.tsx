import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, Scissors, Stethoscope, Dumbbell, Briefcase, Search, MapPin, Star } from 'lucide-react';
import { SERVICES } from '../../data/mock';

export default function ServicesHome() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      
      {/* Vertical Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
        <input 
          type="text" 
          placeholder="Buscar serviços, profissionais ou clínicas..." 
          className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl py-4 pl-12 pr-4 text-base focus:border-primary outline-none shadow-sm"
        />
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Agendar Serviços</h1>
        <Link to="/activity" className="text-primary text-sm font-medium hover:underline">Ver meus agendamentos</Link>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: Scissors, label: 'Beleza', color: 'bg-purple-500' },
          { icon: Stethoscope, label: 'Saúde', color: 'bg-blue-500' },
          { icon: Dumbbell, label: 'Fitness', color: 'bg-orange-500' },
          { icon: Briefcase, label: 'Pro', color: 'bg-zinc-500' },
        ].map((cat) => (
          <div key={cat.label} className="flex flex-col items-center gap-2 cursor-pointer group">
            <div className={`w-16 h-16 rounded-2xl ${cat.color} bg-opacity-20 flex items-center justify-center group-hover:scale-105 transition-transform`}>
              <cat.icon className={`text-${cat.color.split('-')[1]}-400`} size={28} />
            </div>
            <span className="text-sm font-medium text-zinc-400 group-hover:text-white">{cat.label}</span>
          </div>
        ))}
      </div>

      {/* Popular Services */}
      <h2 className="text-xl font-bold">Populares na sua região</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SERVICES.map((service) => (
          <Link to={`/services/${service.id}`} key={service.id} className="glass rounded-xl overflow-hidden group cursor-pointer block border border-transparent hover:border-zinc-700 transition-all">
            <div className="h-48 overflow-hidden relative">
              <img src={service.image} alt={service.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 right-3 bg-black/60 backdrop-blur px-2 py-1 rounded text-xs font-bold text-white flex items-center gap-1">
                <Star size={10} className="fill-white" /> {service.rating}
              </div>
              {service.isOpen ? (
                 <div className="absolute bottom-3 left-3 bg-emerald-500/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-white uppercase">
                    Aberto Agora
                 </div>
              ) : (
                 <div className="absolute bottom-3 left-3 bg-zinc-500/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold text-white uppercase">
                    Fechado
                 </div>
              )}
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{service.name}</h3>
              <p className="text-zinc-400 text-sm mb-2">{service.type}</p>
              <div className="flex items-center gap-1 text-xs text-zinc-500 mb-4">
                <MapPin size={12} /> {service.address}
              </div>
              <button className="w-full py-2 rounded-lg bg-primary/10 text-primary font-semibold hover:bg-primary hover:text-white transition-colors">
                Agendar Horário
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
