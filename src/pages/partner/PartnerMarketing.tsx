import React, { useState } from 'react';
import { Tag, Plus, Trash2, Power, Percent, DollarSign, Copy, Calendar, Users } from 'lucide-react';
import { usePartner, Coupon } from '../../context/PartnerContext';
import { motion, AnimatePresence } from 'framer-motion';
import { formatCurrency, cn } from '../../lib/utils';

export default function PartnerMarketing() {
  const { coupons, addCoupon, toggleCouponStatus, deleteCoupon } = usePartner();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    code: '',
    discount: '',
    type: 'percentage' as 'percentage' | 'fixed',
    minOrder: '',
    usageLimit: '',
    expiryDate: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCoupon({
        code: formData.code.toUpperCase(),
        discount: Number(formData.discount),
        type: formData.type,
        minOrder: Number(formData.minOrder),
        usageLimit: Number(formData.usageLimit),
        active: true,
        expiryDate: formData.expiryDate
    });
    setIsModalOpen(false);
    setFormData({ code: '', discount: '', type: 'percentage', minOrder: '', usageLimit: '', expiryDate: '' });
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8 min-h-screen pb-24">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Marketing</h1>
          <p className="text-zinc-400">Crie cupons e promoções para atrair mais clientes.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-lg shadow-primary/20"
        >
          <Plus size={20} /> Criar Cupom
        </button>
      </div>

      {/* Lista de Cupons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence>
            {coupons.map((coupon) => (
                <motion.div
                    key={coupon.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={cn(
                        "glass p-6 rounded-2xl border transition-all relative overflow-hidden group",
                        coupon.active ? "border-zinc-800 hover:border-primary/50" : "border-zinc-800 opacity-60 grayscale"
                    )}
                >
                    {/* Background Pattern */}
                    <div className="absolute -right-6 -top-6 w-24 h-24 bg-zinc-800 rounded-full opacity-20 group-hover:bg-primary group-hover:opacity-10 transition-all" />

                    <div className="flex justify-between items-start mb-4 relative z-10">
                        <div className="flex items-center gap-3">
                            <div className={cn("p-3 rounded-xl", coupon.type === 'percentage' ? "bg-purple-500/10 text-purple-500" : "bg-emerald-500/10 text-emerald-500")}>
                                <Tag size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white tracking-wider">{coupon.code}</h3>
                                <p className="text-sm text-zinc-400">
                                    {coupon.type === 'percentage' ? `${coupon.discount}% OFF` : `R$ ${coupon.discount} OFF`}
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button 
                                onClick={() => toggleCouponStatus(coupon.id)}
                                className={cn("p-2 rounded-lg transition-colors", coupon.active ? "text-emerald-500 bg-emerald-500/10" : "text-zinc-500 bg-zinc-800")}
                                title={coupon.active ? "Desativar" : "Ativar"}
                            >
                                <Power size={18} />
                            </button>
                            <button 
                                onClick={() => deleteCoupon(coupon.id)}
                                className="p-2 rounded-lg text-zinc-500 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                                title="Excluir"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm relative z-10">
                        <div className="bg-zinc-900/50 p-3 rounded-xl border border-zinc-800/50">
                            <span className="text-zinc-500 text-xs block mb-1">Pedido Mínimo</span>
                            <span className="font-bold text-white">{formatCurrency(coupon.minOrder)}</span>
                        </div>
                        <div className="bg-zinc-900/50 p-3 rounded-xl border border-zinc-800/50">
                            <span className="text-zinc-500 text-xs block mb-1">Validade</span>
                            <span className="font-bold text-white flex items-center gap-1">
                                <Calendar size={12} /> {new Date(coupon.expiryDate).toLocaleDateString('pt-BR')}
                            </span>
                        </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-zinc-800 flex justify-between items-center text-xs text-zinc-500 relative z-10">
                        <span className="flex items-center gap-1">
                            <Users size={12} /> {coupon.usedCount} / {coupon.usageLimit} usos
                        </span>
                        <div className="w-24 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-primary" 
                                style={{ width: `${Math.min(100, (coupon.usedCount / coupon.usageLimit) * 100)}%` }} 
                            />
                        </div>
                    </div>
                </motion.div>
            ))}
        </AnimatePresence>
      </div>

      {/* Modal de Criação */}
      <AnimatePresence>
        {isModalOpen && (
            <>
                <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onClick={() => setIsModalOpen(false)}
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
                />
                <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
                    <motion.div 
                        initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
                        className="w-full max-w-md bg-[#18181b] border border-zinc-700 rounded-2xl shadow-2xl pointer-events-auto"
                    >
                        <div className="p-5 border-b border-zinc-800">
                            <h3 className="font-bold text-lg text-white">Novo Cupom</h3>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase">Código do Cupom</label>
                                <div className="relative">
                                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                                    <input 
                                        required
                                        type="text" 
                                        value={formData.code}
                                        onChange={e => setFormData({...formData, code: e.target.value.toUpperCase()})}
                                        placeholder="Ex: PROMO10"
                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-sm focus:border-primary outline-none uppercase font-bold tracking-wider"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase">Tipo</label>
                                    <select 
                                        value={formData.type}
                                        onChange={(e) => setFormData({...formData, type: e.target.value as any})}
                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                    >
                                        <option value="percentage">Porcentagem (%)</option>
                                        <option value="fixed">Valor Fixo (R$)</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase">Valor do Desconto</label>
                                    <div className="relative">
                                        {formData.type === 'percentage' ? (
                                            <Percent className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                                        ) : (
                                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                                        )}
                                        <input 
                                            required
                                            type="number" 
                                            value={formData.discount}
                                            onChange={e => setFormData({...formData, discount: e.target.value})}
                                            placeholder="0"
                                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-sm focus:border-primary outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase">Pedido Mínimo (R$)</label>
                                    <input 
                                        required
                                        type="number" 
                                        value={formData.minOrder}
                                        onChange={e => setFormData({...formData, minOrder: e.target.value})}
                                        placeholder="0.00"
                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase">Limite de Uso</label>
                                    <input 
                                        required
                                        type="number" 
                                        value={formData.usageLimit}
                                        onChange={e => setFormData({...formData, usageLimit: e.target.value})}
                                        placeholder="100"
                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase">Data de Validade</label>
                                <input 
                                    required
                                    type="date" 
                                    value={formData.expiryDate}
                                    onChange={e => setFormData({...formData, expiryDate: e.target.value})}
                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                />
                            </div>

                            <div className="pt-4 flex gap-3">
                                <button 
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 bg-zinc-800 text-zinc-400 font-bold py-3 rounded-xl hover:bg-zinc-700 transition-colors"
                                >
                                    Cancelar
                                </button>
                                <button 
                                    type="submit"
                                    className="flex-1 bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary/90 transition-colors"
                                >
                                    Criar Cupom
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </>
        )}
      </AnimatePresence>
    </div>
  );
}
