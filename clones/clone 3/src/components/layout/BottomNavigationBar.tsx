import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Users, Utensils, Calendar, User } from 'lucide-react';
import { cn } from '../../lib/utils';

export function BottomNavigationBar() {
  const location = useLocation();
  const path = location.pathname;

  // Itens de navegação focados no SUPER APP
  const navItems = [
    { path: '/', icon: Home, label: 'Início' },
    { path: '/social', icon: Users, label: 'Social' },
    { path: '/delivery', icon: Utensils, label: 'Delivery', highlight: true }, // Destaque central
    { path: '/events', icon: Calendar, label: 'Eventos' },
    { path: '/profile', icon: User, label: 'Perfil' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const isActive = path === item.path || (item.path !== '/' && path.startsWith(item.path));
          
          return (
            <Link 
              key={item.path} 
              to={item.path}
              className={cn(
                "flex flex-col items-center justify-center w-12 h-12 rounded-full transition-all duration-200",
                isActive ? "text-redeOrange" : "text-gray-400 hover:text-gray-600"
              )}
            >
              {item.highlight ? (
                <div className={cn(
                    "p-3 rounded-2xl shadow-lg transition-transform active:scale-95",
                    isActive ? "bg-redeOrange text-white shadow-redeOrange/30" : "bg-gray-900 text-white"
                )}>
                  <item.icon size={20} />
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1">
                    <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} className={cn(isActive && "fill-current/10")} />
                    <span className="text-[10px] font-medium">{item.label}</span>
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
