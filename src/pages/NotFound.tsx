import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center mb-6">
        <AlertTriangle size={48} className="text-primary" />
      </div>
      <h1 className="text-4xl font-bold mb-2">404</h1>
      <h2 className="text-xl font-semibold text-zinc-300 mb-4">Página não encontrada</h2>
      <p className="text-zinc-500 max-w-sm mb-8">
        Parece que você se perdeu no espaço digital. A página que você está procurando não existe ou foi movida.
      </p>
      <Link 
        to="/" 
        className="bg-white text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-zinc-200 transition-colors"
      >
        <Home size={18} />
        Voltar para o Início
      </Link>
    </div>
  );
}
