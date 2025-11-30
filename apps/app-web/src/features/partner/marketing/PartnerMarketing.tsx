import React, { useState } from 'react';
import { usePartner, Coupon } from '@contexts/PartnerContext';
import { Plus, Edit2, Trash2, Percent, DollarSign, Check, X } from 'lucide-react';
import { formatCurrency, cn } from '@lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function PartnerMarketing() {
    const { coupons, addCoupon, toggleCouponStatus, deleteCoupon } = usePartner();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
    const [formData, setFormData] = useState({
        code: '',
        discount: '',
        type: 'percentage' as 'percentage' | 'fixed',
        minOrder: '',
        usageLimit: '',
        expiryDate: '',
    });

    const openModal = (coupon?: Coupon) => {
        setEditingCoupon(coupon || null);
        if (coupon) {
            setFormData({
                code: coupon.code,
                discount: coupon.discount.toString(),
                type: coupon.type,
                minOrder: coupon.minOrder.toString(),
                usageLimit: coupon.usageLimit.toString(),
                expiryDate: coupon.expiryDate,
            });
        } else {
            setFormData({
                code: '', discount: '', type: 'percentage', minOrder: '', usageLimit: '', expiryDate: '',
            });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newCoupon: Omit<Coupon, 'id' | 'usedCount' | 'active'> = {
            code: formData.code,
            discount: parseFloat(formData.discount),
            type: formData.type,
            minOrder: parseFloat(formData.minOrder),
            usageLimit: parseInt(formData.usageLimit),
            expiryDate: formData.expiryDate,
        };

        if (editingCoupon) {
            // Lógica de atualização (não implementada no contexto mockado, mas seria aqui)
            // updateCoupon(editingCoupon.id, newCoupon);
        } else {
            addCoupon(newCoupon);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="p-6 max-w-6xl mx-auto space-y-6 min-h-screen pb-24">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Marketing e Cupons</h1>
                    <p className="text-zinc-400">Crie e gerencie cupons de desconto para atrair mais clientes.</p>
                </div>
                <button
                    onClick={() => openModal()}
                    className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-lg shadow-primary/20"
                >
                    <Plus size={20} /> Novo Cupom
                </button>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-zinc-900 border-b border-zinc-800">
                            <tr>
                                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Código</th>
                                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Desconto</th>
                                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Mín. Pedido</th>
                                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Usos</th>
                                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Validade</th>
                                <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Status</th>
                                <th className="p-4 font-medium text-zinc-500 text-sm uppercase text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800">
                            {coupons.length > 0 ? (
                                coupons.map((coupon) => (
                                    <tr key={coupon.id} className="hover:bg-zinc-800/30 transition-colors group">
                                        <td className="p-4 font-bold text-zinc-200">{coupon.code}</td>
                                        <td className="p-4 text-zinc-400">
                                            {coupon.type === 'percentage' ? `${coupon.discount}%` : formatCurrency(coupon.discount)}
                                        </td>
                                        <td className="p-4 text-zinc-400">{formatCurrency(coupon.minOrder)}</td>
                                        <td className="p-4 text-zinc-400">{coupon.usedCount}/{coupon.usageLimit}</td>
                                        <td className="p-4 text-zinc-400">{coupon.expiryDate}</td>
                                        <td className="p-4">
                                            <button
                                                onClick={() => toggleCouponStatus(coupon.id)}
                                                className={`px-2 py-1 rounded text-xs font-bold flex items-center gap-1 transition-colors ${coupon.active
                                                        ? 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20'
                                                        : 'bg-zinc-800 text-zinc-500 hover:bg-zinc-700 hover:text-zinc-300'
                                                    }`}
                                            >
                                                {coupon.active ? <Check size={10} /> : <X size={10} />}
                                                {coupon.active ? 'Ativo' : 'Inativo'}
                                            </button>
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => openModal(coupon)}
                                                    className="p-2 hover:bg-blue-500/10 rounded-lg text-zinc-400 hover:text-blue-500 transition-colors"
                                                    title="Editar"
                                                >
                                                    <Edit2 size={16} />
                                                </button>
                                                <button
                                                    onClick={() => deleteCoupon(coupon.id)}
                                                    className="p-2 hover:bg-red-500/10 rounded-lg text-zinc-400 hover:text-red-500 transition-colors"
                                                    title="Excluir"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="p-8 text-center text-zinc-500">
                                        Nenhum cupom encontrado.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal de Adicionar/Editar Cupom */}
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
                                className="w-full max-w-lg bg-[#18181b] border border-zinc-700 rounded-2xl shadow-2xl pointer-events-auto flex flex-col max-h-[90vh]"
                            >
                                <div className="p-5 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50 rounded-t-2xl">
                                    <h3 className="font-bold text-lg text-white">
                                        {editingCoupon ? 'Editar Cupom' : 'Novo Cupom'}
                                    </h3>
                                    <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-zinc-800 rounded-full text-zinc-400">
                                        <X size={20} />
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto custom-scrollbar">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-zinc-500 uppercase">Código do Cupom</label>
                                        <input
                                            required
                                            type="text"
                                            value={formData.code}
                                            onChange={e => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                                            placeholder="EX: DESCONTO10"
                                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-zinc-500 uppercase">Tipo de Desconto</label>
                                        <div className="flex bg-zinc-900 border border-zinc-700 rounded-xl p-1">
                                            <button
                                                type="button"
                                                onClick={() => setFormData(prev => ({ ...prev, type: 'percentage' }))}
                                                className={cn(
                                                    "flex-1 px-3 py-2 rounded-lg text-xs font-bold transition-colors",
                                                    formData.type === 'percentage' ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300"
                                                )}
                                            >Porcentagem (%)</button>
                                            <button
                                                type="button"
                                                onClick={() => setFormData(prev => ({ ...prev, type: 'fixed' }))}
                                                className={cn(
                                                    "flex-1 px-3 py-2 rounded-lg text-xs font-bold transition-colors",
                                                    formData.type === 'fixed' ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300"
                                                )}
                                            >Valor Fixo (R$)</button>
                                        </div>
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
                                                step="0.01"
                                                value={formData.discount}
                                                onChange={e => setFormData({ ...formData, discount: e.target.value })}
                                                placeholder="0.00"
                                                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-sm focus:border-primary outline-none text-white"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-zinc-500 uppercase">Pedido Mínimo (R$)</label>
                                            <input
                                                required
                                                type="number"
                                                step="0.01"
                                                value={formData.minOrder}
                                                onChange={e => setFormData({ ...formData, minOrder: e.target.value })}
                                                placeholder="0.00"
                                                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-zinc-500 uppercase">Limite de Usos</label>
                                            <input
                                                required
                                                type="number"
                                                value={formData.usageLimit}
                                                onChange={e => setFormData({ ...formData, usageLimit: e.target.value })}
                                                placeholder="100"
                                                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-zinc-500 uppercase">Data de Expiração</label>
                                        <input
                                            required
                                            type="date"
                                            value={formData.expiryDate}
                                            onChange={e => setFormData({ ...formData, expiryDate: e.target.value })}
                                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-primary/20 mt-4 flex items-center justify-center gap-2"
                                    >
                                        <Check size={18} /> Salvar Cupom
                                    </button>
                                </form>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}