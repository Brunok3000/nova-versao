import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell, ShoppingCart, Menu, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PARTNER_USER } from '@/data/mock';
import { useNotifications } from '@/context/NotificationContext';

export default function PartnerMobileHeader() {
  const location = useLocation();
  const { notifications } = useNotifications();
  const notificationCount = notifications.length;

  // Determine title based on current path
  const getTitle = () => {
    if (location.pathname.startsWith('/partner/orders')) return 'Pedidos';
    if (location.pathname.startsWith('/partner/menu')) return 'Catálogo';
    if (location.pathname.startsWith('/partner/finance')) return 'Financeiro';
    if (location.pathname.startsWith('/partner/marketing')) return 'Marketing';
    if (location.pathname.startsWith('/partner/schedule')) return 'Agenda';
    if (location.pathname.startsWith('/partner/reports')) return 'Relatórios';
    if (location.pathname.startsWith('/partner/reviews')) return 'Avaliações';
    if (location.pathname.startsWith('/partner/pricing')) return 'Precificação IA';
    if (location.pathname.startsWith('/partner/profile')) return 'Perfil da Loja';
    if (location.pathname.startsWith('/partner/chat')) return 'Mensagens';
    if (location.pathname.startsWith('/partner/social-feed')) return 'Feed Social';
    if (location.pathname.startsWith('/settings')) return 'Configurações';
    return 'Portal Parceiro';
  };

  const showBackButton = location.pathname !== '/partner/portal';

  return (
    <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-md border-b border-border z-40 flex items-center justify-between px-4">
      {showBackButton ? (
        <button onClick={() => window.history.back()} className="p-2 text-zinc-400 hover:text-white">
          <ArrowLeft size={20} />
        </button>
      ) : (
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20" />
      )}
      
      <h1 className="text-lg font-bold text-white truncate flex-1 text-center px-2">
        {getTitle()}
      </h1>
      
      <div className="flex items-center gap-1">
        {/* Notifications */}
        <Link to="/notifications" className="p-2 text-zinc-400 hover:text-white relative">
          <Bell size={20} />
          {notificationCount > 0 && (
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background"></span>
          )}
        </Link>
        {/* Orders (simplified for mobile header) */}
        <Link to="/partner/orders" className="p-2 text-zinc-400 hover:text-white relative">
          <ShoppingCart size={20} />
          {/* You might want to show a badge for new orders here */}
        </Link>
      </div>
    </header>
  );
}