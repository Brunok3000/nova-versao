import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, BusinessInfo } from '@/types';
import {
  initDatabase,
  loadDatabase,
  saveUser as dbSaveUser,
  saveBusinessInfo as dbSaveBusinessInfo,
  getUser as dbGetUser,
  getAllUsers as dbGetAllUsers,
  deleteUser as dbDeleteUser,
  exportDatabase as dbExportDatabase,
  clearDatabase as dbClearDatabase,
} from '@/lib/database';

interface DatabaseContextType {
  isReady: boolean;
  saveUser: (user: User) => void;
  saveBusinessInfo: (userId: string, businessInfo: BusinessInfo) => void;
  getUser: (userId: string) => User | null;
  getAllUsers: () => User[];
  deleteUser: (userId: string) => void;
  exportData: () => any;
  clearAll: () => void;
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

  const saveUser = (user: User) => {
    dbSaveUser(user);
    console.log(`✅ Usuário ${user.id} salvo no banco`);
  };

  const saveBusinessInfo = (userId: string, businessInfo: BusinessInfo) => {
    dbSaveBusinessInfo(userId, businessInfo);
    console.log(`✅ Business info de ${userId} salvo no banco`);
  };

  const getUser = (userId: string): User | null => {
    return dbGetUser(userId);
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

  return (
    <DatabaseContext.Provider
      value={{
        isReady,
        saveUser,
        saveBusinessInfo,
        getUser,
        getAllUsers,
        deleteUser,
        exportData,
        clearAll,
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
