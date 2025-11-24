import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin } from 'lucide-react';
import { Event } from '../types';

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const date = new Date(event.date);
  const formattedDate = new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'short',
    weekday: 'short'
  }).format(date);

  return (
    <Link to={`/event/${event.id}`} className="group block bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
      <div className="relative h-40 overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded text-xs font-bold text-gray-800 shadow-sm">
            {event.category === 'online' ? 'Online' : event.city.split(',')[0]}
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
            <p className="text-xs font-semibold text-[#0057ff] uppercase tracking-wide">
                {formattedDate} • {date.getHours()}h
            </p>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#0057ff] transition-colors">
          {event.title}
        </h3>
        
        <div className="flex items-center text-gray-500 text-sm mb-3">
          <MapPin size={14} className="mr-1" />
          <span className="truncate">{event.location}</span>
        </div>

        <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
            <span className="text-sm text-gray-500">A partir de</span>
            <span className="font-bold text-gray-900">
                {event.price === 0 ? 'Grátis' : `R$ ${event.price.toFixed(2).replace('.', ',')}`}
            </span>
        </div>
      </div>
    </Link>
  );
}
