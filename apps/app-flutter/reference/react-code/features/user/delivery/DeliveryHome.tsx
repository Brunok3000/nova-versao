import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Bike, Search, SlidersHorizontal, Navigation2 } from 'lucide-react';
import FilterSidebar, { FilterSection } from '@components/layout/FilterSidebar';
import DistanceFilter from '@components/search/DistanceFilter';
import RatingFilter from '@components/search/RatingFilter';
import { useGeolocation } from '@hooks/useGeolocation';
import { calculateDistance, formatDistance, sortByDistance, filterByDistance } from '@features/shared/distanceCalculator';

export default function DeliveryHome() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tudo');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Estados dos filtros
  const [selectedRadius, setSelectedRadius] = useState<number | null>(null);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'relevance' | 'distance' | 'rating'>('relevance');

  // Geolocalização
  const { coordinates: userLocation } = useGeolocation();

  const categories = ['Tudo', 'Brasileira', 'Japonesa', 'Hamburgueria', 'Pizza', 'Doces', 'Bebidas'];

  // Filtros e ordenação
  const filteredRestaurants = useMemo(() => {
    let filtered = [...RESTAURANTS];

    // Filtro por query
    if (query) {
      const lowerQuery = query.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.name.toLowerCase().includes(lowerQuery) ||
          r.category.toLowerCase().includes(lowerQuery)
      );
    }

    // Filtro por categoria
    if (selectedCategory !== 'Tudo') {
      filtered = filtered.filter((r) => r.category === selectedCategory);
    }

    // Filtro de distância
    if (selectedRadius && userLocation) {
      filtered = filterByDistance(filtered, userLocation, selectedRadius);
    }

    // Filtro de avaliação
    if (minRating) {
      filtered = filtered.filter((r) => r.rating >= minRating);
    }

    // Ordenação
    switch (sortBy) {
      case 'distance':
        return userLocation ? sortByDistance(filtered, userLocation) : filtered;
      case 'rating':
        return filtered.sort((a, b) => b.rating - a.rating);
      default:
        return filtered;
    }
  }, [query, selectedCategory, selectedRadius, minRating, sortBy, userLocation]);

  const handleClearFilters = () => {
    setSelectedRadius(null);
    setMinRating(null);
    setSortBy('relevance');
    setSelectedCategory('Tudo');
    setQuery('');
  };

  // Helper para renderizar distância
  const renderDistance = (coords?: { lat: number; lng: number }) => {
    if (!coords || !userLocation) return null;
    const distance = calculateDistance(userLocation, coords);
    return (
      <span className="flex items-center gap-1">
        <Navigation2 size={14} />
        {formatDistance(distance)}
      </span>
    );
  };

  return (
    <div className="min-h-screen">
      <div className="flex gap-6 max-w-7xl mx-auto p-6">
        {/* Sidebar de Filtros (Desktop) */}
        <div className="hidden lg:block">
          <div className="w-80 sticky top-20">
            <FilterSidebar
              isOpen={true}
              onClose={() => { }}
              onClearFilters={handleClearFilters}
            >
              <FilterSection title="Distância" defaultExpanded>
                <DistanceFilter
                  selectedRadius={selectedRadius}
                  onRadiusChange={setSelectedRadius}
                />
              </FilterSection>

              <FilterSection title="Avaliação" defaultExpanded>
                <RatingFilter
                  selectedRating={minRating}
                  onRatingChange={setMinRating}
                />
              </FilterSection>
            </FilterSidebar>
          </div>
        </div>

        {/* Conteúdo Principal */}
        <div className="flex-1">
          {/* Vertical Search Bar */}
          <div className="mb-6 flex gap-3">
            <div className="relative flex-1">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                size={20}
              />
              <input
                type="text"
                placeholder="Buscar pratos, restaurantes ou mercados..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl py-4 pl-12 pr-4 text-base focus:border-primary outline-none shadow-sm"
              />
            </div>

            {/* Botão de Filtros Mobile */}
            <button
              onClick={() => setIsFilterOpen(true)}
              className="lg:hidden bg-surface border border-border hover:bg-surfaceHighlight px-4 py-2 rounded-xl transition-all flex items-center gap-2"
            >
              <SlidersHorizontal size={18} />
            </button>
          </div>

          {/* Banners */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="h-40 rounded-2xl bg-gradient-to-r from-orange-600 to-red-600 p-6 flex flex-col justify-center relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-white mb-1">
                  Fome de Burger?
                </h2>
                <p className="text-white/80 mb-4">
                  Entrega grátis em selecionados
                </p>
                <button className="bg-white text-orange-600 px-4 py-2 rounded-full text-sm font-bold">
                  Ver Ofertas
                </button>
              </div>
              <div className="absolute right-0 bottom-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-10 translate-y-10" />
            </div>
            <div className="h-40 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 p-6 flex flex-col justify-center relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-white mb-1">
                  Opções Saudáveis
                </h2>
                <p className="text-white/80 mb-4">Saladas, pokes e mais</p>
                <button className="bg-white text-emerald-600 px-4 py-2 rounded-full text-sm font-bold">
                  Explorar
                </button>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="flex gap-4 overflow-x-auto pb-6 hide-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${selectedCategory === cat
                  ? 'bg-white text-black'
                  : 'bg-surface border border-border text-zinc-400 hover:text-white hover:border-zinc-600'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Barra de Ordenação */}
          <div className="mb-6 flex gap-2 items-center flex-wrap">
            <span className="text-sm text-zinc-500">Ordenar por:</span>
            {['relevance', 'distance', 'rating'].map((option) => (
              <button
                key={option}
                onClick={() => setSortBy(option as typeof sortBy)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${sortBy === option
                  ? 'bg-primary text-white'
                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                  }`}
              >
                {option === 'relevance' && 'Relevância'}
                {option === 'distance' && 'Proximidade'}
                {option === 'rating' && 'Avaliação'}
              </button>
            ))}
          </div>

          {/* Restaurant List */}
          <div className="mb-4 flex justify-between items-center">
            <h2 className="text-xl font-bold">
              Restaurantes ({filteredRestaurants.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((rest) => (
              <Link
                to={`/delivery/${rest.id}`}
                key={rest.id}
                className="group bg-surface border border-border rounded-xl overflow-hidden hover:border-zinc-600 transition-all cursor-pointer block"
              >
                <div className="h-40 overflow-hidden relative">
                  <img
                    src={rest.image}
                    alt={rest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {rest.hasFreeDelivery && (
                    <div className="absolute top-3 left-3 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">
                      Entrega Grátis
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-lg">
                      {rest.ownerId ? (
                        <Link
                          to={`/profile/${rest.ownerId}`}
                          onClick={(e) => e.stopPropagation()}
                          className="hover:text-primary hover:underline transition-colors relative z-10"
                        >
                          {rest.name}
                        </Link>
                      ) : (
                        rest.name
                      )}
                    </h3>
                    <div className="flex items-center gap-1 bg-zinc-800 px-1.5 py-0.5 rounded text-sm">
                      <Star
                        size={12}
                        className="text-yellow-500 fill-yellow-500"
                      />
                      <span>{rest.rating}</span>
                    </div>
                  </div>
                  <p className="text-zinc-400 text-sm mb-3">{rest.category}</p>
                  <div className="flex items-center gap-4 text-xs text-zinc-500 font-medium">
                    <span className="flex items-center gap-1">
                      <Clock size={14} /> {rest.deliveryTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Bike size={14} /> R$ 5,99
                    </span>
                    {renderDistance(rest.coordinates)}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredRestaurants.length === 0 && (
            <div className="text-center py-20">
              <Search size={48} className="mx-auto text-zinc-700 mb-4" />
              <h3 className="text-lg font-medium text-zinc-400">
                Nenhum restaurante encontrado
              </h3>
              <p className="text-zinc-600">
                Tente ajustar os filtros ou buscar por outros termos.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Sidebar de Filtros Mobile */}
      <div className="lg:hidden">
        <FilterSidebar
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
          onApplyFilters={() => setIsFilterOpen(false)}
          onClearFilters={handleClearFilters}
        >
          <FilterSection title="Distância" defaultExpanded>
            <DistanceFilter
              selectedRadius={selectedRadius}
              onRadiusChange={setSelectedRadius}
            />
          </FilterSection>

          <FilterSection title="Avaliação" defaultExpanded>
            <RatingFilter
              selectedRating={minRating}
              onRatingChange={setMinRating}
            />
          </FilterSection>
        </FilterSidebar>
      </div>
    </div>
  );
}
