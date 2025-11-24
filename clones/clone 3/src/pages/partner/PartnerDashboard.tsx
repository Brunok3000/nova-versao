import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Utensils, Map, Plus, BarChart3, Settings } from 'lucide-react';

export default function PartnerDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Painel do Parceiro</h1>
                <p className="text-gray-600 mt-1">Gerencie seus negócios, eventos e anúncios em um só lugar.</p>
            </div>
            <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg font-medium hover:bg-gray-50">
                    <Settings size={18} /> Configurações
                </button>
            </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                        <Calendar size={24} />
                    </div>
                    <span className="text-green-600 text-sm font-bold">+12%</span>
                </div>
                <h3 className="text-gray-500 text-sm font-medium">Ingressos Vendidos</h3>
                <p className="text-3xl font-bold text-gray-900">1.240</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                        <Utensils size={24} />
                    </div>
                    <span className="text-green-600 text-sm font-bold">+5%</span>
                </div>
                <h3 className="text-gray-500 text-sm font-medium">Pedidos Delivery</h3>
                <p className="text-3xl font-bold text-gray-900">342</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                        <BarChart3 size={24} />
                    </div>
                    <span className="text-gray-500 text-sm">Total</span>
                </div>
                <h3 className="text-gray-500 text-sm font-medium">Receita Mensal</h3>
                <p className="text-3xl font-bold text-gray-900">R$ 45.200</p>
            </div>
        </div>

        {/* Quick Actions */}
        <h2 className="text-xl font-bold text-gray-900 mb-6">Gerenciamento Rápido</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Events Module */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <Calendar className="text-primary" size={20} /> Meus Eventos
                    </h3>
                </div>
                <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Festival de Verão</span>
                        <span className="text-green-600 font-bold">Ativo</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Workshop React</span>
                        <span className="text-gray-400">Finalizado</span>
                    </div>
                    <Link to="/create-event" className="flex items-center justify-center w-full py-3 mt-4 border border-dashed border-gray-300 rounded-xl text-gray-500 hover:text-primary hover:border-primary transition-colors font-medium">
                        <Plus size={18} className="mr-2" /> Criar Novo Evento
                    </Link>
                </div>
            </div>

            {/* Restaurant Module */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <Utensils className="text-orange-500" size={20} /> Meu Restaurante
                    </h3>
                </div>
                <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Status da Loja</span>
                        <span className="text-green-600 font-bold bg-green-50 px-2 py-1 rounded">Aberto</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Pedidos Hoje</span>
                        <span className="font-bold">24</span>
                    </div>
                    <button className="flex items-center justify-center w-full py-3 mt-4 bg-gray-50 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors font-medium">
                        Editar Cardápio
                    </button>
                </div>
            </div>

            {/* Travel Module */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="p-6 border-b border-gray-100">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <Map className="text-green-600" size={20} /> Meus Anúncios
                    </h3>
                </div>
                <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Hotel Beira Mar</span>
                        <span className="text-yellow-500 font-bold">4.8 ★</span>
                    </div>
                    <button className="flex items-center justify-center w-full py-3 mt-4 bg-gray-50 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors font-medium">
                        Gerenciar Anúncio
                    </button>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}
