import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Star, User, ShoppingBag, Settings, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const CLIENT_NAV_ITEMS = [
  { path: '/social', icon: User, label: 'Social' },
  { path: '/favorites', icon: Heart, label: 'Favoritos' },
  { path: '/portal', icon: Star, label: 'Destaques', isMain: true },
  { path: '/activity', icon: ShoppingBag, label: 'Atividades' },
  { path: '/settings', icon: Settings, label: 'Config' },
];

export default function ClientBottomNavigationBar() {
  const location = useLocation();

  return (
    <nav className="md:hidden fixed bottom-4 left-4 right-4 h-16 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-2xl z-50 flex justify-between items-center px-2 shadow-2xl">
      {CLIENT_NAV_ITEMS.map((item) => {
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
              <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} fill={isActive && (item.label === 'Favoritos' || item.label === 'Social') ? "currentColor" : "none"} />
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
  );
}