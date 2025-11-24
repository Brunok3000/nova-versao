import React from 'react';
import { Link } from 'react-router-dom';
import { DollarSign, ShoppingBag, Users, TrendingUp, ArrowUpRight, ArrowDownRight, Clock, Plus, Settings, MessageSquare } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';
import { motion } from 'framer-motion';
import { usePartner } from '../../context/PartnerContext';

export default function PartnerDashboard() {
  const { stats, orders } = usePartner();
  
  // Pegar os últimos 3 pedidos ativos ou recentes
  const recentOrders = orders.slice(0, 3);

  const STATS_DATA = [
    { label: 'Vendas Hoje', value: stats.salesToday, change: '+12%', isPositive: true, icon: DollarSign, color: 'text-emerald-500', bg: 'bg-emerald-500/10', isCurrency: true },
    { label: 'Pedidos Ativos', value: stats.activeOrdersCount, change: '+2', isPositive: true, icon: ShoppingBag, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Avaliação Média', value: stats.averageRating.toFixed(1), change: '', isPositive: true, icon: Users, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
    { label: 'Saldo Disponível', value: stats.balanceAvailable, change: '', isPositive: true, icon: TrendingUp, color: 'text-orange-500', bg: 'bg-orange-500/10', isCurrency: true },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 min-h-screen pb-24">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Painel do Parceiro</h1>
          <p className="text-zinc-400">Visão geral do seu negócio hoje.</p>
        </div>
        <div className="bg-zinc-900 px-4 py-2 rounded-xl border border-zinc-800 text-sm font-medium text-zinc-300">
            {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS_DATA.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-5 rounded-2xl border border-zinc-800"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              {stat.change && (
                  <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${stat.isPositive ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                    {stat.isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    {stat.change}
                  </div>
              )}
            </div>
            <p className="text-zinc-400 text-sm mb-1">{stat.label}</p>
            <h3 className="text-2xl font-bold text-white">
                {stat.isCurrency ? formatCurrency(Number(stat.value)) : stat.value}
            </h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Pedidos Recentes</h2>
                <Link to="/partner/orders" className="text-primary text-sm font-bold hover:underline">Ver Todos</Link>
            </div>
            <div className="space-y-3">
                {recentOrders.length > 0 ? (
                    recentOrders.map((order) => (
                        <div key={order.id} className="glass p-4 rounded-xl border border-zinc-800 flex items-center justify-between hover:bg-zinc-800/50 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-zinc-500">
                                    {order.customer.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-white">{order.customer} <span className="text-zinc-500 text-xs font-normal">({order.id})</span></h4>
                                    <p className="text-sm text-zinc-400">{order.items.length} itens</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-white">{formatCurrency(order.total)}</p>
                                <div className="flex items-center justify-end gap-1 text-xs text-zinc-500 mt-1">
                                    <Clock size={12} /> {order.time}
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-zinc-500">Nenhum pedido recente.</p>
                )}
            </div>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-1 space-y-6">
            <h2 className="text-xl font-bold">Ações Rápidas</h2>
            <div className="grid grid-cols-2 gap-3">
                <Link to="/partner/menu" className="p-4 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-primary/50 transition-colors text-center flex flex-col items-center justify-center gap-2">
                    <Plus className="text-primary" size={24} />
                    <span className="text-sm font-bold">Novo Produto</span>
                </Link>
                <Link to="/partner/reviews" className="p-4 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-primary/50 transition-colors text-center flex flex-col items-center justify-center gap-2">
                    <MessageSquare className="text-yellow-500" size={24} />
                    <span className="text-sm font-bold">Avaliações</span>
                </Link>
                <Link to="/partner/finance" className="p-4 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-primary/50 transition-colors text-center flex flex-col items-center justify-center gap-2">
                    <DollarSign className="text-emerald-500" size={24} />
                    <span className="text-sm font-bold">Financeiro</span>
                </Link>
                <Link to="/settings" className="p-4 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-primary/50 transition-colors text-center flex flex-col items-center justify-center gap-2">
                    <Settings className="text-blue-500" size={24} />
                    <span className="text-sm font-bold">Configurações</span>
                </Link>
            </div>
            
            <div className="glass p-5 rounded-xl border border-zinc-800 mt-6">
                <h3 className="font-bold mb-3">Saúde da Loja</h3>
                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="text-zinc-400">Avaliação Média</span>
                            <span className="font-bold text-yellow-500">{stats.averageRating.toFixed(1)} ★</span>
                        </div>
                        <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                            <div className="h-full bg-yellow-500" style={{ width: `${(stats.averageRating / 5) * 100}%` }} />
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="text-zinc-400">Taxa de Aceite</span>
                            <span className="font-bold text-emerald-500">98%</span>
                        </div>
                        <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 w-[98%]" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
