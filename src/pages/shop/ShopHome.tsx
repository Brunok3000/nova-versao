import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Tag, Truck, Search } from 'lucide-react';
import { PRODUCTS } from '../../data/mock';

export default function ShopHome() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      
      {/* Vertical Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
        <input 
          type="text" 
          placeholder="Buscar produtos, lojas ou ofertas..." 
          className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl py-4 pl-12 pr-4 text-base focus:border-primary outline-none shadow-sm"
        />
      </div>

      <div className="h-48 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-600 p-8 flex flex-col justify-center relative overflow-hidden">
        <div className="relative z-10 max-w-lg">
          <h1 className="text-3xl font-bold text-white mb-2">Shopping Rede</h1>
          <p className="text-white/90 mb-6">Produtos exclusivos dos nossos parceiros com entrega expressa.</p>
          <button className="bg-white text-pink-600 px-6 py-2 rounded-full font-bold shadow-lg hover:bg-zinc-100 transition-colors">
            Ver Ofertas do Dia
          </button>
        </div>
        <ShoppingBag className="absolute right-10 bottom-[-20px] text-white/20 w-48 h-48 rotate-12" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {PRODUCTS.map((product) => (
          <Link to={`/shop/${product.id}`} key={product.id} className="bg-surface border border-border rounded-xl overflow-hidden group hover:border-zinc-600 transition-all block">
            <div className="aspect-square overflow-hidden relative bg-zinc-800">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-4">
              <p className="text-xs text-zinc-500 mb-1">{product.store}</p>
              <h3 className="font-medium text-zinc-100 mb-2 line-clamp-2 group-hover:text-primary transition-colors">{product.name}</h3>
              <div className="flex items-center justify-between">
                <span className="font-bold text-lg">R$ {product.price.toFixed(2)}</span>
                <button className="p-2 rounded-lg bg-zinc-800 hover:bg-primary hover:text-white transition-colors">
                  <ShoppingBag size={18} />
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
