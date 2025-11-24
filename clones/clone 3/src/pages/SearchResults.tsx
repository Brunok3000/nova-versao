import React from 'react';
import { PLACES } from '../data/mock';
import PlaceCard from '../components/PlaceCard';
import { Map } from 'lucide-react';

export default function SearchResults() {
  return (
    <div className="bg-[#f2f2f2] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Hotéis e lugares para ficar em Rio de Janeiro</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <div className="w-full lg:w-1/4">
                <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-gray-900">Ver no mapa</h3>
                        <button className="text-sm text-blue-600 hover:underline">Expandir</button>
                    </div>
                    <div className="h-32 bg-gray-200 rounded flex items-center justify-center relative overflow-hidden">
                        <Map className="text-gray-400" />
                        <div className="absolute inset-0 bg-black/5 hover:bg-black/10 transition-colors cursor-pointer"></div>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h3 className="font-bold text-gray-900 mb-4">Filtros populares</h3>
                    <div className="space-y-3">
                        {['Café da manhã incluso', 'Piscina', 'Estacionamento grátis', 'Wi-Fi grátis', '4 estrelas ou mais'].map((filter, idx) => (
                            <label key={idx} className="flex items-center">
                                <input type="checkbox" className="rounded border-gray-300 text-[#00aa6c] focus:ring-[#00aa6c]" />
                                <span className="ml-2 text-sm text-gray-700">{filter}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>

            {/* Results List */}
            <div className="w-full lg:w-3/4">
                <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex justify-between items-center">
                    <span className="font-bold text-gray-900">{PLACES.length} propriedades encontradas</span>
                    <select className="border-gray-300 rounded-md text-sm focus:ring-black focus:border-black">
                        <option>Recomendados</option>
                        <option>Preço: Menor para Maior</option>
                        <option>Avaliação dos viajantes</option>
                    </select>
                </div>

                <div>
                    {PLACES.map(place => (
                        <PlaceCard key={place.id} place={place} variant="horizontal" />
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
