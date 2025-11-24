import React from 'react';
import { useApp } from '../../context/AppContext';
import { Trash2, Minus, Plus, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, addToCart, cartTotal, clearCart } = useApp();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                <ShoppingBagIcon className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Seu carrinho está vazio</h2>
            <p className="text-gray-500 mb-6">Adicione itens de restaurantes para fazer um pedido.</p>
            <button onClick={() => navigate('/delivery')} className="bg-primary text-white px-6 py-3 rounded-xl font-bold">
                Ver Restaurantes
            </button>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Seu Pedido</h1>
        
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
            {cart.map(item => (
                <div key={item.id} className="p-4 border-b border-gray-100 flex items-center gap-4">
                    {item.image && <img src={item.image} className="w-16 h-16 rounded-lg object-cover" />}
                    <div className="flex-grow">
                        <h3 className="font-bold text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500">R$ {item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">-</button>
                        <span className="font-bold w-4 text-center">{item.quantity}</span>
                        <button 
                            onClick={() => addToCart(item, item.restaurantId)}
                            className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20"
                        >+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 p-2 hover:bg-red-50 rounded-full">
                        <Trash2 size={18} />
                    </button>
                </div>
            ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex justify-between mb-2 text-gray-600">
                <span>Subtotal</span>
                <span>R$ {cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4 text-gray-600">
                <span>Taxa de entrega</span>
                <span>R$ 5,99</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-gray-900 border-t border-gray-100 pt-4 mb-6">
                <span>Total</span>
                <span>R$ {(cartTotal + 5.99).toFixed(2)}</span>
            </div>
            
            <button 
                onClick={() => {
                    alert('Pedido realizado com sucesso!');
                    clearCart();
                    navigate('/orders');
                }}
                className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors"
            >
                Finalizar Pedido <ArrowRight size={20} />
            </button>
        </div>
      </div>
    </div>
  );
}

function ShoppingBagIcon({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
    )
}
