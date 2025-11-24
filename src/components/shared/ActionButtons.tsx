import React, { useState } from 'react';
import { Heart, Share2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFavorites, FavoriteItem } from '../../context/FavoritesContext';
import { useSocial } from '../../context/SocialContext';
import { cn } from '../../lib/utils';

interface ActionButtonsProps {
  item: FavoriteItem;
  variant?: 'glass' | 'solid' | 'minimal';
  className?: string;
}

export default function ActionButtons({ item, variant = 'glass', className }: ActionButtonsProps) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const { addPost } = useSocial();
  const [showShareInput, setShowShareInput] = useState(false);
  const [shareText, setShareText] = useState(`Recomendo muito: ${item.name}! Confira no Rede.`);

  const isFav = isFavorite(item.id);

  const handleShare = () => {
    addPost(shareText, item.image);
    setShowShareInput(false);
  };

  const buttonClass = cn(
    "p-2 rounded-full transition-all duration-300 flex items-center justify-center",
    variant === 'glass' && "bg-black/30 backdrop-blur text-white hover:bg-black/50",
    variant === 'solid' && "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white",
    variant === 'minimal' && "bg-transparent text-zinc-400 hover:text-primary hover:bg-primary/10"
  );

  return (
    <div className={cn("flex items-center gap-2 relative", className)}>
      {/* Favorite Button */}
      <motion.button
        whileTap={{ scale: 0.8 }}
        onClick={() => toggleFavorite(item)}
        className={cn(buttonClass, isFav && "text-red-500 hover:text-red-600 bg-red-500/10")}
      >
        <Heart size={20} fill={isFav ? "currentColor" : "none"} />
      </motion.button>

      {/* Share Button */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowShareInput(!showShareInput)}
        className={cn(buttonClass, showShareInput && "text-primary bg-primary/20")}
      >
        <Share2 size={20} />
      </motion.button>

      {/* Mini Share Modal (Popover) */}
      <AnimatePresence>
        {showShareInput && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setShowShareInput(false)} />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute top-full right-0 mt-2 w-64 bg-[#18181b] border border-zinc-700 rounded-xl p-3 shadow-2xl z-50"
            >
              <p className="text-xs font-bold text-zinc-400 mb-2">Compartilhar no Feed</p>
              <textarea
                value={shareText}
                onChange={(e) => setShareText(e.target.value)}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-xs text-white mb-2 focus:border-primary outline-none resize-none h-16"
              />
              <button
                onClick={handleShare}
                className="w-full bg-primary text-white text-xs font-bold py-2 rounded-lg flex items-center justify-center gap-1 hover:bg-primary/90"
              >
                <Share2 size={12} /> Publicar
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
