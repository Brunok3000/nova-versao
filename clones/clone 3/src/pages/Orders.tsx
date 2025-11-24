import React from 'react';
import { ShoppingBag, Clock, CheckCircle, RefreshCw } from 'lucide-react';

export default function Orders() {
  const orders = [
    {
        id: "#9821",
        restaurant: "Méqui - Av. Paulista",
        items: "1x Big Mac, 1x Batata Média",
        total: 32.90,
        date: "Hoje, 12:30",
        status: "delivered",
        image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
        id: "#9100",
        restaurant: "Sushi House",
        items: "1x Combo Salmão 20 peças",
        total: 89.90,
        date: "Ontem, 19:45",
        status: "delivered",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Meus Pedidos</h1>
        
        <div className="space-y-4">
            {orders.map(order => (
                <div key={order.id} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex gap-4">
                    <img src={order.image} className="w-16 h-16 rounded-xl object-cover border border-gray-100" />
                    <div className="flex-grow">
                        <div className="flex justify-between items-start mb-1">
                            <h3 className="font-bold text-gray-900">{order.restaurant}</h3>
                            <span className="text-xs text-gray-400 font-medium">{order.date}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2 line-clamp-1">{order.items}</p>
                        
                        <div className="flex justify-between items-center border-t border-gray-50 pt-2 mt-2">
                            <span className="font-bold text-gray-900 text-sm">R$ {order.total.toFixed(2).replace('.', ',')}</span>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1 text-xs font-bold text-green-600">
                                    <CheckCircle size={12} /> Entregue
                                </div>
                                <button className="text-primary text-xs font-bold flex items-center gap-1 hover:underline">
                                    <RefreshCw size={12} /> Repetir
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
