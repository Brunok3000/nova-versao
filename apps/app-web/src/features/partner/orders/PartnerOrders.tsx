import React from 'react';
import { usePartner, PartnerOrder } from '@contexts/PartnerContext';
import { formatCurrency } from '@lib/utils';

export default function PartnerOrders() {
  const { orders, updateOrderStatus } = usePartner();

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 min-h-screen pb-24">
      <h1 className="text-3xl font-bold">Pedidos do Parceiro</h1>
      <p className="text-zinc-400">Gerencie todos os pedidos recebidos.</p>

      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-zinc-900 border-b border-zinc-800">
              <tr>
                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Pedido</th>
                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Cliente</th>
                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Itens</th>
                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Total</th>
                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Status</th>
                <th className="p-4 font-medium text-zinc-500 text-sm uppercase text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {orders.map(order => (
                <tr key={order.id} className="hover:bg-zinc-800/30 transition-colors group">
                  <td className="p-4 font-bold text-zinc-200">{order.id}</td>
                  <td className="p-4 text-zinc-400">{order.customer}</td>
                  <td className="p-4 text-zinc-400 text-sm">
                    {order.items.map(item => `${item.qtd}x ${item.name}`).join(', ')}
                  </td>
                  <td className="p-4 font-medium text-white">{formatCurrency(order.total)}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${order.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' :
                      order.status === 'preparing' ? 'bg-blue-500/10 text-blue-500' :
                        order.status === 'ready' ? 'bg-purple-500/10 text-purple-500' :
                          order.status === 'delivering' ? 'bg-orange-500/10 text-orange-500' :
                            order.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' :
                              'bg-red-500/10 text-red-500'
                      }`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {order.status !== 'completed' && order.status !== 'cancelled' && (
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value as PartnerOrder['status'])}
                          className="bg-zinc-800 border border-zinc-700 rounded-lg p-2 text-xs text-white focus:border-primary outline-none"
                        >
                          <option value="pending">Pendente</option>
                          <option value="preparing">Preparando</option>
                          <option value="ready">Pronto</option>
                          <option value="delivering">Em Entrega</option>
                          <option value="completed">Concluído</option>
                          <option value="cancelled">Cancelado</option>
                        </select>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}