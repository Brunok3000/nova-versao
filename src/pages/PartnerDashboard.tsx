import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import Header from '../components/Header'; // Usando o Header do portal do usuário
import PortalCategories from '../components/PortalCategories'; // Usando as categorias do portal do usuário
import Feed from '../components/components/Feed'; // Usando o Feed do portal do usuário
import SearchBar from '../components/SearchBar';
import { Search } from 'lucide-react';

export default function PartnerDashboard() {
  const { currentUser } = useApp();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-white flex flex-col">
      <Header /> {/* Header com busca, notificações e perfil */}

      <main className="flex-1 flex flex-col items-center px-4 pt-4 pb-20 max-w-md mx-auto w-full">
        {/* Botão da Barra de Busca */}
        <div className="w-full mb-6 relative">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="w-full flex items-center justify-between p-3 bg-zinc-900 rounded-xl border border-zinc-700 text-zinc-400 hover:border-primary transition-colors"
          >
            <span className="flex items-center gap-2">
              <Search size={18} />
              Buscar no Rede Pro...
            </span>
            <span className="text-xs bg-zinc-800 px-2 py-1 rounded-md border border-zinc-700">/</span>
          </button>
        </div>

        {/* Categorias do Portal */}
        <PortalCategories />

        {/* Feed de Posts */}
        <Feed />
      </main>

      {/* Modal de Busca (copiado do Portal) */}
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex flex-col p-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <SearchBar onSearch={() => setIsSearchOpen(false)} />
            <button onClick={() => setIsSearchOpen(false)} className="text-zinc-400 hover:text-white">
              Cancelar
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center text-zinc-500">
            Comece a digitar para buscar...
          </div>
        </motion.div>
      )}
    </div>
  );
}