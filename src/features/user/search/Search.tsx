import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

import {
  Search as SearchIcon, Filter, ArrowRight, Star, MapPin,
  Calendar, ShoppingBag, Scissors, Map, Briefcase, Package, SlidersHorizontal,
  Navigation2
} from 'lucide-react';
import { useApp } from '@contexts/AppContext';
import { useDatabase } from '@contexts/DatabaseContext';
import FilterSidebar, { FilterSection } from '@components/layout/FilterSidebar';
import DistanceFilter from '@components/search/DistanceFilter';
import PriceRangeFilter, { PriceRange } from '@components/search/PriceRangeFilter';
import RatingFilter from '@components/search/RatingFilter';
import { useGeolocation } from '@hooks/useGeolocation';
import { calculateDistance, formatDistance, sortByDistance, filterByDistance } from '@features/shared/distanceCalculator';
import { Coordinates } from '@types';

export default function Search() {
  const [searchParams] = useSearchParams();
  const { currentUser } = useApp();
  const { getAllUsers } = useDatabase();

  const query = searchParams.get('q') || '';
  const type = searchParams.get('type') || 'all';
  const subfilter = searchParams.get('subfilter');

  // Fetch all users from database
  const allUsers = getAllUsers();
  const PARTNER_USER = allUsers.filter(u => u.accountType === 'partner');

  // Filter partners by category
  const RESTAURANTS = PARTNER_USER.filter(u => u.businessInfo?.businessCategory === 'Restaurante');
  const EVENTS = PARTNER_USER.filter(u => u.businessInfo?.businessCategory === 'Eventos');
  const SERVICES = PARTNER_USER.filter(u => u.businessInfo?.businessCategory === 'Serviços');
  const PRODUCTS = PARTNER_USER.filter(u => u.businessInfo?.businessCategory === 'Loja');
  const PLACES: any[] = []; // TODO: Add category for places if needed


  // Estados para sidebar de filtros
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Estados dos filtros
  const [selectedRadius, setSelectedRadius] = useState<number | null>(null);
  const [priceRange, setPriceRange] = useState<PriceRange>({ min: 0, max: null });
  const [minRating, setMinRating] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'relevance' | 'distance' | 'rating' | 'price'>('relevance');

  // Geolocalização
  const { coordinates: userLocation } = useGeolocation();

  // Helpers para Filtragem Genérica
  type SearchableItem = {
    name?: string;
    title?: string;
    category?: string;
    businessInfo?: {
      businessName?: string;
      businessCategory?: string;
      servicesOffered?: string[];
      productsOffered?: string[]
    }
  };

  const filterGeneric = <T extends SearchableItem>(items: T[]): T[] => {
    if (!query) return items;
    const lowerQuery = query.toLowerCase();
    return items.filter(item =>
      item.name?.toLowerCase().includes(lowerQuery) ||
      item.title?.toLowerCase().includes(lowerQuery) ||
      item.category?.toLowerCase().includes(lowerQuery) ||
      item.businessInfo?.businessName?.toLowerCase().includes(lowerQuery) ||
      item.businessInfo?.businessCategory?.toLowerCase().includes(lowerQuery) ||
      item.businessInfo?.servicesOffered?.some((s: string) => s.toLowerCase().includes(lowerQuery)) ||
      item.businessInfo?.productsOffered?.some((p: string) => p.toLowerCase().includes(lowerQuery))
    );
  };

  // Função auxiliar para aplicar filtros de preço e avaliação
  const applyFilters = <T extends { rating?: number; price?: number | string; coordinates?: Coordinates }>(
    items: T[]
  ): T[] => {
    let filtered = [...items];

    // Filtro de distância
    if (selectedRadius && userLocation) {
      filtered = filterByDistance(filtered, userLocation, selectedRadius);
    }

    // Filtro de preço
    if (priceRange.min > 0 || priceRange.max !== null) {
      filtered = filtered.filter((item) => {
        const price = typeof item.price === 'string'
          ? parseFloat(item.price.replace(/[^\d.]/g, ''))
          : item.price;

        if (!price) return true;

        const minCheck = price >= priceRange.min;
        const maxCheck = priceRange.max === null || price <= priceRange.max;
        return minCheck && maxCheck;
      });
    }

    // Filtro de avaliação
    if (minRating) {
      filtered = filtered.filter((item) => (item.rating || 0) >= minRating);
    }

    return filtered;
  };

  // Função auxiliar para ordenação
  const sortItems = <T extends { rating?: number; price?: number | string; coordinates?: Coordinates }>(
    items: T[]
  ): T[] => {
    const sorted = [...items];

    switch (sortBy) {
      case 'distance':
        return userLocation ? sortByDistance(sorted, userLocation) : sorted;
      case 'rating':
        return sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      case 'price':
        return sorted.sort((a, b) => {
          const priceA = typeof a.price === 'string'
            ? parseFloat(a.price.replace(/[^\d.]/g, ''))
            : a.price || 0;
          const priceB = typeof b.price === 'string'
            ? parseFloat(b.price.replace(/[^\d.]/g, ''))
            : b.price || 0;
          return priceA - priceB;
        });
      default:
        return sorted;
    }
  };

  // Resultados Filtrados com useMemo para performance
  const filteredRestaurants = useMemo(() => {
    if (type !== 'all' && type !== 'restaurant') return [];
    const filtered = filterGeneric(RESTAURANTS);
    const withFilters = applyFilters(filtered);
    return sortItems(withFilters);
  }, [query, type, selectedRadius, priceRange, minRating, sortBy, userLocation]);

  const filteredEvents = useMemo(() => {
    if (type !== 'all' && type !== 'event') return [];
    const filtered = filterGeneric(EVENTS);
    const withFilters = applyFilters(filtered);
    return sortItems(withFilters);
  }, [query, type, selectedRadius, priceRange, minRating, sortBy, userLocation]);

  const filteredPlaces = useMemo(() => {
    if (type !== 'all' && type !== 'place') return [];
    const filtered = filterGeneric(PLACES);
    const withFilters = applyFilters(filtered);
    return sortItems(withFilters);
  }, [query, type, selectedRadius, priceRange, minRating, sortBy, userLocation]);

  const filteredServices = useMemo(() => {
    if (type !== 'all' && type !== 'service') return [];
    const filtered = filterGeneric(SERVICES);
    const withFilters = applyFilters(filtered);
    return sortItems(withFilters);
  }, [query, type, selectedRadius, priceRange, minRating, sortBy, userLocation]);

  const filteredProducts = useMemo(() => {
    if (type !== 'all' && type !== 'product') return [];
    const filtered = filterGeneric(PRODUCTS);
    const withFilters = applyFilters(filtered);
    return sortItems(withFilters);
  }, [query, type, selectedRadius, priceRange, minRating, sortBy, userLocation]);

  const filteredPartners = useMemo(() => {
    if (type !== 'partner' || currentUser.accountType !== 'partner') return [];
    return filterGeneric(PARTNER_USER);
  }, [query, type, currentUser.accountType]);

  const hasResults =
    filteredRestaurants.length > 0 ||
    filteredEvents.length > 0 ||
    filteredPlaces.length > 0 ||
    filteredServices.length > 0 ||
    filteredProducts.length > 0 ||
    filteredPartners.length > 0;

  const handleClearFilters = () => {
    setSelectedRadius(null);
    setPriceRange({ min: 0, max: null });
    setMinRating(null);
    setSortBy('relevance');
  };

  const totalResults =
    filteredRestaurants.length +
    filteredEvents.length +
    filteredPlaces.length +
    filteredServices.length +
    filteredProducts.length +
    filteredPartners.length;

  // Helper para renderizar distância
  const renderDistance = (coords?: Coordinates) => {
    if (!coords || !userLocation) return null;
    const distance = calculateDistance(userLocation, coords);
    return (
      <span className="text-xs text-zinc-500 flex items-center gap-1">
        <Navigation2 size={10} />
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
          {/* Header */}
          <div className="mb-8">
            <Link to="/" className="text-sm text-zinc-500 hover:text-white mb-2 block">
              ← Voltar para o Portal
            </Link>
            <div className="flex justify-between items-start gap-4">
              <div>
                <h1 className="text-3xl font-bold flex items-center gap-3">
                  <SearchIcon className="text-primary" />
                  Resultados da Busca
                </h1>
                <div className="flex gap-2 mt-2 text-zinc-400 text-sm flex-wrap">
                  {query && <span>Termo: <strong className="text-white">"{query}"</strong></span>}
                  {type !== 'all' && <span>• Categoria: <strong className="text-white capitalize">{type === 'partner' ? 'Parceiros' : type}</strong></span>}
                  {subfilter && <span>• Filtro: <strong className="text-white">{subfilter}</strong></span>}
                  {totalResults > 0 && <span>• <strong className="text-primary">{totalResults}</strong> resultados</span>}
                </div>
              </div>

              {/* Botão de Filtros Mobile */}
              <button
                onClick={() => setIsFilterOpen(true)}
                className="lg:hidden bg-surface border border-border hover:bg-surfaceHighlight px-4 py-2 rounded-xl transition-all flex items-center gap-2"
              >
                <SlidersHorizontal size={18} />
                Filtros
              </button>
            </div>
          </div>

          {/* Barra de Ordenação */}
          <div className="mb-6 flex gap-2 items-center flex-wrap">
            <span className="text-sm text-zinc-500">Ordenar por:</span>
            {['relevance', 'distance', 'rating', 'price'].map((option) => (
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
                {option === 'price' && 'Preço'}
              </button>
            ))}
          </div>

          {/* Resultados */}
          <div className="space-y-8">
            {/* RESTAURANTES */}
            {filteredRestaurants.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4 text-zinc-200 flex items-center gap-2">
                  <ShoppingBag size={18} /> Restaurantes ({filteredRestaurants.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredRestaurants.map((item) => (
                    <Link key={item.id} to={`/delivery/${item.id}`} className="glass p-4 rounded-xl flex gap-4 hover:bg-zinc-800/50 transition-colors group">
                      <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{item.name}</h3>
                        <p className="text-sm text-zinc-400">{item.category}</p>
                        <div className="flex items-center gap-2 text-xs mt-1">
                          <div className="flex items-center gap-1 text-yellow-500">
                            <Star size={12} fill="currentColor" /> {item.rating}
                          </div>
                          {renderDistance(item.coordinates)}
                        </div>
                      </div>
                      <div className="self-center">
                        <ArrowRight size={20} className="text-zinc-600 group-hover:text-primary" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* EVENTOS */}
            {filteredEvents.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4 text-zinc-200 flex items-center gap-2">
                  <Calendar size={18} /> Eventos ({filteredEvents.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredEvents.map((item) => (
                    <Link key={item.id} to={`/events/${item.id}`} className="glass p-4 rounded-xl flex gap-4 hover:bg-zinc-800/50 transition-colors group">
                      <img src={item.image} alt={item.title} className="w-20 h-20 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{item.title}</h3>
                        <div className="flex flex-col gap-1 mt-1 text-xs text-zinc-400">
                          <span className="flex items-center gap-1"><Calendar size={12} /> {item.date}</span>
                          <span className="flex items-center gap-1"><MapPin size={12} /> {item.location}</span>
                          {renderDistance(item.coordinates)}
                        </div>
                      </div>
                      <div className="self-center">
                        <ArrowRight size={20} className="text-zinc-600 group-hover:text-primary" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* VIAGENS */}
            {filteredPlaces.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4 text-zinc-200 flex items-center gap-2">
                  <Map size={18} /> Viagens ({filteredPlaces.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredPlaces.map((item) => (
                    <Link key={item.id} to={`/travel/${item.id}`} className="glass p-4 rounded-xl flex gap-4 hover:bg-zinc-800/50 transition-colors group">
                      <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{item.name}</h3>
                        <p className="text-sm text-zinc-400">{item.location}</p>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <span className="text-xs bg-zinc-800 px-2 py-0.5 rounded text-zinc-300">{item.price}</span>
                          <div className="flex items-center gap-1 text-xs text-yellow-500">
                            <Star size={12} fill="currentColor" /> {item.rating}
                          </div>
                          {renderDistance(item.coordinates)}
                        </div>
                      </div>
                      <div className="self-center">
                        <ArrowRight size={20} className="text-zinc-600 group-hover:text-primary" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* SERVIÇOS */}
            {filteredServices.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4 text-zinc-200 flex items-center gap-2">
                  <Scissors size={18} /> Serviços ({filteredServices.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredServices.map((item) => (
                    <Link key={item.id} to={`/services/${item.id}`} className="glass p-4 rounded-xl flex gap-4 hover:bg-zinc-800/50 transition-colors group">
                      <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{item.name}</h3>
                        <p className="text-sm text-zinc-400">{item.type}</p>
                        <p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">
                          <MapPin size={10} />
                          {item.address}
                        </p>
                        {renderDistance(item.coordinates)}
                      </div>
                      <div className="self-center">
                        <ArrowRight size={20} className="text-zinc-600 group-hover:text-primary" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* PRODUTOS */}
            {filteredProducts.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4 text-zinc-200 flex items-center gap-2">
                  <ShoppingBag size={18} /> Produtos ({filteredProducts.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredProducts.map((item) => (
                    <Link key={item.id} to={`/shop/${item.id}`} className="glass p-4 rounded-xl flex gap-4 hover:bg-zinc-800/50 transition-colors group">
                      <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{item.name}</h3>
                        <p className="text-sm text-zinc-400">{item.store}</p>
                        <p className="font-bold text-white mt-1">R$ {item.price.toFixed(2)}</p>
                      </div>
                      <div className="self-center">
                        <ArrowRight size={20} className="text-zinc-600 group-hover:text-primary" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* PARCEIROS */}
            {currentUser.accountType === 'partner' && filteredPartners.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4 text-zinc-200 flex items-center gap-2">
                  <Briefcase size={18} /> Fornecedores Parceiros ({filteredPartners.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredPartners.map((partner) => (
                    <Link key={partner.id} to={`/profile/${partner.id}`} className="glass p-4 rounded-xl flex gap-4 hover:bg-zinc-800/50 transition-colors group">
                      <img src={partner.avatar} alt={partner.name} className="w-20 h-20 rounded-full object-cover" />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{partner.name}</h3>
                        <p className="text-sm text-zinc-400">{partner.businessInfo?.businessCategory}</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {partner.businessInfo?.productsOffered?.slice(0, 2).map((prod: string, idx: number) => (
                            <span key={idx} className="text-xs bg-zinc-800 px-2 py-0.5 rounded-full text-zinc-500 flex items-center gap-1">
                              <Package size={10} /> {prod}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="self-center">
                        <ArrowRight size={20} className="text-zinc-600 group-hover:text-primary" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {!hasResults && (
              <div className="text-center py-20">
                <Filter size={48} className="mx-auto text-zinc-700 mb-4" />
                <h3 className="text-lg font-medium text-zinc-400">Nenhum resultado encontrado</h3>
                <p className="text-zinc-600">Tente ajustar os filtros ou buscar por outros termos.</p>
              </div>
            )}
          </div>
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