import React from 'react';
import { usePartner } from '../../context/PartnerContext';
import { formatCurrency } from '../../lib/utils';
import { ShoppingCart, Star, DollarSign, TrendingUp, Package } from 'lucide-react';

export default function PartnerDashboard() {
  const { stats, orders, reviews, menuItems } = usePartner();

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 min-h-screen pb-24">
      <h1 className="text-3xl font-bold text-white">Dashboard do Parceiro</h1>
      <p className="text-zinc-400">Visão geral do seu negócio.</p>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-primary/20 rounded-full text-primary">
            <DollarSign size={20} />
          </div>
          <div>
            <p className="text-sm text-zinc-400">Vendas Hoje</p>
            <p className="text-xl font-bold text-white">{formatCurrency(stats.salesToday)}</p>
          </div>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-blue-500/20 rounded-full text-blue-500">
            <ShoppingCart size={20} />
          </div>
          <div>
            <p className="text-sm text-zinc-400">Pedidos Ativos</p>
            <p className="text-xl font-bold text-white">{stats.activeOrdersCount}</p>
          </div>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-yellow-500/20 rounded-full text-yellow-500">
            <Star size={20} />
          </div>
          <div>
            <p className="text-sm text-zinc-400">Avaliação Média</p>
            <p className="text-xl font-bold text-white">{stats.averageRating.toFixed(1)} ({stats.totalReviews})</p>
          </div>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/20 rounded-full text-emerald-500">
            <TrendingUp size={20} />
          </div>
          <div>
            <p className="text-sm text-zinc-400">Saldo Disponível</p>
            <p className="text-xl font-bold text-white">{formatCurrency(stats.balanceAvailable)}</p>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-zinc-800">
          <h2 className="text-lg font-bold text-white">Últimos Pedidos</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-zinc-900 border-b border-zinc-800">
              <tr>
                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Pedido</th>
                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Cliente</th>
                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Total</th>
                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {orders.slice(0, 5).map(order => (
                <tr key={order.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="p-4 font-bold text-zinc-200">{order.id}</td>
                  <td className="p-4 text-zinc-400">{order.customer}</td>
                  <td className="p-4 font-medium text-white">{formatCurrency(order.total)}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      order.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' :
                      order.status === 'preparing' ? 'bg-blue-500/10 text-blue-500' :
                      order.status === 'ready' ? 'bg-purple-500/10 text-purple-500' :
                      order.status === 'delivering' ? 'bg-orange-500/10 text-orange-500' :
                      order.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' :
                      'bg-red-500/10 text-red-500'
                    }`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Popular Items */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
        <div className="p-5 border-b border-zinc-800">
          <h2 className="text-lg font-bold text-white">Itens Populares</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          {menuItems.filter(item => item.isPopular).slice(0, 3).map(item => (
            <div key={item.id} className="bg-zinc-900 border border-zinc-700 rounded-xl p-4 flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg bg-zinc-800 flex items-center justify-center overflow-hidden border border-zinc-700 flex-shrink-0">
                {item.image ? (
                  <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
                ) : (
                  <Package size={24} className="text-zinc-600" />
                )}
              </div>
              <div>
                <p className="font-bold text-zinc-200">{item.name}</p>
                <p className="text-sm text-zinc-500">{item.category}</p>
                <p className="font-medium text-primary">{formatCurrency(item.price)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}