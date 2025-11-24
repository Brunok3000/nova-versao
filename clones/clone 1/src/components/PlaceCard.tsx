import React from 'react';
import { Place } from '../types';
import { Star, Clock, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

interface PlaceCardProps {
  place: Place;
}

export const PlaceCard: React.FC<PlaceCardProps> = ({ place }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all cursor-pointer group"
    >
      <div className="relative h-40 overflow-hidden">
        <img 
          src={place.image} 
          alt={place.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
          <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
          <span className="text-xs font-bold text-gray-800">{place.rating}</span>
          <span className="text-[10px] text-gray-500">({place.reviews})</span>
        </div>
        <div className="absolute top-3 left-3">
            {place.isOpen ? (
                <span className="bg-green-500/90 text-white text-[10px] font-bold px-2 py-1 rounded-full backdrop-blur-sm">
                    ABERTO
                </span>
            ) : (
                <span className="bg-red-500/90 text-white text-[10px] font-bold px-2 py-1 rounded-full backdrop-blur-sm">
                    FECHADO
                </span>
            )}
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-gray-800 text-lg line-clamp-1">{place.name}</h3>
        </div>
        
        <div className="flex items-center gap-1 text-gray-500 text-xs mb-3">
          <MapPin className="w-3 h-3" />
          <span className="line-clamp-1">{place.address} • {place.distance}</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {place.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded-md font-medium">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-50">
            <div className="flex gap-1">
                {Array.from({ length: 3 }).map((_, i) => (
                    <span key={i} className={`text-xs font-bold ${
                        i < (place.priceRange === 'cheap' ? 1 : place.priceRange === 'moderate' ? 2 : 3) 
                        ? 'text-green-600' 
                        : 'text-gray-300'
                    }`}>$</span>
                ))}
            </div>
            <button className="text-xs font-semibold text-orange-600 hover:text-orange-700">
                Ver detalhes
            </button>
        </div>
      </div>
    </motion.div>
  );
};
