import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CartItem, User, MenuItem } from '../types';
import { CURRENT_USER } from '../data/mock';

interface AppContextType {
  user: User;
  cart: CartItem[];
  isPartnerMode: boolean;
  togglePartnerMode: () => void;
  addToCart: (item: MenuItem, restaurantId: string) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(CURRENT_USER);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isPartnerMode, setIsPartnerMode] = useState(false);

  const togglePartnerMode = () => {
    setIsPartnerMode(prev => !prev);
  };

  const addToCart = (item: MenuItem, restaurantId: string) => {
    setCart(prev => {
      // Check if adding from different restaurant
      if (prev.length > 0 && prev[0].restaurantId !== restaurantId) {
        if (!window.confirm('Você só pode pedir de um restaurante por vez. Deseja limpar o carrinho atual?')) {
          return prev;
        }
        return [{ ...item, restaurantId, quantity: 1 }];
      }

      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, restaurantId, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(i => i.id !== itemId));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <AppContext.Provider value={{
      user,
      cart,
      isPartnerMode,
      togglePartnerMode,
      addToCart,
      removeFromCart,
      clearCart,
      cartTotal,
      cartCount
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
