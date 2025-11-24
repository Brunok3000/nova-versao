import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Briefcase, Settings, ShoppingCart, List, DollarSign, MessageSquare } from 'lucide-react'; // Importando os ícones necessários
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// Itens de navegação para a barra inferior do parceiro, com foco nas ferramentas essenciais
const PARTNER_MOBILE_NAV_ITEMS = [
  { to: '/partner/orders', label: 'Pedidos', icon: ShoppingCart },
  { to: '/partner/menu', label: 'Catálogo', icon: List },
  { to: '/partner/portal', label: 'Portal', icon: Home, isMain: true }, // Botão principal
  { to: '/partner/finance', label: 'Finanças', icon: DollarSign },
  { to: '/partner/chat', label: 'Chat', icon: MessageSquare },
];

export default function PartnerBottomNavigationBar() {
  const location = useLocation();

  return (
    <nav className="lg:hidden fixed bottom-4 left-4 right-4 h-16 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-2xl z-50 flex justify-around items-center px-2 shadow-2xl">
      {PARTNER_MOBILE_NAV_ITEMS.map((item) => {
        const isActive = location.pathname.startsWith(item.to);
        
        if (item.isMain) {
          return (
            <Link 
              key={item.to} 
              to={item.to}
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
            key={item.to} 
            to={item.to}
            className="relative p-3 flex flex-col items-center justify-center flex-1"
          >
            <motion.div
              whileTap={{ scale: 0.9 }}
              className={cn(
                "transition-colors duration-200",
                isActive ? "text-primary" : "text-zinc-500"
              )}
            >
              <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} fill={isActive ? "currentColor" : "none"} />
            </motion.div>
            {isActive && (
              <motion.div 
                layoutId="partner-mobile-active"
                className="absolute bottom-1 w-1 h-1 rounded-full bg-primary"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}