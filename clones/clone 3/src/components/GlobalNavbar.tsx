import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Map, Calendar, Utensils, Users, CalendarClock, Briefcase, User as UserIcon } from 'lucide-react';
import clsx from 'clsx';
import { useApp } from '../context/AppContext';

export default function GlobalNavbar() {
  const location = useLocation();
  const path = location.pathname;
  const { cartCount, isPartnerMode, togglePartnerMode } = useApp();

  const navItems = [
    { path: '/', icon: Home, label: 'Início' },
    { path: '/social', icon: Users, label: 'Social' },
    { path: '/delivery', icon: Utensils, label: 'Delivery' },
    { path: '/events', icon: Calendar, label: 'Eventos' },
    { path: '/travel', icon: Map, label: 'Viagens' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo Area */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 bg-gradient-to-br from-primary to-primary-light rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
                R
              </div>
              <span className="text-2xl font-bold tracking-tight text-gray-900 hidden md:block">
                Rede
              </span>
            </Link>
          </div>

          {/* Central Navigation Icons */}
          <div className="flex items-center space-x-1 md:space-x-2">
            {navItems.map((item) => {
              const isActive = path === item.path || (item.path !== '/' && path.startsWith(item.path));
              return (
                <Link 
                  key={item.path}
                  to={item.path} 
                  className={clsx(
                    "p-3 rounded-xl transition-all duration-200 flex items-center gap-2",
                    isActive 
                      ? "bg-primary/10 text-primary font-medium" 
                      : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                  )}
                  title={item.label}
                >
                  <item.icon className={clsx("w-5 h-5", isActive && "fill-current")} />
                  <span className="hidden lg:block text-sm">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* User / Actions */}
          <div className="flex items-center gap-3">
             {/* Partner Toggle */}
             <button 
                onClick={togglePartnerMode}
                className={clsx(
                    "p-2 rounded-full transition-colors hidden md:flex items-center gap-2 text-xs font-bold border",
                    isPartnerMode ? "bg-black text-white border-black" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                )}
             >
                <Briefcase className="w-4 h-4" />
                {isPartnerMode ? 'Modo Parceiro' : 'Virar Parceiro'}
             </button>

             {/* UPDATED: Activity Hub Button (Replaces Cart) */}
             <Link 
                to="/my-activity" 
                className={clsx(
                    "p-2 rounded-full transition-colors relative",
                    path === '/my-activity' ? "bg-primary/10 text-primary" : "text-gray-500 hover:bg-gray-100"
                )} 
                title="Minha Atividade"
             >
                <CalendarClock className="w-5 h-5" />
                {/* We can keep the cart count badge here if we want to show pending actions, or remove it. 
                    Let's keep it to indicate pending orders/cart items within the activity hub context */}
                {cartCount > 0 && (
                    <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                        {cartCount}
                    </span>
                )}
             </Link>
             
             <Link to="/profile" className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold border border-primary/20">
                    <UserIcon className="w-5 h-5" />
                </div>
             </Link>
          </div>
        </div>
      </div>
      
      {/* Partner Sub-nav */}
      {isPartnerMode && (
          <div className="bg-gray-900 text-white py-2 px-4">
              <div className="max-w-7xl mx-auto flex justify-center gap-6 text-sm font-medium">
                  <Link to="/partner" className="hover:text-primary-light">Painel Geral</Link>
                  <Link to="/create-event" className="hover:text-primary-light">Criar Evento</Link>
                  <Link to="/partner/restaurant" className="hover:text-primary-light">Gerenciar Restaurante</Link>
                  <Link to="/partner/ads" className="hover:text-primary-light">Meus Anúncios</Link>
              </div>
          </div>
      )}
    </nav>
  );
}
