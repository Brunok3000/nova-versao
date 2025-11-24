import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PLACES } from '../../data/mock';
import PlaceCard from '../../components/PlaceCard';
import { Search, Map } from 'lucide-react';

export default function TravelHome() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
        navigate(`/search?q=${encodeURIComponent(query)}&type=travel`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-6">
            <Map className="text-primary w-6 h-6" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-8 tracking-tight">
          Para onde você quer ir?
        </h1>
        <form onSubmit={handleSearch} className="max-w-3xl mx-auto relative group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="block w-full pl-12 pr-24 py-4 rounded-full border border-gray-200 text-lg placeholder-gray-400 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none shadow-sm hover:shadow-md transition-all"
              placeholder="Hotéis, destinos, atrações..."
            />
            <button type="submit" className="absolute right-2 top-2 bottom-2 px-6 bg-primary text-white font-bold rounded-full hover:bg-primary-dark transition-colors shadow-md">
                Buscar
            </button>
        </form>
      </div>

      <div className="bg-white py-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Recomendados para você</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {PLACES.map(place => (
                    <PlaceCard key={place.id} place={place} />
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
