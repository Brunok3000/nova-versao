import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Place } from '../types';
import RatingBubbles from './RatingBubbles';

interface PlaceCardProps {
  place: Place;
  variant?: 'vertical' | 'horizontal';
}

export default function PlaceCard({ place, variant = 'vertical' }: PlaceCardProps) {
  if (variant === 'horizontal') {
    return (
      <Link to={`/detail/${place.id}`} className="group flex flex-col md:flex-row bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow mb-4">
        <div className="relative md:w-64 h-48 md:h-auto flex-shrink-0">
          <img src={place.image} alt={place.name} className="w-full h-full object-cover" />
          <button className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100">
            <Heart className="w-4 h-4 text-gray-600" />
          </button>
        </div>
        <div className="p-4 flex flex-col justify-between flex-grow">
          <div>
            <h3 className="text-xl font-bold text-gray-900 group-hover:underline decoration-2">{place.name}</h3>
            <div className="flex items-center mt-1 mb-2">
              <RatingBubbles rating={place.rating} size="sm" />
              <span className="text-sm text-gray-500 ml-2">{place.reviewCount.toLocaleString()} avaliações</span>
            </div>
            <div className="text-sm text-gray-600 mb-2">
                {place.type === 'hotel' ? 'Hotel' : place.type === 'restaurant' ? 'Restaurante' : 'Atração'} • {place.location}
            </div>
            {place.amenities.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                    {place.amenities.slice(0, 3).map((amenity, idx) => (
                        <span key={idx} className="text-xs text-gray-500 border border-gray-200 px-2 py-1 rounded">{amenity}</span>
                    ))}
                </div>
            )}
          </div>
          <div className="mt-4 flex justify-between items-end">
            {place.badges && place.badges.length > 0 && (
                <span className="text-xs font-bold text-red-700 border border-red-200 bg-red-50 px-2 py-1 rounded">
                    {place.badges[0]}
                </span>
            )}
            <div className="text-right">
                {place.priceRange && <div className="text-lg font-bold">{place.priceRange.split('-')[0]}</div>}
                <button className="mt-2 px-4 py-2 bg-[#f2b203] hover:bg-[#e6a800] text-black font-bold rounded-full text-sm transition-colors">
                    Ver oferta
                </button>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Vertical Card (Default)
  return (
    <Link to={`/detail/${place.id}`} className="group block">
      <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-2">
        <img 
            src={place.image} 
            alt={place.name} 
            className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
        />
        <button className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100">
            <Heart className="w-4 h-4 text-gray-600" />
        </button>
        {place.badges && place.badges.length > 0 && (
            <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-gray-800">
                {place.badges[0]}
            </div>
        )}
      </div>
      <div>
        <h3 className="font-bold text-gray-900 group-hover:underline decoration-2 truncate">{place.name}</h3>
        <div className="flex items-center mt-1">
            <RatingBubbles rating={place.rating} size="sm" />
            <span className="text-xs text-gray-500 ml-1">{place.reviewCount}</span>
        </div>
        <p className="text-sm text-gray-500 mt-1 truncate">{place.location}</p>
      </div>
    </Link>
  );
}
