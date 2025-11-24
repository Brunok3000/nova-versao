import React from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, User, ShoppingBag, Settings, ShoppingCart, Heart, Bell, LayoutDashboard, ClipboardList, UtensilsCrossed, DollarSign, MessageSquare, Megaphone, Calendar, MessagesSquare, BarChart, BrainCircuit } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useCart } from '../../context/CartContext';
import { useApp } from '../../context/AppContext';
import { useNotifications } from '../../context/NotificationContext';

// Links para Usuário Comum (Cliente)
const CLIENT_NAV_ITEMS = [
  { path: '/social', icon: User, label: 'Social' },
  { path: '/favorites', icon: Heart, label: 'Favoritos' },
  { path: '/portal', icon: Star, label: 'Destaques', isMain: true }, // Alterado de '/' para '/portal'
  { path: '/activity', icon: ShoppingBag, label: 'Atividades' },
  { path: '/settings', icon: Settings, label: 'Config' },
];

// Links para Parceiro (Empresa) - ATUALIZADO COM PRECIFICAÇÃO E SOCIAL FEED
const PARTNER_NAV_ITEMS = [
  { path: '/partner/dashboard', icon: LayoutDashboard, label: 'Painel' },
  { path: '/partner/orders', icon: ClipboardList, label: 'Pedidos' },
  { path: '/partner/chat', icon: MessagesSquare, label: 'Chat' },
  { path: '/partner/menu', icon: UtensilsCrossed, label: 'Catálogo', isMain: true },
  { path: '/partner/schedule', icon: Calendar, label: 'Agenda' },
  { path: '/partner/marketing', icon: Megaphone, label: 'Marketing' },
  { path: '/partner/finance', icon: DollarSign, label: 'Financeiro' },
  { path: '/partner/reports', icon: BarChart, label: 'Relatórios' }, 
  { path: '/partner/pricing', icon: BrainCircuit, label: 'Precificação IA' },
  { path: '/partner/reviews', icon: MessageSquare, label: 'Avaliações' },
  { path: '/partner/social-feed', icon: User, label: 'Feed Social' }, // NOVO ITEM
  { path: '/settings', icon: Settings, label: 'Config' },
];

export default function AppShell() {
  const location = useLocation();
  const { cartCount } = useCart();
  const { currentUser } = useApp();
  const { notifications } = useNotifications();

  const isPartner = currentUser.accountType === 'partner';
  const NAV_ITEMS = isPartner ? PARTNER_NAV_ITEMS : CLIENT_NAV_ITEMS;
  const notificationCount = notifications.length;

  return (
    <div className="min-h-screen bg-background text-zinc-100 pb-24 md:pb-0 md:pl-20 lg:pl-64">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-20 lg:w-64 border-r border-border bg-background/95 backdrop-blur z-50">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex-shrink-0 shadow-lg shadow-primary/20" />
          <span className="font-bold text-xl hidden lg:block tracking-tight">
            Rede<span className="text-primary">.</span>
            {isPartner && <span className="text-xs text-zinc-500 ml-1 font-normal">Pro</span>}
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

           {/* Cart Link (Apenas para Clientes) */}
           {!isPartner && (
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
           )}
        </div>

        <Link to="/profile" className="p-4 border-t border-border block hover:bg-zinc-900/50 transition-colors">
          <div className="flex items-center gap-3 p-2 rounded-xl">
             <img src={currentUser.avatar} alt="User" className="w-8 h-8 rounded-full object-cover" />
             <div className="hidden lg:block overflow-hidden">
               <p className="text-sm font-medium truncate">{currentUser.name}</p>
               <p className="text-xs text-zinc-500 truncate">
                 {isPartner ? 'Conta Parceiro' : currentUser.handle}
               </p>
             </div>
          </div>
        </Link>
      </aside>

      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-md border-b border-border z-40 flex items-center justify-between px-4">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20" />
        
        <div className="flex items-center gap-1">
          {/* Mobile Cart (Apenas Clientes) */}
          {!isPartner && (
            <Link to="/cart" className="p-2 text-zinc-400 hover:text-white relative">
              <ShoppingCart size={20} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                    className="absolute top-1 right-1 w-4 h-4 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full border border-background"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          )}

          {/* Mobile Notification Bell */}
          <Link to="/notifications" className="p-2 text-zinc-400 hover:text-white relative">
            <Bell size={20} />
            {notificationCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background"></span>
            )}
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16 md:pt-0 min-h-screen">
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-4 left-4 right-4 h-16 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-2xl z-50 flex justify-between items-center px-2 shadow-2xl">
        {NAV_ITEMS.map((item) => { // Limit to 5 items on mobile
          const isActive = location.pathname === item.path;
          
          if (item.isMain) {
            return (
              <Link 
                key={item.path} 
                to={item.path}
                className="relative -top-6"
              >
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className={cn(
                    "w-14 h-14 rounded-full flex items-center justify-center shadow-lg border-4 border-background transition-all",
                    isActive 
                      ? "bg-gradient-to-br from-primary to-secondary text-white shadow-primary/30" 
                      : "bg-gradient-to-br from-secondary to-primary text-white/90 shadow-md opacity-90"
                  )}
                >
                  <item.icon size={24} fill={isActive ? "currentColor" : "none"} />
                </motion.div>
              </Link>
            );
          }

          return (
            <Link 
              key={item.path} 
              to={item.path}
              className="relative p-3 flex flex-col items-center justify-center flex-1"
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                className={cn(
                  "transition-colors duration-200",
                  isActive ? "text-primary" : "text-zinc-500"
                )}
              >
                <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} fill={isActive && (item.label === 'Favoritos' || item.label === 'Social' || item.label === 'Feed Social') ? "currentColor" : "none"} />
              </motion.div>
              {isActive && (
                <motion.div 
                  layoutId="mobile-active"
                  className="absolute bottom-1 w-1 h-1 rounded-full bg-primary"
                />
              )}
            </Link>
          );
        })}
      </nav>

    </div>
  );
}