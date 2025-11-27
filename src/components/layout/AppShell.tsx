

import { Link, useLocation, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, User, ShoppingBag, Settings, ShoppingCart, Heart, Bell } from 'lucide-react';
import { cn } from '@lib/utils';
import { useCart } from '@contexts/CartContext';
import { useApp } from '@contexts/AppContext';
import { useNotifications } from '@contexts/NotificationContext';
import { useIsMobile } from '@/hooks/useIsMobile'; // Import useIsMobile
import ClientMobileHeader from './ClientMobileHeader'; // Import ClientMobileHeader
import ClientBottomNavigationBar from './ClientBottomNavigationBar'; // Import ClientBottomNavigationBar

// Links para Usuário Comum (Cliente)
const CLIENT_NAV_ITEMS = [
  { path: '/social', icon: User, label: 'Social' },
  { path: '/favorites', icon: Heart, label: 'Favoritos' },
  { path: '/portal', icon: Star, label: 'Destaques', isMain: true },
  { path: '/activity', icon: ShoppingBag, label: 'Atividades' },
  { path: '/settings', icon: Settings, label: 'Configurações' },
];

export default function AppShell() {
  const location = useLocation();
  const { cartCount } = useCart();
  const { currentUser } = useApp();
  const { notifications } = useNotifications();
  const isMobile = useIsMobile(); // Use the hook

  const NAV_ITEMS = CLIENT_NAV_ITEMS;
  const notificationCount = notifications.length;

  return (
    <div className="min-h-screen bg-background text-zinc-100">
      {isMobile ? (
        <>
          <ClientMobileHeader />
          <main className="pt-16 px-4 pb-24"> {/* Adjust padding for mobile header and bottom nav */}
            <Outlet />
          </main>
          <ClientBottomNavigationBar />
        </>
      ) : (
        <div className="md:pl-20 lg:pl-64"> {/* Adjust padding for desktop sidebar */}
          {/* Desktop Sidebar */}
          <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-20 lg:w-64 border-r border-border bg-background/95 backdrop-blur z-50">
            <div className="p-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                <img src="/assets/logo.png" alt="MEU AGITO" className="w-full h-full object-cover" />
              </div>
              <span className="font-bold text-xl hidden lg:block tracking-tight bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                MEU AGITO
              </span>
            </div>

            <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto custom-scrollbar">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group",
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
                    )}
                  >
                    <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} className={cn(item.isMain && "text-accent")} />
                    <span className={cn("hidden lg:block font-medium", isActive && "font-semibold")}>
                      {item.label}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="active-pill"
                        className="ml-auto w-1.5 h-1.5 rounded-full bg-primary hidden lg:block"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="px-4 mb-4 space-y-2">
              {/* Notifications Link */}
              <Link
                to="/notifications"
                className={cn(
                  "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group border border-transparent",
                  location.pathname === '/notifications'
                    ? "bg-primary/10 text-primary"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                )}
              >
                <div className="relative">
                  <Bell size={22} />
                  {notificationCount > 0 && (
                    <span className="absolute top-0 right-0.5 w-2 h-2 bg-red-500 rounded-full border-2 border-background"></span>
                  )}
                </div>
                <span className="hidden lg:block font-medium">Notificações</span>
              </Link>

              {/* Cart Link */}
              <Link
                to="/cart"
                className={cn(
                  "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group border border-zinc-800 hover:border-primary/50",
                  location.pathname === '/cart' ? "bg-primary/10 text-primary" : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                )}
              >
                <div className="relative">
                  <ShoppingCart size={22} />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 w-4 h-4 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full border border-background">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className="hidden lg:block font-medium">Carrinho</span>
              </Link>
            </div>

            <Link to="/profile" className="p-4 border-t border-border block hover:bg-zinc-900/50 transition-colors">
              <div className="flex items-center gap-3 p-2 rounded-xl">
                <img src={currentUser.avatar} alt="User" className="w-8 h-8 rounded-full object-cover" />
                <div className="hidden lg:block overflow-hidden">
                  <p className="text-sm font-medium truncate">{currentUser.name}</p>
                  <p className="text-xs text-zinc-500 truncate">
                    {currentUser.handle}
                  </p>
                </div>
              </div>
            </Link>
          </aside>

          <main className="pt-0 min-h-screen"> {/* No top padding needed here, sidebar is fixed */}
            <Outlet />
          </main>
        </div>
      )}
    </div>
  );
}