import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, BusinessInfo } from '@/types';
import {
  initDatabase,
  loadDatabase,
  saveUser as dbSaveUser,
  saveBusinessInfo as dbSaveBusinessInfo,
  getUser as dbGetUser,
  getUserByEmail as dbGetUserByEmail,
  getAllUsers as dbGetAllUsers,
  deleteUser as dbDeleteUser,
  exportDatabase as dbExportDatabase,
  clearDatabase as dbClearDatabase,
  verifyPassword as dbVerifyPassword,
} from '@/lib/database';

interface DatabaseContextType {
  isReady: boolean;
  saveUser: (user: User & { password?: string }) => Promise<void>;
  saveBusinessInfo: (userId: string, businessInfo: BusinessInfo) => void;
  getUser: (userId: string) => User | null;
  getUserByEmail: (email: string) => (User & { passwordHash: string }) | null;
  getAllUsers: () => User[];
  deleteUser: (userId: string) => void;
  exportData: () => any;
  clearAll: () => void;
  verifyPassword: (password: string, hash: string) => Promise<boolean>;
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

export const DatabaseProvider = ({ children }: { children: ReactNode }) => {
  const [isReady, setIsReady] = useState(false);

  // Inicializar banco de dados na primeira renderização
  useEffect(() => {
    const init = async () => {
      try {
        // Carregar banco do localStorage
        await loadDatabase();

        // Inicializar novo banco se não existir
        await initDatabase();

        console.log('✅ Banco de dados inicializado e pronto');

        setIsReady(true);
      } catch (error) {
        console.error('❌ Erro ao inicializar banco:', error);
        setIsReady(true); // Mesmo com erro, continua
      }
    };

    init();
  }, []);

  const saveUser = async (user: User & { password?: string }) => {
    await dbSaveUser(user);
    console.log(`✅ Usuário ${user.id} salvo no banco`);
  };

  const saveBusinessInfo = (userId: string, businessInfo: BusinessInfo) => {
    dbSaveBusinessInfo(userId, businessInfo);
    console.log(`✅ Business info de ${userId} salvo no banco`);
  };

  const getUser = (userId: string): User | null => {
    return dbGetUser(userId);
  };

  const getUserByEmail = (email: string): (User & { passwordHash: string }) | null => {
    return dbGetUserByEmail(email);
  };

  const getAllUsers = (): User[] => {
    return dbGetAllUsers();
  };

  const deleteUser = (userId: string) => {
    dbDeleteUser(userId);
    console.log(`✅ Usuário ${userId} deletado do banco`);
  };

  const exportData = () => {
    return dbExportDatabase();
  };

  const clearAll = () => {
    dbClearDatabase();
  };

  const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
    return await dbVerifyPassword(password, hash);
  };

  return (
    <DatabaseContext.Provider
      value={{
        isReady,
        saveUser,
        saveBusinessInfo,
        getUser,
        getUserByEmail,
        getAllUsers,
        deleteUser,
        exportData,
        clearAll,
        verifyPassword,
      }}
    >
      {children}
    </DatabaseContext.Provider>
  );
};

export const useDatabase = () => {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase deve ser usado dentro de DatabaseProvider');
  }
  return context;
};
