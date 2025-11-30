import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useToast } from './ToastContext';

export interface FavoriteItem {
  id: string;
  name: string;
  image: string;
  type: 'restaurant' | 'event' | 'place' | 'service' | 'product';
  subtext?: string;
}

interface FavoritesContextType {
  favorites: FavoriteItem[];
  toggleFavorite: (item: FavoriteItem) => void;
  isFavorite: (id: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const { addToast } = useToast();

  const isFavorite = (id: string) => favorites.some(fav => fav.id === id);

  const toggleFavorite = (item: FavoriteItem) => {
    if (isFavorite(item.id)) {
      setFavorites(prev => prev.filter(fav => fav.id !== item.id));
      addToast('Removido dos favoritos', 'info');
    } else {
      setFavorites(prev => [...prev, item]);
      addToast('Salvo nos favoritos!', 'success');
    }
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
