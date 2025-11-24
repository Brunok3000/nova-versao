import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Package, ShoppingCart, Star, DollarSign, Megaphone, Calendar, MessageSquare, LayoutDashboard } from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/partner/dashboard' },
  { name: 'Catálogo', icon: Package, path: '/partner/menu' },
  { name: 'Pedidos', icon: ShoppingCart, path: '/partner/orders' },
  { name: 'Avaliações', icon: Star, path: '/partner/reviews' },
  { name: 'Financeiro', icon: DollarSign, path: '/partner/finance' },
  { name: 'Marketing', icon: Megaphone, path: '/partner/marketing' },
  { name: 'Agenda', icon: Calendar, path: '/partner/availability' },
  { name: 'Feed Social', icon: MessageSquare, path: '/partner/social-feed' }, // NOVO ITEM
];

export default function PartnerSidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-zinc-900 border-r border-zinc-800 p-4 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-8 px-2">
        <span className="text-2xl font-bold text-primary">Partner</span>
        <span className="text-2xl font-bold text-white">Hub</span>
      </div>
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={cn(
              "flex items-center gap-3 p-3 rounded-lg text-sm font-medium transition-colors",
              location.pathname.startsWith(item.path)
                ? "bg-primary text-white shadow-md shadow-primary/20"
                : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
            )}
          >
            <item.icon size={18} />
            {item.name}
          </Link>
        ))}
      </nav>
      <div className="mt-auto pt-4 border-t border-zinc-800 text-zinc-500 text-xs px-2">
        © 2023 PartnerHub. Todos os direitos reservados.
      </div>
    </aside>
  );
}