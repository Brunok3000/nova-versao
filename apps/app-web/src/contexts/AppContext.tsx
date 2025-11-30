import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { useDatabase } from './DatabaseContext';
import { DEFAULT_USER } from '../data/defaultUser';
import { useToast } from './ToastContext'; // NOVO: Importar useToast

interface AppContextType {
    currentUser: User;
    isLoading: boolean;
    switchAccount: (user: User) => void;
    updateUserProfile: (updates: Partial<User>) => void;
    logout: () => void;
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [loggedInUserId, setLoggedInUserId] = useState<string | null>(null);
    const [currentUser, setCurrentUser] = useState<User>(DEFAULT_USER);
    const [isLoading, setIsLoading] = useState(true);
    const [theme, setTheme] = useState<'light' | 'dark'>('dark');
    const { isReady, getUser, saveUser } = useDatabase();
    const { addToast } = useToast(); // NOVO: Obter addToast do ToastContext

    // Efeito para carregar o usuário logado do localStorage ao iniciar
    useEffect(() => {
        if (!isReady) return;

        const storedUserId = localStorage.getItem('lastLoggedInUserId');
        if (storedUserId) {
            const userFromDb = getUser(storedUserId);
            if (userFromDb) {
                setCurrentUser(userFromDb);
                setLoggedInUserId(storedUserId);
                console.log(`✅ Usuário ${userFromDb.name} carregado do localStorage.`);
            } else {
                // Se o usuário não for encontrado no DB (ex: DB limpo), remove do localStorage
                localStorage.removeItem('lastLoggedInUserId');
                setCurrentUser(DEFAULT_USER);
                setLoggedInUserId(null);
                console.log('⚠️ Usuário do localStorage não encontrado no DB. Resetando para convidado.');
            }
        } else {
            setCurrentUser(DEFAULT_USER);
            setLoggedInUserId(null);
            console.log('ℹ️ Nenhum usuário logado no localStorage. Definindo como convidado.');
        }

        setIsLoading(false);
    }, [isReady, getUser]);

    const switchAccount = (user: User) => {
        setIsLoading(true);
        setTimeout(() => {
            // Salva o usuário no DB (garante que está lá)
            saveUser(user);
            // Define o usuário atual
            setCurrentUser(user);
            setLoggedInUserId(user.id);
            // Salva o ID no localStorage para persistência
            localStorage.setItem('lastLoggedInUserId', user.id);
            addToast(`Bem-vindo(a) de volta, ${user.name}!`, 'success');
            setIsLoading(false);
        }, 500);
    };

    const updateUserProfile = (updates: Partial<User>) => {
        setCurrentUser(prev => {
            const updated = { ...prev, ...updates };
            saveUser(updated); // Salva no banco de dados
            return updated;
        });
    };

    const logout = () => {
        setIsLoading(true);
        setTimeout(() => {
            localStorage.removeItem('lastLoggedInUserId');
            setCurrentUser(DEFAULT_USER);
            setLoggedInUserId(null);
            addToast('Você foi desconectado(a).', 'info');
            setIsLoading(false);
        }, 500);
    };

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
        document.documentElement.classList.toggle('dark');
    };

    return (
        <AppContext.Provider value={{ currentUser, isLoading, switchAccount, updateUserProfile, logout, theme, toggleTheme }}>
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