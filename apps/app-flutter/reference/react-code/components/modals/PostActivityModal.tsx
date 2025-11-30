import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Share2, CheckCircle, ArrowRight } from 'lucide-react';
import { useFavorites } from '@contexts/FavoritesContext';
import { useSocial } from '@contexts/SocialContext';

interface PostActivityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void; // Navegar para atividades
  items: { id: string; name: string; image: string; storeName: string }[]; // Itens comprados
}

export default function PostActivityModal({ isOpen, onComplete, items }: PostActivityModalProps) {
  const { toggleFavorite } = useFavorites();
  const { addPost } = useSocial();

  if (!isOpen) return null;

  // Pegar o primeiro item principal para usar de exemplo na sugestão
  const mainItem = items[0];

  const handleShare = () => {
    const text = `Acabei de garantir: ${mainItem.name}! 🚀 Mal posso esperar. #RedeApp`;
    addPost(text, mainItem.image);
    onComplete();
  };

  const handleFavorite = () => {
    toggleFavorite({
      id: mainItem.id.split('-')[1] || mainItem.id, // Tentar extrair ID original se for composto
      name: mainItem.name,
      image: mainItem.image,
      type: 'product' // Simplificação, idealmente viria do item
    });
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[100]" onClick={onComplete} />
      <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-full max-w-sm bg-[#18181b] border border-zinc-700 rounded-3xl p-6 text-center pointer-events-auto relative overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-emerald-500/20 rounded-full blur-[50px]" />

          <div className="relative z-10">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-500 border border-emerald-500/20">
              <CheckCircle size={32} />
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">Tudo Certo!</h2>
            <p className="text-zinc-400 text-sm mb-6">
              Seu pedido foi confirmado. Que tal compartilhar essa novidade com seus amigos ou salvar para depois?
            </p>

            {mainItem && (
              <div className="bg-zinc-900/50 rounded-xl p-3 flex items-center gap-3 mb-6 text-left border border-zinc-800">
                <img src={mainItem.image} className="w-12 h-12 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm truncate">{mainItem.name}</p>
                  <p className="text-xs text-zinc-500">{mainItem.storeName}</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 mb-4">
              <button
                onClick={handleFavorite}
                className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-zinc-800 hover:bg-zinc-700 transition-colors border border-zinc-700"
              >
                <Heart className="text-red-500" />
                <span className="text-xs font-bold">Favoritar</span>
              </button>
              <button
                onClick={handleShare}
                className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-zinc-800 hover:bg-zinc-700 transition-colors border border-zinc-700"
              >
                <Share2 className="text-blue-500" />
                <span className="text-xs font-bold">Compartilhar</span>
              </button>
            </div>

            <button
              onClick={onComplete}
              className="w-full py-3 rounded-xl bg-white text-black font-bold hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
            >
              Continuar <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </>
  );
}
