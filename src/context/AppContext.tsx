import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';
import { CURRENT_USER } from '../data/mock';

interface AppContextType {
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  theme: 'dark'; 
  currentUser: User;
  switchAccount: (user: User) => void;
  updateUserProfile: (data: Partial<User>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState<User>(CURRENT_USER);

  const switchAccount = (user: User) => {
    setIsLoading(true);
    // Simula um pequeno delay de troca
    setTimeout(() => {
        setCurrentUser(user);
        setIsLoading(false);
    }, 500);
  };

  const updateUserProfile = (data: Partial<User>) => {
    setCurrentUser(prev => ({ ...prev, ...data }));
  };

  return (
    <AppContext.Provider value={{ 
        isLoading, 
        setIsLoading, 
        theme: 'dark', 
        currentUser, 
        switchAccount,
        updateUserProfile
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
