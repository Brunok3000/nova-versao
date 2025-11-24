import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { CategoryFilter } from './components/CategoryFilter';
import { PlaceCard } from './components/PlaceCard';
import { BottomNav } from './components/BottomNav';
import { places } from './data/places';
import { MapPinOff } from 'lucide-react';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('home');

  const filteredPlaces = useMemo(() => {
    return places.filter((place) => {
      const matchesSearch = place.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            place.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || place.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0 font-sans text-gray-900">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      
      <main className="max-w-7xl mx-auto pt-2">
        <div className="mb-6">
          <div className="px-4 md:px-8 mb-2 flex justify-between items-end">
            <h2 className="text-xl font-bold text-gray-800">Categorias</h2>
            <button className="text-sm text-orange-600 font-medium hover:underline">Ver todas</button>
          </div>
          <CategoryFilter 
            selectedCategory={selectedCategory} 
            onSelectCategory={setSelectedCategory} 
          />
        </div>

        <div className="px-4 md:px-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">
              {searchQuery ? 'Resultados da busca' : 'Perto de você'}
            </h2>
            <span className="text-sm text-gray-500">{filteredPlaces.length} locais encontrados</span>
          </div>

          {filteredPlaces.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPlaces.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="bg-gray-100 p-4 rounded-full mb-4">
                <MapPinOff className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-700">Nenhum local encontrado</h3>
              <p className="text-gray-500 max-w-xs">Tente buscar por outro termo ou mude a categoria selecionada.</p>
              <button 
                onClick={() => {setSearchQuery(''); setSelectedCategory('all');}}
                className="mt-4 text-orange-600 font-medium hover:underline"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
