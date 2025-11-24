import React from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <div className="text-center">
           <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/20">
                <span className="text-white font-black text-3xl">R</span>
            </div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Bem-vindo à Rede</h2>
          <p className="mt-2 text-gray-500">Entre para acessar seu mundo.</p>
        </div>
        
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
                <input 
                    type="email" 
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
                    placeholder="seu@email.com"
                />
            </div>
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Senha</label>
                <input 
                    type="password" 
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
                    placeholder="••••••••"
                />
            </div>
            <div className="flex items-center justify-between text-sm">
                <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                    <span className="ml-2 text-gray-600">Lembrar de mim</span>
                </label>
                <a href="#" className="text-primary font-semibold hover:underline">Esqueceu a senha?</a>
            </div>
            <button className="w-full bg-primary text-white font-bold py-3.5 rounded-xl hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25">
                Entrar
            </button>
        </form>

        <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-100"></div>
            </div>
            <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-400">ou continue com</span>
            </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center px-4 py-2.5 border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                Google
            </button>
            <button className="flex items-center justify-center px-4 py-2.5 border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                Apple
            </button>
        </div>
        
        <p className="text-center text-sm text-gray-600 mt-4">
            Não tem uma conta? <Link to="#" className="font-bold text-primary hover:underline">Cadastre-se</Link>
        </p>
      </div>
    </div>
  );
}
