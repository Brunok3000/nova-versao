import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, Bike, ArrowLeft, Plus, MapPin } from 'lucide-react';
import { RESTAURANTS } from '../../data/mock';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../lib/utils';
import ActionButtons from '../../components/shared/ActionButtons';
import MapComponent from '../../components/shared/MapComponent';

export default function RestaurantDetails() {
  const { id } = useParams();
  const restaurant = RESTAURANTS.find(r => r.id === id) || RESTAURANTS[0];
  const { addToCart } = useCart();

  const handleAddItem = (index: number) => {
    addToCart({
      id: `food-${restaurant.id}-${index}`,
      name: `Prato Especial ${index}`,
      price: 45.90,
      image: `https://source.unsplash.com/random/200x200?food&sig=${index}`,
      type: 'food',
      storeName: restaurant.name
    });
  };

  return (
    <div className="pb-24">
      {/* Hero Image */}
      <div className="h-64 w-full relative">
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center">
            <Link to="/delivery" className="p-2 bg-black/50 backdrop-blur rounded-full text-white hover:bg-black/70 transition-colors">
                <ArrowLeft size={20} />
            </Link>
            <ActionButtons 
              item={{
                id: restaurant.id,
                name: restaurant.name,
                image: restaurant.image,
                type: 'restaurant'
              }} 
            />
        </div>
      </div>

      <div className="px-6 -mt-12 relative z-10">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">{restaurant.name}</h1>
            <p className="text-zinc-400">{restaurant.category}</p>
          </div>
          <div className="bg-zinc-800 px-3 py-1 rounded-lg flex items-center gap-1">
            <Star size={16} className="text-yellow-500 fill-yellow-500" />
            <span className="font-bold">{restaurant.rating}</span>
          </div>
        </div>

        <div className="flex gap-6 text-sm text-zinc-400 border-b border-zinc-800 pb-6 mb-6">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-primary" />
            {restaurant.deliveryTime}
          </div>
          <div className="flex items-center gap-2">
            <Bike size={16} className="text-primary" />
            {restaurant.hasFreeDelivery ? 'Entrega Grátis' : 'R$ 5,99'}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-primary font-bold">Min.</span>
            R$ {restaurant.minOrder},00
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                <h2 className="text-xl font-bold">Cardápio</h2>
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="flex gap-4 p-4 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:border-zinc-700 transition-colors">
                      <div className="w-24 h-24 bg-zinc-800 rounded-lg flex-shrink-0 overflow-hidden">
                        <img src={`https://source.unsplash.com/random/200x200?food&sig=${item}`} alt="Food" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-bold text-zinc-200">Prato Especial {item}</h3>
                          <p className="text-xs text-zinc-500 line-clamp-2 mt-1">Deliciosa combinação de sabores selecionados pelo chef com ingredientes frescos.</p>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="font-bold text-primary">{formatCurrency(45.90)}</span>
                          <button 
                            onClick={() => handleAddItem(item)}
                            className="p-2 bg-zinc-800 rounded-lg hover:bg-primary hover:text-white transition-colors flex items-center gap-2 text-xs font-bold"
                          >
                            <Plus size={14} /> Adicionar
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
            </div>

            {/* Sidebar com Mapa */}
            <div className="lg:col-span-1">
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 space-y-4">
                    <h3 className="font-bold text-zinc-200 flex items-center gap-2">
                        <MapPin size={18} className="text-primary" /> Localização
                    </h3>
                    {restaurant.coordinates && (
                        <MapComponent 
                            lat={restaurant.coordinates.lat} 
                            lng={restaurant.coordinates.lng} 
                            popupText={restaurant.name}
                            className="h-48 rounded-lg"
                        />
                    )}
                    <p className="text-sm text-zinc-400">
                        Endereço disponível após confirmação do pedido ou para retirada.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
