import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Menu, Globe, User, Heart, Bell, ShoppingBag } from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              <Menu className="h-6 w-6 text-gray-800" />
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">
              {/* Owl Icon Simulation */}
              <div className="w-8 h-8 bg-[#00aa6c] rounded-full flex items-center justify-center">
                <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                </div>
              </div>
              <span className="text-2xl font-bold text-gray-900 tracking-tight">TripAdvisor</span>
            </Link>
          </div>

          {/* Desktop Search (Compact) - Only shows on scroll or inner pages usually, but we'll keep it simple */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input 
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full leading-5 bg-white placeholder-gray-500 focus:outline-none focus:border-black focus:ring-1 focus:ring-black sm:text-sm transition duration-150 ease-in-out shadow-sm hover:shadow-md"
                    placeholder="Pesquisar"
                />
            </div>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-1">
            <button className="flex items-center px-3 py-2 text-sm font-bold text-gray-900 hover:bg-gray-100 rounded-full transition-colors">
                <span className="mr-1">Descobrir</span>
            </button>
            <button className="flex items-center px-3 py-2 text-sm font-bold text-gray-900 hover:bg-gray-100 rounded-full transition-colors">
                <span className="mr-1">Viagens</span>
                <Heart className="h-4 w-4" />
            </button>
            <button className="flex items-center px-3 py-2 text-sm font-bold text-gray-900 hover:bg-gray-100 rounded-full transition-colors">
                <span className="mr-1">Avaliações</span>
            </button>
            <div className="h-6 w-px bg-gray-300 mx-2"></div>
            <button className="p-2 hover:bg-gray-100 rounded-full">
                <Globe className="h-5 w-5 text-gray-900" />
            </button>
            <Link to="/login" className="ml-2 px-4 py-2 bg-black text-white text-sm font-bold rounded-full hover:bg-gray-800 transition-colors">
                Entrar
            </Link>
          </div>

          {/* Mobile User Icon */}
          <div className="flex items-center md:hidden">
             <User className="h-6 w-6 text-gray-800" />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
          <div className="pt-2 pb-3 space-y-1 px-4">
            <Link to="/" className="block py-3 text-base font-medium text-gray-900 border-b border-gray-100">Início</Link>
            <Link to="/search" className="block py-3 text-base font-medium text-gray-900 border-b border-gray-100">Hotéis</Link>
            <Link to="/search" className="block py-3 text-base font-medium text-gray-900 border-b border-gray-100">Restaurantes</Link>
            <Link to="/login" className="block py-3 text-base font-medium text-gray-900">Entrar</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
