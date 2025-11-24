import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, Trash2, Plus, Minus, ArrowRight, 
  CreditCard, Store, ArrowLeft, Info 
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNotifications } from '../context/NotificationContext'; // Importa o hook
import { formatCurrency } from '../lib/utils';
import PostActivityModal from '../components/modals/PostActivityModal';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const { addNotification } = useNotifications(); // Usa o hook
  const navigate = useNavigate();
  const [isSuggestionOpen, setIsSuggestionOpen] = useState(false);

  const handleCheckout = () => {
    setIsSuggestionOpen(true);
  };

  const handleComplete = () => {
    setIsSuggestionOpen(false);

    // Simula a notificação para o parceiro
    addNotification({
      type: 'success',
      title: 'Novo Pedido Recebido!',
      message: `Um novo pedido no valor de ${formatCurrency(cartTotal)} foi confirmado.`,
    });

    clearCart();
    navigate('/activity');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center mb-6 border border-zinc-800">
          <ShoppingBag size={40} className="text-zinc-600" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Seu carrinho está vazio</h2>
        <p className="text-zinc-500 max-w-xs mb-8">
          Explore nossos restaurantes, eventos e viagens para adicionar itens aqui.
        </p>
        <Link 
          to="/" 
          className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors"
        >
          Explorar agora
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto min-h-screen pb-32">
      <PostActivityModal 
        isOpen={isSuggestionOpen} 
        onClose={() => setIsSuggestionOpen(false)}
        onComplete={handleComplete}
        items={items}
      />

      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
           <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <ShoppingBag className="text-primary" /> Carrinho
        </h1>
        <span className="text-zinc-500 text-sm ml-auto">
          {items.length} {items.length === 1 ? 'item' : 'itens'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lista de Itens */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass p-4 rounded-2xl border border-zinc-800 flex gap-4 items-start"
              >
                <div className="w-20 h-20 bg-zinc-800 rounded-xl flex-shrink-0 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-zinc-100 truncate pr-2">{item.name}</h3>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-zinc-600 hover:text-red-500 transition-colors p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  
                  <div className="flex flex-col gap-1 mb-3">
                    <div className="flex items-center gap-1 text-xs text-zinc-500">
                        <Store size={12} /> {item.storeName}
                    </div>
                    {item.details && (
                        <div className="flex items-center gap-1 text-xs text-primary bg-primary/10 px-2 py-1 rounded w-fit">
                            <Info size={12} /> {item.details}
                        </div>
                    )}
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="font-bold text-primary">{formatCurrency(item.price)}</span>
                    
                    <div className="flex items-center gap-3 bg-zinc-900 rounded-lg p-1 border border-zinc-800">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-zinc-800 text-zinc-400 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-zinc-800 text-white transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Resumo do Pedido */}
        <div className="lg:col-span-1">
          <div className="sticky top-6 p-6 rounded-2xl glass border border-zinc-800 space-y-6">
            <h2 className="font-bold text-lg">Resumo</h2>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Taxas e Serviços</span>
                <span className="text-emerald-500">Grátis</span>
              </div>
              <div className="h-px bg-zinc-800 my-2" />
              <div className="flex justify-between text-lg font-bold text-white">
                <span>Total</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>
            </div>

            <div className="space-y-3">
               <div className="flex items-center gap-3 p-3 bg-zinc-900/50 rounded-xl border border-zinc-800 cursor-pointer hover:border-primary/50 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center">
                     <CreditCard size={20} className="text-zinc-400" />
                  </div>
                  <div className="flex-1">
                     <p className="text-sm font-medium">Cartão de Crédito</p>
                     <p className="text-xs text-zinc-500">**** 4242</p>
                  </div>
                  <span className="text-primary text-xs font-bold">Alterar</span>
               </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
            >
              Finalizar Compra <ArrowRight size={20} />
            </button>
            
            <button onClick={clearCart} className="w-full text-xs text-zinc-500 hover:text-red-500 transition-colors">
                Limpar carrinho
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
