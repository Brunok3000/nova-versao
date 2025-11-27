import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Ticket, Search, SlidersHorizontal, Navigation2 } from 'lucide-react';
import FilterSidebar, { FilterSection } from '@components/layout/FilterSidebar';
import DistanceFilter from '@components/search/DistanceFilter';
import PriceRangeFilter, { PriceRange } from '@components/search/PriceRangeFilter';
import { useGeolocation } from '@hooks/useGeolocation';
import { calculateDistance, formatDistance, sortByDistance, filterByDistance } from '@features/shared/distanceCalculator';

export default function EventsHome() {
  const [query, setQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Estados dos filtros
  const [selectedRadius, setSelectedRadius] = useState<number | null>(null);
  const [priceRange, setPriceRange] = useState<PriceRange>({ min: 0, max: null });
  const [sortBy, setSortBy] = useState<'relevance' | 'distance' | 'date' | 'price'>('relevance');

  // Geolocalização
  const { coordinates: userLocation } = useGeolocation();

  // Filtros e ordenação
  const filteredEvents = useMemo(() => {
    let filtered = [...EVENTS];

    // Filtro por query
    if (query) {
      const lowerQuery = query.toLowerCase();
      filtered = filtered.filter(
        (e) =>
          e.title.toLowerCase().includes(lowerQuery) ||
          e.category.toLowerCase().includes(lowerQuery) ||
          e.location.toLowerCase().includes(lowerQuery)
      );
    }

    // Filtro de distância
    if (selectedRadius && userLocation) {
      filtered = filterByDistance(filtered, userLocation, selectedRadius);
    }

    // Filtro de preço
    if (priceRange.min > 0 || priceRange.max !== null) {
      filtered = filtered.filter((e) => {
        const price = e.price;
        const minCheck = price >= priceRange.min;
        const maxCheck = priceRange.max === null || price <= priceRange.max;
        return minCheck && maxCheck;
      });
    }

    // Ordenação
    switch (sortBy) {
      case 'distance':
        return userLocation ? sortByDistance(filtered, userLocation) : filtered;
      case 'date':
        return filtered.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      case 'price':
        return filtered.sort((a, b) => a.price - b.price);
      default:
        return filtered;
    }
  }, [query, selectedRadius, priceRange, sortBy, userLocation]);

  const handleClearFilters = () => {
    setSelectedRadius(null);
    setPriceRange({ min: 0, max: null });
    setSortBy('relevance');
    setQuery('');
  };

  // Helper para renderizar distância
  const renderDistance = (coords?: { lat: number; lng: number }) => {
    if (!coords || !userLocation) return null;
    const distance = calculateDistance(userLocation, coords);
    return (
      <span className="flex items-center gap-1 text-xs text-zinc-500">
        <Navigation2 size={12} />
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

              <FilterSection title="Preço" defaultExpanded>
                <PriceRangeFilter
                  selectedRange={priceRange}
                  onRangeChange={setPriceRange}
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
                placeholder="Buscar shows, teatros, artistas..."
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

          {/* Header com título e contador */}
          <div className="mb-6 flex justify-between items-center">
            <h1 className="text-3xl font-bold">
              Descubra Eventos ({filteredEvents.length})
            </h1>
          </div>

          {/* Barra de Ordenação */}
          <div className="mb-6 flex gap-2 items-center flex-wrap">
            <span className="text-sm text-zinc-500">Ordenar por:</span>
            {['relevance', 'distance', 'date', 'price'].map((option) => (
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
                {option === 'date' && 'Data'}
                {option === 'price' && 'Preço'}
              </button>
            ))}
          </div>

          {/* Events Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredEvents.map((event) => (
              <Link
                to={`/events/${event.id}`}
                key={event.id}
                className="flex flex-col md:flex-row bg-surface border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-colors group block"
              >
                <div className="md:w-2/5 relative overflow-hidden h-48 md:h-auto">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent md:hidden" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-primary text-sm font-bold bg-primary/10 px-3 py-1 rounded-full">
                      {event.category}
                    </span>
                    <span className="text-zinc-400 text-sm font-mono">
                      R$ {event.price.toFixed(2)}
                    </span>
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
                    {renderDistance(event.coordinates)}
                  </div>

                  <div className="mt-auto pt-4 border-t border-border flex justify-between items-center">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-surface flex items-center justify-center text-[10px]"
                        >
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

          {filteredEvents.length === 0 && (
            <div className="text-center py-20">
              <Calendar size={48} className="mx-auto text-zinc-700 mb-4" />
              <h3 className="text-lg font-medium text-zinc-400">
                Nenhum evento encontrado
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

          <FilterSection title="Preço" defaultExpanded>
            <PriceRangeFilter
              selectedRange={priceRange}
              onRangeChange={setPriceRange}
            />
          </FilterSection>
        </FilterSidebar>
      </div>
    </div>
  );
}
