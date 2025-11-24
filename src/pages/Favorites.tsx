import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight, Trash2 } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Favorites() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <div className="p-6 max-w-4xl mx-auto min-h-screen pb-24">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Heart className="text-red-500 fill-red-500" /> Meus Favoritos
        </h1>
        <p className="text-zinc-400 mt-1">
          {favorites.length} {favorites.length === 1 ? 'item salvo' : 'itens salvos'}
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center glass rounded-2xl border border-zinc-800">
          <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mb-4">
            <Heart size={32} className="text-zinc-600" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Sua lista está vazia</h2>
          <p className="text-zinc-500 max-w-xs mb-6">
            Salve restaurantes, eventos e produtos que você ama para encontrar facilmente depois.
          </p>
          <Link 
            to="/" 
            className="bg-zinc-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-zinc-700 transition-colors"
          >
            Explorar o App
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {favorites.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass p-4 rounded-xl flex gap-4 items-center border border-zinc-800 group hover:border-primary/30 transition-all"
              >
                <div className="w-20 h-20 bg-zinc-800 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-primary bg-primary/10 px-2 py-0.5 rounded mb-1 inline-block">
                        {item.type}
                      </span>
                      <h3 className="font-bold text-zinc-100 truncate">{item.name}</h3>
                    </div>
                    <button 
                      onClick={() => toggleFavorite(item)}
                      className="text-zinc-600 hover:text-red-500 transition-colors p-1"
                      title="Remover dos favoritos"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  
                  <div className="mt-3 flex justify-end">
                    <Link 
                      to={`/${item.type === 'restaurant' ? 'delivery' : item.type === 'place' ? 'travel' : item.type === 'product' ? 'shop' : item.type + 's'}/${item.id}`}
                      className="text-xs font-bold flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
                    >
                      Ver Detalhes <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
