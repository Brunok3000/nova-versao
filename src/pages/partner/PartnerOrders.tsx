import React, { useState } from 'react';
import { Check, X, Clock, MapPin, Phone, Bike, PackageCheck, AlertCircle } from 'lucide-react';
import { formatCurrency, cn } from '../../lib/utils';
import { usePartner, PartnerOrder } from '../../context/PartnerContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function PartnerOrders() {
  const { orders, updateOrderStatus } = usePartner();
  const [activeTab, setActiveTab] = useState<'active' | 'completed'>('active');

  const activeOrders = orders.filter(o => ['pending', 'preparing', 'ready', 'delivering'].includes(o.status));
  const completedOrders = orders.filter(o => ['completed', 'cancelled'].includes(o.status));

  const displayOrders = activeTab === 'active' ? activeOrders : completedOrders;

  const getStatusBadge = (status: PartnerOrder['status']) => {
    switch(status) {
        case 'pending': return { label: 'Pendente', color: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/20' };
        case 'preparing': return { label: 'Em Preparo', color: 'bg-blue-500/20 text-blue-500 border-blue-500/20' };
        case 'ready': return { label: 'Pronto', color: 'bg-emerald-500/20 text-emerald-500 border-emerald-500/20' };
        case 'delivering': return { label: 'Em Entrega', color: 'bg-purple-500/20 text-purple-500 border-purple-500/20' };
        case 'completed': return { label: 'Concluído', color: 'bg-zinc-800 text-zinc-400 border-zinc-700' };
        case 'cancelled': return { label: 'Cancelado', color: 'bg-red-500/10 text-red-500 border-red-500/20' };
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6 min-h-screen pb-24">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl font-bold">Gerenciar Pedidos</h1>
        <div className="bg-zinc-900 p-1 rounded-xl flex gap-1 border border-zinc-800">
            <button 
                onClick={() => setActiveTab('active')}
                className={cn(
                    "px-4 py-2 rounded-lg text-sm font-bold transition-all",
                    activeTab === 'active' ? "bg-zinc-800 text-white shadow" : "text-zinc-500 hover:text-zinc-300"
                )}
            >
                Ativos ({activeOrders.length})
            </button>
            <button 
                onClick={() => setActiveTab('completed')}
                className={cn(
                    "px-4 py-2 rounded-lg text-sm font-bold transition-all",
                    activeTab === 'completed' ? "bg-zinc-800 text-white shadow" : "text-zinc-500 hover:text-zinc-300"
                )}
            >
                Histórico ({completedOrders.length})
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <AnimatePresence mode="popLayout">
            {displayOrders.length > 0 ? (
                displayOrders.map((order) => {
                    const badge = getStatusBadge(order.status);
                    return (
                        <motion.div 
                            key={order.id}
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="glass border border-zinc-800 rounded-2xl overflow-hidden"
                        >
                            <div className="p-4 bg-zinc-900/50 border-b border-zinc-800 flex flex-wrap justify-between items-center gap-3">
                                <div className="flex items-center gap-3">
                                    <span className="font-mono font-bold text-lg text-primary">{order.id}</span>
                                    <span className="text-zinc-400 flex items-center gap-1 text-sm">
                                        <Clock size={14} /> {order.time}
                                    </span>
                                </div>
                                <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase border ${badge.color}`}>
                                    {badge.label}
                                </div>
                            </div>

                            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className="md:col-span-2 space-y-6">
                                    <div>
                                        <h3 className="font-bold text-lg mb-3 text-zinc-200">Itens do Pedido</h3>
                                        <div className="space-y-3">
                                            {order.items.map((item, idx) => (
                                                <div key={idx} className="flex justify-between items-start p-3 bg-zinc-900/50 rounded-xl border border-zinc-800/50">
                                                    <div className="flex gap-4">
                                                        <span className="font-bold text-zinc-400 bg-zinc-800 w-8 h-8 flex items-center justify-center rounded-lg text-sm">{item.qtd}x</span>
                                                        <div>
                                                            <p className="font-medium text-zinc-200">{item.name}</p>
                                                            {item.obs && <p className="text-xs text-red-400 mt-1 flex items-center gap-1"><AlertCircle size={12} /> {item.obs}</p>}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center pt-4 border-t border-zinc-800">
                                        <span className="text-zinc-400 text-sm">Pagamento: <strong className="text-zinc-300">{order.paymentMethod}</strong></span>
                                        <div className="text-right">
                                            <span className="text-xs text-zinc-500 block">Total</span>
                                            <span className="text-2xl font-bold text-white">{formatCurrency(order.total)}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6 border-l border-zinc-800 pl-6 md:pl-8">
                                    <div>
                                        <h4 className="text-xs font-bold text-zinc-500 uppercase mb-2">Cliente</h4>
                                        <p className="font-bold text-lg text-white">{order.customer}</p>
                                        <div className="flex items-center gap-2 text-sm text-zinc-400 mt-1 bg-zinc-900/50 p-2 rounded-lg w-fit">
                                            <Phone size={14} /> (11) 99999-9999
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-bold text-zinc-500 uppercase mb-2">Entrega</h4>
                                        <div className="flex gap-2 text-sm text-zinc-300 bg-zinc-900/50 p-3 rounded-xl border border-zinc-800/50">
                                            <MapPin size={16} className="flex-shrink-0 mt-0.5 text-primary" />
                                            {order.address}
                                        </div>
                                    </div>
                                    
                                    {/* AÇÕES DE STATUS */}
                                    <div className="pt-2">
                                        {order.status === 'pending' && (
                                            <div className="grid grid-cols-2 gap-3">
                                                <button 
                                                    onClick={() => updateOrderStatus(order.id, 'cancelled')}
                                                    className="py-3 rounded-xl border border-zinc-700 hover:bg-zinc-800 text-zinc-400 font-bold flex items-center justify-center gap-2 transition-colors"
                                                >
                                                    <X size={18} /> Recusar
                                                </button>
                                                <button 
                                                    onClick={() => updateOrderStatus(order.id, 'preparing')}
                                                    className="py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-emerald-900/20"
                                                >
                                                    <Check size={18} /> Aceitar
                                                </button>
                                            </div>
                                        )}
                                        {order.status === 'preparing' && (
                                            <button 
                                                onClick={() => updateOrderStatus(order.id, 'ready')}
                                                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-900/20"
                                            >
                                                <PackageCheck size={18} /> Marcar como Pronto
                                            </button>
                                        )}
                                        {order.status === 'ready' && (
                                            <button 
                                                onClick={() => updateOrderStatus(order.id, 'delivering')}
                                                className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-purple-900/20"
                                            >
                                                <Bike size={18} /> Saiu para Entrega
                                            </button>
                                        )}
                                        {order.status === 'delivering' && (
                                            <button 
                                                onClick={() => updateOrderStatus(order.id, 'completed')}
                                                className="w-full py-3 rounded-xl bg-zinc-100 hover:bg-white text-black font-bold flex items-center justify-center gap-2 transition-colors"
                                            >
                                                <Check size={18} /> Confirmar Entrega
                                            </button>
                                        )}
                                        {order.status === 'completed' && (
                                            <div className="w-full py-3 rounded-xl bg-zinc-900 text-zinc-500 font-bold flex items-center justify-center gap-2 cursor-default">
                                                <Check size={18} /> Finalizado
                                            </div>
                                        )}
                                        {order.status === 'cancelled' && (
                                            <div className="w-full py-3 rounded-xl bg-red-900/20 text-red-500 font-bold flex items-center justify-center gap-2 cursor-default">
                                                <X size={18} /> Cancelado
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })
            ) : (
                <div className="text-center py-20 text-zinc-500 glass rounded-2xl border border-zinc-800">
                    <p>Nenhum pedido nesta aba.</p>
                </div>
            )}
        </AnimatePresence>
      </div>
    </div>
  );
}
