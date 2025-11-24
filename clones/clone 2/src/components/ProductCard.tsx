import React from 'react';
import { Plus, Clock, Flame, Leaf, AlertCircle, Layers } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency } from '../lib/utils';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  const isCombo = product.category === 'combos';

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full relative">
      
      {/* Badges Flutuantes */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
        {isCombo && (
           <span className="bg-orange-600 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm flex items-center gap-1">
            <Layers className="w-3 h-3" /> Combo
          </span>
        )}
        {product.isPopular && (
          <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-md shadow-sm">
            Destaque
          </span>
        )}
        {product.isVegan && (
          <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm flex items-center gap-1">
            <Leaf className="w-3 h-3" /> Vegano
          </span>
        )}
      </div>

      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex-grow">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-bold text-lg text-gray-900 leading-tight">{product.name}</h3>
          </div>
          
          {/* Tags de Informação */}
          <div className="flex flex-wrap gap-2 mb-3">
            {product.prepTime && (
              <div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">
                <Clock className="w-3 h-3" /> {product.prepTime} min
              </div>
            )}
            {product.isSpicy && (
              <div className="flex items-center gap-1 text-xs text-red-600 bg-red-50 px-2 py-1 rounded-full">
                <Flame className="w-3 h-3" /> Picante
              </div>
            )}
            {product.calories && (
              <div className="text-xs text-gray-400 flex items-center px-1">
                {product.calories} kcal
              </div>
            )}
          </div>

          <p className="text-gray-500 text-sm line-clamp-2 mb-4">{product.description}</p>

          {/* Lista de Itens do Combo */}
          {isCombo && product.comboItems && product.comboItems.length > 0 && (
            <div className="mb-4 bg-orange-50 p-3 rounded-lg border border-orange-100">
              <p className="text-xs font-bold text-orange-800 mb-1 uppercase tracking-wide">O pacote inclui:</p>
              <ul className="space-y-1">
                {product.comboItems.map((item, idx) => (
                  <li key={idx} className="text-xs text-gray-700 flex items-center gap-1.5">
                    <div className="w-1 h-1 bg-orange-400 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
          <span className="font-bold text-lg text-gray-900">
            {formatCurrency(product.price)}
          </span>
          <button
            onClick={() => onAdd(product)}
            className="bg-gray-900 hover:bg-orange-500 text-white p-2.5 rounded-xl transition-colors duration-300 flex items-center gap-2 shadow-sm active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">Adicionar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
