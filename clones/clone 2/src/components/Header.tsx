import React from 'react';
import { UtensilsCrossed, ShoppingBag, CalendarDays, Settings2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
  onOpenAdmin: () => void;
}

export function Header({ cartCount, onOpenCart, onOpenReservation, onOpenAdmin }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-orange-500 p-2 rounded-lg">
            <UtensilsCrossed className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight hidden sm:block">
            Sabor<span className="text-orange-500">Digital</span>
          </h1>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          {/* Admin Button */}
          <button
            onClick={onOpenAdmin}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
            title="Gerenciar Cardápio"
          >
            <Settings2 className="w-5 h-5" />
          </button>

          <div className="h-6 w-px bg-gray-200 mx-1 hidden md:block" />

          <button
            onClick={onOpenReservation}
            className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
          >
            <CalendarDays className="w-4 h-4" />
            Reservar Mesa
          </button>

          <button
            onClick={onOpenReservation}
            className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-700"
          >
            <CalendarDays className="w-6 h-6" />
          </button>

          <div className="h-6 w-px bg-gray-200 mx-1" />

          <button
            onClick={onOpenCart}
            className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ShoppingBag className="w-6 h-6 text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full animate-in zoom-in">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
