import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { AppProvider } from './context/AppContext.tsx';
import { ToastProvider } from './context/ToastContext.tsx';
import { CartProvider } from './context/CartContext.tsx';
import { FavoritesProvider } from './context/FavoritesContext.tsx';
import { SocialProvider } from './context/SocialContext.tsx';
import { PartnerProvider } from './context/PartnerContext.tsx';
import { NotificationProvider } from './context/NotificationContext.tsx'; // Importar NotificationProvider

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProvider>
      <ToastProvider>
        <NotificationProvider> {/* Adicionando NotificationProvider aqui */}
          <PartnerProvider>
            <SocialProvider>
              <FavoritesProvider>
                <CartProvider>
                  <App />
                </CartProvider>
              </FavoritesProvider>
            </SocialProvider>
          </PartnerProvider>
        </NotificationProvider>
      </ToastProvider>
    </AppProvider>
  </StrictMode>,
);