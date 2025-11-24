import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from '../types';
import { products as initialProducts } from '../data/menu';

interface MenuContextType {
  products: Product[];
  addProduct: (product: Product) => void;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export function MenuProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
  };

  return (
    <MenuContext.Provider value={{ products, addProduct }}>
      {children}
    </MenuContext.Provider>
  );
}

export function useMenu() {
  const context = useContext(MenuContext);
  if (context === undefined) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
}
