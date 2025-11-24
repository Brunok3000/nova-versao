import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Leaf, Flame, Clock, Scale, AlertCircle, CheckCircle2, Layers, Percent, DollarSign } from 'lucide-react';
import { categories } from '../data/menu';
import { useMenu } from '../context/MenuContext';
import { Product } from '../types';
import { cn, formatCurrency } from '../lib/utils';

interface AdminProductModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminProductModal({ isOpen, onClose }: AdminProductModalProps) {
  const { addProduct, products } = useMenu();
  const [step, setStep] = useState<'form' | 'success'>('form');
  
  // Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    category: 'hamburgueres',
    isAvailable: true,
    isVegan: false,
    isGlutenFree: false,
    isSpicy: false,
    isPopular: false,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    comboItems: []
  });

  // Estado local para seleção de produtos do combo
  const [selectedProductsForCombo, setSelectedProductsForCombo] = useState<string[]>([]);
  
  // Estado para o desconto
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>('percentage');
  const [discountValue, setDiscountValue] = useState<string>('');

  // Calcula o preço total dos itens selecionados para sugerir no combo
  const suggestedComboPrice = useMemo(() => {
    return selectedProductsForCombo.reduce((total, productId) => {
      const product = products.find(p => p.id === productId);
      return total + (product?.price || 0);
    }, 0);
  }, [selectedProductsForCombo, products]);

  // Efeito para aplicar o desconto automaticamente quando os itens ou o valor do desconto mudam
  useEffect(() => {
    if (formData.category !== 'combos') return;

    let finalPrice = suggestedComboPrice;
    const value = parseFloat(discountValue);

    if (!isNaN(value) && value > 0) {
      if (discountType === 'percentage') {
        // Aplica porcentagem (ex: 10% de desconto)
        const discountAmount = finalPrice * (value / 100);
        finalPrice = finalPrice - discountAmount;
      } else {
        // Aplica valor fixo (ex: R$ 10,00 de desconto)
        finalPrice = finalPrice - value;
      }
    }

    // Garante que não fique negativo
    finalPrice = Math.max(0, finalPrice);

    // Atualiza o preço no formulário
    setFormData(prev => ({ ...prev, price: parseFloat(finalPrice.toFixed(2)) }));
  }, [suggestedComboPrice, discountValue, discountType, formData.category]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (name: keyof Product) => {
    setFormData(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const toggleProductInCombo = (productId: string) => {
    setSelectedProductsForCombo(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      }
      return [...prev, productId];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Se for combo, pega os nomes dos produtos selecionados
    let finalComboItems: string[] = [];
    if (formData.category === 'combos') {
      finalComboItems = selectedProductsForCombo
        .map(id => products.find(p => p.id === id)?.name)
        .filter((name): name is string => !!name);
    }

    const newProduct: Product = {
      id: Date.now().toString(),
      name: formData.name || 'Novo Produto',
      description: formData.description || '',
      price: Number(formData.price) || 0,
      category: formData.category || 'outros',
      image: formData.image || '',
      ingredients: formData.ingredients,
      calories: Number(formData.calories),
      prepTime: Number(formData.prepTime),
      servingSize: Number(formData.servingSize),
      isVegan: formData.isVegan,
      isGlutenFree: formData.isGlutenFree,
      isSpicy: formData.isSpicy,
      isPopular: formData.isPopular,
      isAvailable: formData.isAvailable,
      comboItems: finalComboItems.length > 0 ? finalComboItems : undefined
    };

    addProduct(newProduct);
    setStep('success');
  };

  const resetForm = () => {
    setFormData({
      category: 'hamburgueres',
      isAvailable: true,
      isVegan: false,
      isGlutenFree: false,
      isSpicy: false,
      isPopular: false,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
      comboItems: []
    });
    setSelectedProductsForCombo([]);
    setDiscountValue('');
    setStep('form');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-2xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col"
            >
              {/* Header */}
              <div className="bg-gray-900 px-6 py-4 flex items-center justify-between shrink-0">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Plus className="w-5 h-5 text-orange-500" />
                  {formData.category === 'combos' ? 'Criar Combo' : 'Novo Produto'}
                </h2>
                <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="overflow-y-auto p-6 custom-scrollbar">
                {step === 'success' ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {formData.category === 'combos' ? 'Combo Criado!' : 'Produto Cadastrado!'}
                    </h3>
                    <p className="text-gray-500 mb-8">O item já está disponível no cardápio digital.</p>
                    <button onClick={resetForm} className="bg-gray-900 text-white px-8 py-3 rounded-xl font-medium">
                      Cadastrar Outro
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    
                    {/* Seção 1: Informações Básicas */}
                    <section>
                      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 border-b pb-2">Informações Básicas</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        {/* Seleção de Categoria */}
                        <div className="col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Item</label>
                          <select 
                            name="category" 
                            value={formData.category} 
                            onChange={handleChange} 
                            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none font-medium"
                          >
                            {categories.filter(c => c.id !== 'todos').map(c => (
                              <option key={c.id} value={c.id}>{c.label}</option>
                            ))}
                          </select>
                        </div>

                        <div className="col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
                          <input required name="name" value={formData.name || ''} onChange={handleChange} type="text" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder={formData.category === 'combos' ? "Ex: Combo Família Feliz" : "Ex: X-Bacon Especial"} />
                        </div>
                        
                        {/* Área Específica para Combos */}
                        {formData.category === 'combos' && (
                          <div className="col-span-2 bg-orange-50 p-4 rounded-xl border border-orange-100 space-y-4">
                            <div>
                              <label className="block text-sm font-bold text-orange-800 mb-3 flex items-center gap-2">
                                <Layers className="w-4 h-4" />
                                1. Selecione os itens do Combo
                              </label>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto pr-2 custom-scrollbar bg-white/50 p-2 rounded-lg border border-orange-100">
                                {products.filter(p => p.category !== 'combos').map(product => (
                                  <label key={product.id} className="flex items-center gap-2 p-2 bg-white rounded-lg border border-orange-100 cursor-pointer hover:border-orange-300 transition-colors">
                                    <input 
                                      type="checkbox"
                                      checked={selectedProductsForCombo.includes(product.id)}
                                      onChange={() => toggleProductInCombo(product.id)}
                                      className="rounded text-orange-500 focus:ring-orange-500"
                                    />
                                    <span className="text-sm text-gray-700 truncate">{product.name}</span>
                                    <span className="text-xs text-gray-400 ml-auto">{formatCurrency(product.price)}</span>
                                  </label>
                                ))}
                              </div>
                              <div className="mt-2 text-sm text-orange-700 flex justify-between font-medium px-1">
                                <span>Soma dos itens:</span>
                                <span>{formatCurrency(suggestedComboPrice)}</span>
                              </div>
                            </div>

                            <div className="pt-2 border-t border-orange-200">
                              <label className="block text-sm font-bold text-orange-800 mb-3 flex items-center gap-2">
                                <Percent className="w-4 h-4" />
                                2. Aplicar Desconto (Opcional)
                              </label>
                              <div className="flex gap-3">
                                <div className="flex-1">
                                  <div className="relative">
                                    <input 
                                      type="number" 
                                      value={discountValue}
                                      onChange={(e) => setDiscountValue(e.target.value)}
                                      placeholder="0"
                                      className="w-full pl-4 pr-10 py-2 bg-white border border-orange-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                                    />
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-orange-400">
                                      {discountType === 'percentage' ? <Percent className="w-4 h-4" /> : <DollarSign className="w-4 h-4" />}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex bg-white rounded-lg border border-orange-200 p-1">
                                  <button
                                    type="button"
                                    onClick={() => setDiscountType('percentage')}
                                    className={cn(
                                      "px-3 py-1 rounded-md text-sm font-medium transition-colors",
                                      discountType === 'percentage' ? "bg-orange-100 text-orange-700" : "text-gray-500 hover:bg-gray-50"
                                    )}
                                  >
                                    %
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setDiscountType('fixed')}
                                    className={cn(
                                      "px-3 py-1 rounded-md text-sm font-medium transition-colors",
                                      discountType === 'fixed' ? "bg-orange-100 text-orange-700" : "text-gray-500 hover:bg-gray-50"
                                    )}
                                  >
                                    R$
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Preço Final (R$)</label>
                          <input 
                            required 
                            name="price" 
                            value={formData.price || ''} 
                            onChange={handleChange} 
                            type="number" 
                            step="0.01" 
                            className={cn(
                              "w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-colors",
                              formData.category === 'combos' && discountValue ? "bg-green-50 border-green-200 text-green-800 font-bold" : ""
                            )}
                            placeholder="0.00" 
                          />
                          {formData.category === 'combos' && suggestedComboPrice > 0 && Number(formData.price) < suggestedComboPrice && (
                             <span className="text-xs text-green-600 font-medium mt-1 flex items-center gap-1 animate-in slide-in-from-top-1">
                               <CheckCircle2 className="w-3 h-3" />
                               Economia de {formatCurrency(suggestedComboPrice - Number(formData.price))}
                             </span>
                          )}
                        </div>

                        <div className="col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                          <textarea required name="description" value={formData.description || ''} onChange={handleChange} rows={2} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none resize-none" placeholder="Descrição do item..." />
                        </div>

                        <div className="col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">URL da Imagem</label>
                          <div className="flex gap-2">
                            <input required name="image" value={formData.image || ''} onChange={handleChange} type="url" className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="https://..." />
                            <div className="w-10 h-10 rounded-lg bg-gray-100 border border-gray-200 overflow-hidden shrink-0">
                              {formData.image && <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />}
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>

                    {/* Seção 2: Detalhes Técnicos */}
                    <section>
                      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 border-b pb-2">Detalhes & Nutrição</h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> Tempo (min)
                          </label>
                          <input name="prepTime" value={formData.prepTime || ''} onChange={handleChange} type="number" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Ex: 20" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                            <Scale className="w-3 h-3" /> Calorias (kcal)
                          </label>
                          <input name="calories" value={formData.calories || ''} onChange={handleChange} type="number" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Ex: 450" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Serve (pessoas)</label>
                          <input name="servingSize" value={formData.servingSize || ''} onChange={handleChange} type="number" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="Ex: 1" />
                        </div>
                        
                        {formData.category !== 'combos' && (
                          <div className="col-span-3">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Lista de Ingredientes</label>
                            <textarea name="ingredients" value={formData.ingredients || ''} onChange={handleChange} rows={2} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none resize-none" placeholder="Farinha, ovos, leite..." />
                          </div>
                        )}
                      </div>
                    </section>

                    {/* Seção 3: Marcadores */}
                    <section>
                      <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 border-b pb-2">Marcadores & Tags</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        <button type="button" onClick={() => handleCheckbox('isVegan')} className={cn("flex items-center gap-2 px-4 py-3 rounded-xl border transition-all", formData.isVegan ? "bg-green-50 border-green-500 text-green-700" : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100")}>
                          <Leaf className="w-4 h-4" />
                          <span className="text-sm font-medium">Vegano</span>
                        </button>
                        
                        <button type="button" onClick={() => handleCheckbox('isSpicy')} className={cn("flex items-center gap-2 px-4 py-3 rounded-xl border transition-all", formData.isSpicy ? "bg-red-50 border-red-500 text-red-700" : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100")}>
                          <Flame className="w-4 h-4" />
                          <span className="text-sm font-medium">Picante</span>
                        </button>

                        <button type="button" onClick={() => handleCheckbox('isGlutenFree')} className={cn("flex items-center gap-2 px-4 py-3 rounded-xl border transition-all", formData.isGlutenFree ? "bg-amber-50 border-amber-500 text-amber-700" : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100")}>
                          <AlertCircle className="w-4 h-4" />
                          <span className="text-sm font-medium">Sem Glúten</span>
                        </button>

                        <button type="button" onClick={() => handleCheckbox('isPopular')} className={cn("flex items-center gap-2 px-4 py-3 rounded-xl border transition-all", formData.isPopular ? "bg-purple-50 border-purple-500 text-purple-700" : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100")}>
                          <CheckCircle2 className="w-4 h-4" />
                          <span className="text-sm font-medium">Destaque</span>
                        </button>
                      </div>
                    </section>

                    <div className="pt-4 border-t border-gray-100">
                      <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                        <Plus className="w-5 h-5" />
                        {formData.category === 'combos' ? 'Criar Combo' : 'Adicionar ao Cardápio'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
