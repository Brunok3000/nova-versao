import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RESTAURANTS } from '../../data/mock';
import { Search, Star, Clock, ChevronRight, ShoppingBag } from 'lucide-react';

export default function DeliveryHome() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
        navigate(`/search?q=${encodeURIComponent(query)}&type=delivery`);
    }
  };

  const categories = [
    { name: 'Lanches', img: 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png' },
    { name: 'Pizza', img: 'https://cdn-icons-png.flaticon.com/512/1404/1404945.png' },
    { name: 'Japonesa', img: 'https://cdn-icons-png.flaticon.com/512/2252/2252075.png' },
    { name: 'Brasileira', img: 'https://cdn-icons-png.flaticon.com/512/3480/3480823.png' },
    { name: 'Saudável', img: 'https://cdn-icons-png.flaticon.com/512/2913/2913465.png' },
    { name: 'Doces', img: 'https://cdn-icons-png.flaticon.com/512/3081/3081967.png' },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header Search */}
      <div className="bg-white px-4 py-4 sticky top-16 z-40 shadow-sm border-b border-gray-100">
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-2 text-sm mb-4 text-gray-500 cursor-pointer hover:text-primary transition-colors group">
                <span className="font-bold text-gray-900 group-hover:text-primary">R. Exemplo, 123</span>
                <ChevronRight size={16} />
            </div>
            <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-3 top-3.5 text-primary w-5 h-5" />
                <input 
                    type="text" 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar em todo o Rede Delivery" 
                    className="w-full bg-gray-100 py-3 pl-10 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
                />
            </form>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-6">
        {/* Categories */}
        <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
            {categories.map((cat, idx) => (
                <div key={idx} className="flex flex-col items-center min-w-[80px] cursor-pointer group">
                    <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-2 group-hover:shadow-md group-hover:-translate-y-1 transition-all border border-gray-100">
                        <img src={cat.img} className="w-12 h-12 object-contain" />
                    </div>
                    <span className="text-xs font-bold text-gray-600 group-hover:text-primary">{cat.name}</span>
                </div>
            ))}
        </div>

        {/* Banners */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="h-40 bg-gradient-to-r from-primary to-primary-light rounded-2xl flex items-center p-6 text-white cursor-pointer hover:shadow-lg transition-shadow relative overflow-hidden">
                <div className="absolute right-0 bottom-0 opacity-20 transform translate-x-4 translate-y-4">
                    <ShoppingBag size={100} />
                </div>
                <div className="relative z-10">
                    <h3 className="font-bold text-2xl mb-1">Entrega Grátis</h3>
                    <p className="text-sm opacity-90 font-medium">Nos melhores restaurantes selecionados</p>
                    <button className="mt-3 bg-white text-primary px-4 py-1.5 rounded-full text-xs font-bold">Ver lista</button>
                </div>
            </div>
            <div className="h-40 bg-gradient-to-r from-gray-900 to-gray-700 rounded-2xl flex items-center p-6 text-white cursor-pointer hover:shadow-lg transition-shadow relative overflow-hidden">
                 <div className="absolute right-0 bottom-0 opacity-20 transform translate-x-4 translate-y-4">
                    <Star size={100} />
                </div>
                <div className="relative z-10">
                    <h3 className="font-bold text-2xl mb-1">Clube Rede</h3>
                    <p className="text-sm opacity-90 font-medium">Descontos exclusivos para membros</p>
                    <button className="mt-3 bg-primary text-white px-4 py-1.5 rounded-full text-xs font-bold">Assinar agora</button>
                </div>
            </div>
        </div>

        {/* Restaurant List */}
        <h2 className="text-xl font-bold text-gray-900 mb-6">Lojas Recomendadas</h2>
        <div className="space-y-4">
            {RESTAURANTS.map(rest => (
                <div onClick={() => navigate(`/restaurant/${rest.id}`)} key={rest.id} className="flex gap-4 bg-white border border-gray-100 p-4 rounded-2xl hover:shadow-md transition-all cursor-pointer group">
                    <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100 relative">
                        <img src={rest.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="flex-grow flex flex-col justify-center">
                        <div className="flex justify-between items-start">
                            <h3 className="font-bold text-gray-900 text-lg group-hover:text-primary transition-colors">{rest.name}</h3>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-600 mb-2">
                            <Star size={14} className="text-yellow-400 fill-yellow-400" />
                            <span className="font-bold text-gray-900">{rest.rating}</span>
                            <span className="text-gray-300">•</span>
                            <span>{rest.category}</span>
                        </div>
                        <div className="flex items-center gap-4 text-xs font-medium text-gray-500">
                            <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-md">
                                <Clock size={12} />
                                {rest.deliveryTime}
                            </div>
                            <div className={rest.deliveryFee === 0 ? 'text-green-600 font-bold' : ''}>
                                {rest.deliveryFee === 0 ? 'Grátis' : `R$ ${rest.deliveryFee.toFixed(2)}`}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
