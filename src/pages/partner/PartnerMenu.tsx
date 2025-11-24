import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Image as ImageIcon, Search, X, Check, Power, Package, Palette, Ruler, Clock, Calendar, MapPin, Users, Bed } from 'lucide-react';
import { formatCurrency, cn } from '../../lib/utils';
import { usePartner, MenuItem, ItemType } from '../../context/PartnerContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function PartnerMenu() {
  const { menuItems, addMenuItem, updateMenuItem, deleteMenuItem, toggleMenuItemStatus } = usePartner();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    type: 'food' as ItemType,
    name: '',
    price: '',
    category: '',
    description: '',
    image: '',
    stock: '',
    colors: '', 
    sizes: '',
    duration: '',
    date: '',
    location: '',
    capacity: '',
    amenities: ''
  });

  const filteredItems = menuItems.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openModal = (item?: MenuItem) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        type: item.type,
        name: item.name,
        price: item.price.toString(),
        category: item.category,
        description: item.description || '',
        image: item.image || '',
        stock: item.stock ? item.stock.toString() : '',
        colors: item.colors ? item.colors.join(', ') : '',
        sizes: item.sizes ? item.sizes.join(', ') : '',
        duration: item.duration || '',
        date: item.date || '',
        location: item.location || '',
        capacity: item.capacity ? item.capacity.toString() : '',
        amenities: item.amenities ? item.amenities.join(', ') : ''
      });
    } else {
      setEditingItem(null);
      setFormData({ 
        type: 'food',
        name: '', price: '', category: '', description: '', image: '', 
        stock: '', colors: '', sizes: '', duration: '', date: '', 
        location: '', capacity: '', amenities: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = parseFloat(formData.price.replace(',', '.'));
    const stockNum = formData.stock ? parseInt(formData.stock) : undefined;
    const capacityNum = formData.capacity ? parseInt(formData.capacity) : undefined;
    
    const colorsArray = formData.colors ? formData.colors.split(',').map(c => c.trim()).filter(c => c) : undefined;
    const sizesArray = formData.sizes ? formData.sizes.split(',').map(s => s.trim()).filter(s => s) : undefined;
    const amenitiesArray = formData.amenities ? formData.amenities.split(',').map(a => a.trim()).filter(a => a) : undefined;
    
    const itemData: any = {
        type: formData.type,
        name: formData.name,
        price: priceNum,
        category: formData.category,
        description: formData.description,
        image: formData.image || null,
    };

    // Adicionar campos baseados no tipo
    if (formData.type === 'product' || formData.type === 'food') {
        itemData.stock = stockNum;
        itemData.colors = colorsArray;
        itemData.sizes = sizesArray;
    }
    if (formData.type === 'service') {
        itemData.duration = formData.duration;
    }
    if (formData.type === 'event') {
        itemData.date = formData.date;
        itemData.location = formData.location;
    }
    if (formData.type === 'accommodation') {
        itemData.capacity = capacityNum;
        itemData.amenities = amenitiesArray;
    }

    if (editingItem) {
      updateMenuItem(editingItem.id, itemData);
    } else {
      addMenuItem({
        ...itemData,
        active: true
      });
    }
    setIsModalOpen(false);
  };

  const getTypeIcon = (type: ItemType) => {
      switch(type) {
          case 'food': return <Package size={14} />;
          case 'product': return <Package size={14} />;
          case 'service': return <Clock size={14} />;
          case 'event': return <Calendar size={14} />;
          case 'accommodation': return <Bed size={14} />;
      }
  };

  const getTypeLabel = (type: ItemType) => {
      switch(type) {
          case 'food': return 'Comida';
          case 'product': return 'Produto';
          case 'service': return 'Serviço';
          case 'event': return 'Evento';
          case 'accommodation': return 'Acomodação';
      }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 min-h-screen pb-24">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
            <h1 className="text-3xl font-bold">Gerenciar Catálogo</h1>
            <p className="text-zinc-400">Adicione produtos, serviços, eventos ou acomodações.</p>
        </div>
        <button 
            onClick={() => openModal()}
            className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-colors shadow-lg shadow-primary/20"
        >
            <Plus size={20} /> Novo Item
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={20} />
        <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar item por nome ou categoria..." 
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-sm focus:border-primary outline-none"
        />
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-zinc-900 border-b border-zinc-800">
                    <tr>
                        <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Item</th>
                        <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Tipo</th>
                        <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Categoria</th>
                        <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Preço</th>
                        <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Detalhes</th>
                        <th className="p-4 font-medium text-zinc-500 text-sm uppercase">Status</th>
                        <th className="p-4 font-medium text-zinc-500 text-sm uppercase text-right">Ações</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                    {filteredItems.length > 0 ? (
                        filteredItems.map((item) => (
                            <tr key={item.id} className="hover:bg-zinc-800/30 transition-colors group">
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-lg bg-zinc-800 flex items-center justify-center overflow-hidden border border-zinc-700 flex-shrink-0">
                                            {item.image ? (
                                                <img src={item.image} className="w-full h-full object-cover" />
                                            ) : (
                                                <ImageIcon size={20} className="text-zinc-600" />
                                            )}
                                        </div>
                                        <div>
                                            <span className="font-bold text-zinc-200 block">{item.name}</span>
                                            <span className="text-xs text-zinc-500 line-clamp-1 max-w-[200px]">{item.description}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4">
                                    <span className="flex items-center gap-1 text-xs font-bold bg-zinc-800 px-2 py-1 rounded text-zinc-400 w-fit">
                                        {getTypeIcon(item.type)} {getTypeLabel(item.type)}
                                    </span>
                                </td>
                                <td className="p-4 text-zinc-400 text-sm">{item.category}</td>
                                <td className="p-4 font-medium text-white">{formatCurrency(item.price)}</td>
                                <td className="p-4 text-zinc-400 text-xs">
                                    {item.type === 'service' && item.duration && `Duração: ${item.duration}`}
                                    {item.type === 'event' && item.date && `Data: ${item.date}`}
                                    {(item.type === 'product' || item.type === 'food') && item.stock && `Estoque: ${item.stock}`}
                                    {item.type === 'accommodation' && item.capacity && `Cap: ${item.capacity} pessoas`}
                                </td>
                                <td className="p-4">
                                    <button 
                                        onClick={() => toggleMenuItemStatus(item.id)}
                                        className={`px-2 py-1 rounded text-xs font-bold flex items-center gap-1 transition-colors ${
                                            item.active 
                                            ? 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20' 
                                            : 'bg-zinc-800 text-zinc-500 hover:bg-zinc-700 hover:text-zinc-300'
                                        }`}
                                    >
                                        <Power size={10} />
                                        {item.active ? 'Ativo' : 'Inativo'}
                                    </button>
                                </td>
                                <td className="p-4 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button 
                                            onClick={() => openModal(item)}
                                            className="p-2 hover:bg-blue-500/10 rounded-lg text-zinc-400 hover:text-blue-500 transition-colors"
                                            title="Editar"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button 
                                            onClick={() => deleteMenuItem(item.id)}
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
                                Nenhum item encontrado.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
      </div>

      {/* Modal de Adicionar/Editar */}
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
                                {editingItem ? 'Editar Item' : 'Novo Item'}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-zinc-800 rounded-full text-zinc-400">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto custom-scrollbar">
                            
                            {/* Seletor de Tipo */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase">Tipo de Item</label>
                                <select 
                                    value={formData.type}
                                    onChange={(e) => setFormData({...formData, type: e.target.value as ItemType})}
                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                    disabled={!!editingItem} // Não permite mudar tipo na edição
                                >
                                    <option value="food">Comida / Bebida</option>
                                    <option value="product">Produto (Shopping)</option>
                                    <option value="service">Serviço (Agendamento)</option>
                                    <option value="event">Evento (Ingresso)</option>
                                    <option value="accommodation">Acomodação (Diária)</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase">Nome</label>
                                <input 
                                    required
                                    type="text" 
                                    value={formData.name}
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                    placeholder="Ex: Pizza, Corte de Cabelo..."
                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase">Preço (R$)</label>
                                    <input 
                                        required
                                        type="number"
                                        step="0.01" 
                                        value={formData.price}
                                        onChange={e => setFormData({...formData, price: e.target.value})}
                                        placeholder="0.00"
                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase">Categoria</label>
                                    <input 
                                        required
                                        type="text" 
                                        value={formData.category}
                                        onChange={e => setFormData({...formData, category: e.target.value})}
                                        placeholder="Ex: Lanches, Beleza..."
                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                    />
                                </div>
                            </div>

                            {/* CAMPOS ESPECÍFICOS POR TIPO */}
                            
                            {/* Shopping / Food */}
                            {(formData.type === 'product' || formData.type === 'food') && (
                                <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 space-y-4 animate-fade-in">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-zinc-500 uppercase">Estoque</label>
                                        <input 
                                            type="number"
                                            value={formData.stock}
                                            onChange={e => setFormData({...formData, stock: e.target.value})}
                                            placeholder="Ilimitado"
                                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                        />
                                    </div>
                                    {formData.type === 'product' && (
                                        <>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2"><Palette size={12} /> Cores</label>
                                                <input 
                                                    type="text" 
                                                    value={formData.colors}
                                                    onChange={e => setFormData({...formData, colors: e.target.value})}
                                                    placeholder="Ex: #FF0000, Azul"
                                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2"><Ruler size={12} /> Tamanhos</label>
                                                <input 
                                                    type="text" 
                                                    value={formData.sizes}
                                                    onChange={e => setFormData({...formData, sizes: e.target.value})}
                                                    placeholder="Ex: P, M, G"
                                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                                />
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}

                            {/* Serviço */}
                            {formData.type === 'service' && (
                                <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 space-y-4 animate-fade-in">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2"><Clock size={12} /> Duração</label>
                                        <input 
                                            type="text" 
                                            value={formData.duration}
                                            onChange={e => setFormData({...formData, duration: e.target.value})}
                                            placeholder="Ex: 30 min, 1h"
                                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Evento */}
                            {formData.type === 'event' && (
                                <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 space-y-4 animate-fade-in">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2"><Calendar size={12} /> Data</label>
                                        <input 
                                            type="text" 
                                            value={formData.date}
                                            onChange={e => setFormData({...formData, date: e.target.value})}
                                            placeholder="DD/MM/AAAA"
                                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2"><MapPin size={12} /> Local</label>
                                        <input 
                                            type="text" 
                                            value={formData.location}
                                            onChange={e => setFormData({...formData, location: e.target.value})}
                                            placeholder="Endereço ou Nome do Local"
                                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Acomodação */}
                            {formData.type === 'accommodation' && (
                                <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 space-y-4 animate-fade-in">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2"><Users size={12} /> Capacidade (Pessoas)</label>
                                        <input 
                                            type="number" 
                                            value={formData.capacity}
                                            onChange={e => setFormData({...formData, capacity: e.target.value})}
                                            placeholder="2"
                                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2"><Check size={12} /> Comodidades</label>
                                        <input 
                                            type="text" 
                                            value={formData.amenities}
                                            onChange={e => setFormData({...formData, amenities: e.target.value})}
                                            placeholder="Ex: Wifi, Piscina, Café"
                                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                        />
                                        <p className="text-[10px] text-zinc-500">Separe por vírgulas</p>
                                    </div>
                                </div>
                            )}

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase">Descrição</label>
                                <textarea 
                                    value={formData.description}
                                    onChange={e => setFormData({...formData, description: e.target.value})}
                                    placeholder="Detalhes do item..."
                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none resize-none h-24 text-white"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase">URL da Imagem</label>
                                <input 
                                    type="text" 
                                    value={formData.image}
                                    onChange={e => setFormData({...formData, image: e.target.value})}
                                    placeholder="https://..."
                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                />
                                {formData.image && (
                                    <div className="w-full h-32 rounded-xl overflow-hidden border border-zinc-800 mt-2">
                                        <img src={formData.image} className="w-full h-full object-cover" alt="Preview" onError={(e) => (e.currentTarget.style.display = 'none')} />
                                    </div>
                                )}
                            </div>

                            <button 
                                type="submit"
                                className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-primary/20 mt-4 flex items-center justify-center gap-2"
                            >
                                <Check size={18} /> Salvar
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
