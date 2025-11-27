import React, { useState, useMemo, useEffect } from 'react';
import { Plus, Edit2, Trash2, Image as ImageIcon, Search, X, Check, Power, Package, Palette, Ruler, Clock, Calendar, MapPin, Users, Bed, Layers, Percent, DollarSign, Info } from 'lucide-react';
import { formatCurrency, cn } from '@lib/utils';
import { usePartner, MenuItem, ItemType } from '@contexts/PartnerContext';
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
        amenities: '',
        ingredients: '',
        calories: '',
        prepTime: '',
        servingSize: '',
        isVegan: false,
        isGlutenFree: false,
        isSpicy: false,
        isPopular: false,
    });

    // Estados específicos para combos
    const [selectedComboItems, setSelectedComboItems] = useState<number[]>([]);
    const [comboDiscountType, setComboDiscountType] = useState<'percentage' | 'fixed'>('percentage');
    const [comboDiscountValue, setComboDiscountValue] = useState('');

    // Resetar estados do formulário e combo ao abrir/fechar modal
    useEffect(() => {
        if (!isModalOpen) {
            setFormData({
                type: 'food', name: '', price: '', category: '', description: '', image: '',
                stock: '', colors: '', sizes: '', duration: '', date: '', location: '',
                capacity: '', amenities: '', ingredients: '', calories: '', prepTime: '',
                servingSize: '', isVegan: false, isGlutenFree: false, isSpicy: false, isPopular: false,
            });
            setSelectedComboItems([]);
            setComboDiscountType('percentage');
            setComboDiscountValue('');
        }
    }, [isModalOpen]);

    // Preencher formulário ao editar
    useEffect(() => {
        if (editingItem) {
            setFormData({
                type: editingItem.type,
                name: editingItem.name,
                price: editingItem.price.toString(),
                category: editingItem.category,
                description: editingItem.description || '',
                image: editingItem.image || '',
                stock: editingItem.stock ? editingItem.stock.toString() : '',
                colors: editingItem.colors ? editingItem.colors.join(', ') : '',
                sizes: editingItem.sizes ? editingItem.sizes.join(', ') : '',
                duration: editingItem.duration || '',
                date: editingItem.date || '',
                location: editingItem.location || '',
                capacity: editingItem.capacity ? editingItem.capacity.toString() : '',
                amenities: editingItem.amenities ? editingItem.amenities.join(', ') : '',
                ingredients: editingItem.ingredients || '',
                calories: editingItem.calories ? editingItem.calories.toString() : '',
                prepTime: editingItem.prepTime ? editingItem.prepTime.toString() : '',
                servingSize: editingItem.servingSize ? editingItem.servingSize.toString() : '',
                isVegan: editingItem.isVegan || false,
                isGlutenFree: editingItem.isGlutenFree || false,
                isSpicy: editingItem.isSpicy || false,
                isPopular: editingItem.isPopular || false,
            });
            if (editingItem.type === 'combo' && editingItem.comboItems) {
                const ids = editingItem.comboItems.map(comboName => menuItems.find(item => item.name === comboName)?.id).filter((id): id is number => id !== undefined);
                setSelectedComboItems(ids);
                // Calcular o desconto aplicado para preencher os campos de desconto
                const sumOfComboItems = ids.reduce((sum, id) => sum + (menuItems.find(item => item.id === id)?.price || 0), 0);
                const actualPrice = editingItem.price;
                if (sumOfComboItems > 0 && actualPrice < sumOfComboItems) {
                    const diff = sumOfComboItems - actualPrice;
                    if (diff / sumOfComboItems * 100 === Math.round(diff / sumOfComboItems * 100)) { // Se for porcentagem exata
                        setComboDiscountType('percentage');
                        setComboDiscountValue(((diff / sumOfComboItems) * 100).toFixed(0));
                    } else { // Senão, assume valor fixo
                        setComboDiscountType('fixed');
                        setComboDiscountValue(diff.toFixed(2));
                    }
                }
            }
        }
    }, [editingItem, menuItems]);

    const filteredItems = menuItems.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const openModal = (item?: MenuItem) => {
        setEditingItem(item || null);
        setIsModalOpen(true);
    };

    // Calcula o preço sugerido para combos
    const suggestedComboPrice = useMemo(() => {
        return selectedComboItems.reduce((sum, id) => sum + (menuItems.find(item => item.id === id)?.price || 0), 0);
    }, [selectedComboItems, menuItems]);

    // Atualiza o preço do combo no formulário com base nos itens e desconto
    useEffect(() => {
        if (formData.type !== 'combo') return;

        let calculatedPrice = suggestedComboPrice;
        const discountVal = parseFloat(comboDiscountValue.replace(',', '.'));

        if (!isNaN(discountVal) && discountVal > 0) {
            if (comboDiscountType === 'percentage') {
                calculatedPrice -= calculatedPrice * (discountVal / 100);
            } else {
                calculatedPrice -= discountVal;
            }
        }
        setFormData(prev => ({ ...prev, price: Math.max(0, calculatedPrice).toFixed(2) }));
    }, [selectedComboItems, comboDiscountValue, comboDiscountType, formData.type, suggestedComboPrice]);


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const priceNum = parseFloat(formData.price.replace(',', '.'));
        const stockNum = formData.stock ? parseInt(formData.stock) : undefined;
        const capacityNum = formData.capacity ? parseInt(formData.capacity) : undefined;
        const caloriesNum = formData.calories ? parseInt(formData.calories) : undefined;
        const prepTimeNum = formData.prepTime ? parseInt(formData.prepTime) : undefined;
        const servingSizeNum = formData.servingSize ? parseInt(formData.servingSize) : undefined;

        const colorsArray = formData.colors ? formData.colors.split(',').map(c => c.trim()).filter(c => c) : undefined;
        const sizesArray = formData.sizes ? formData.sizes.split(',').map(s => s.trim()).filter(s => s) : undefined;
        const amenitiesArray = formData.amenities ? formData.amenities.split(',').map(a => a.trim()).filter(a => a) : undefined;

        const itemData: Omit<MenuItem, 'id' | 'active'> & { active: boolean } = {
            type: formData.type,
            name: formData.name,
            price: priceNum,
            category: formData.category,
            description: formData.description || undefined,
            image: formData.image || null,
            active: true, // Novos itens são ativos por padrão
        };

        // Adicionar campos baseados no tipo
        if (formData.type === 'food' || formData.type === 'product') {
            itemData.stock = stockNum;
            itemData.colors = colorsArray;
            itemData.sizes = sizesArray;
            itemData.ingredients = formData.ingredients || undefined;
            itemData.calories = caloriesNum;
            itemData.prepTime = prepTimeNum;
            itemData.servingSize = servingSizeNum;
            itemData.isVegan = formData.isVegan;
            itemData.isGlutenFree = formData.isGlutenFree;
            itemData.isSpicy = formData.isSpicy;
            itemData.isPopular = formData.isPopular;
        }
        if (formData.type === 'combo') {
            itemData.comboItems = selectedComboItems.map(id => menuItems.find(item => item.id === id)?.name).filter((name): name is string => name !== undefined);
            itemData.isPopular = formData.isPopular;
        }
        if (formData.type === 'service') {
            itemData.duration = formData.duration || undefined;
        }
        if (formData.type === 'event') {
            itemData.date = formData.date || undefined;
            itemData.location = formData.location || undefined;
        }
        if (formData.type === 'accommodation') {
            itemData.capacity = capacityNum;
            itemData.amenities = amenitiesArray;
        }

        if (editingItem) {
            updateMenuItem(editingItem.id, itemData);
        } else {
            addMenuItem(itemData);
        }
        setIsModalOpen(false);
    };

    const getTypeIcon = (type: ItemType) => {
        switch (type) {
            case 'food': return <Package size={14} />;
            case 'product': return <Package size={14} />;
            case 'service': return <Clock size={14} />;
            case 'event': return <Calendar size={14} />;
            case 'accommodation': return <Bed size={14} />;
            case 'combo': return <Layers size={14} />;
        }
    };

    const getTypeLabel = (type: ItemType) => {
        switch (type) {
            case 'food': return 'Comida';
            case 'product': return 'Produto';
            case 'service': return 'Serviço';
            case 'event': return 'Evento';
            case 'accommodation': return 'Acomodação';
            case 'combo': return 'Combo';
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
                                            {item.type === 'combo' && item.comboItems && `Itens: ${item.comboItems.length}`}
                                        </td>
                                        <td className="p-4">
                                            <button
                                                onClick={() => toggleMenuItemStatus(item.id)}
                                                className={`px-2 py-1 rounded text-xs font-bold flex items-center gap-1 transition-colors ${item.active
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
                                            onChange={(e) => setFormData({ ...formData, type: e.target.value as ItemType })}
                                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                            disabled={!!editingItem} // Não permite mudar tipo na edição
                                        >
                                            <option value="food">Comida / Bebida</option>
                                            <option value="product">Produto (Shopping)</option>
                                            <option value="service">Serviço (Agendamento)</option>
                                            <option value="event">Evento (Ingresso)</option>
                                            <option value="accommodation">Acomodação (Diária)</option>
                                            <option value="combo">Combo</option>
                                        </select>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-zinc-500 uppercase">Nome</label>
                                        <input
                                            required
                                            type="text"
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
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
                                                onChange={e => setFormData({ ...formData, price: e.target.value })}
                                                placeholder="0.00"
                                                className={cn(
                                                    "w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white",
                                                    formData.type === 'combo' && parseFloat(formData.price) < suggestedComboPrice && "bg-emerald-900/20 border-emerald-700 text-emerald-300"
                                                )}
                                            />
                                            {formData.type === 'combo' && suggestedComboPrice > 0 && parseFloat(formData.price) < suggestedComboPrice && (
                                                <p className="text-xs text-emerald-500 mt-1 flex items-center gap-1">
                                                    <Info size={12} /> Economia de {formatCurrency(suggestedComboPrice - parseFloat(formData.price))}
                                                </p>
                                            )}
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-zinc-500 uppercase">Categoria</label>
                                            <select
                                                required
                                                value={formData.category}
                                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                                                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                            >
                                                <option value="">Selecione...</option>

                                                {/* Categorias para Food - EXPANDIDAS (30 opções) */}
                                                {formData.type === 'food' && (
                                                    <>
                                                        <option value="Açaí e Sorvetes">Açaí e Sorvetes</option>
                                                        <option value="Árabe">Árabe</option>
                                                        <option value="Bebidas">Bebidas</option>
                                                        <option value="Bebidas Alcoólicas">Bebidas Alcoólicas</option>
                                                        <option value="Brasileira">Brasileira</option>
                                                        <option value="Café da Manhã">Café da Manhã</option>
                                                        <option value="Cafeteria">Cafeteria</option>
                                                        <option value="Carnes">Carnes</option>
                                                        <option value="Chinesa">Chinesa</option>
                                                        <option value="Doces e Bolos">Doces e Bolos</option>
                                                        <option value="Frutos do Mar">Frutos do Mar</option>
                                                        <option value="Hambúrgueres">Hambúrgueres</option>
                                                        <option value="Italiana">Italiana</option>
                                                        <option value="Japonesa">Japonesa</option>
                                                        <option value="Lanches">Lanches</option>
                                                        <option value="Marmitas">Marmitas</option>
                                                        <option value="Massas">Massas</option>
                                                        <option value="Mexicana">Mexicana</option>
                                                        <option value="Natural e Saudável">Natural e Saudável</option>
                                                        <option value="Padaria">Padaria</option>
                                                        <option value="Pastelaria">Pastelaria</option>
                                                        <option value="Petiscos">Petiscos</option>
                                                        <option value="Pizza">Pizza</option>
                                                        <option value="Saladas">Saladas</option>
                                                        <option value="Sanduíches">Sanduíches</option>
                                                        <option value="Sobremesas">Sobremesas</option>
                                                        <option value="Sopas">Sopas</option>
                                                        <option value="Sucos e Vitaminas">Sucos e Vitaminas</option>
                                                        <option value="Vegana">Vegana</option>
                                                        <option value="Vegetariana">Vegetariana</option>
                                                    </>
                                                )}

                                                {/* Categorias para Product - EXPANDIDAS (35 opções) */}
                                                {formData.type === 'product' && (
                                                    <>
                                                        <option value="Acessórios">Acessórios</option>
                                                        <option value="Alimentos e Bebidas">Alimentos e Bebidas</option>
                                                        <option value="Arte e Artesanato">Arte e Artesanato</option>
                                                        <option value="Automotivo">Automotivo</option>
                                                        <option value="Bebê e Infantil">Bebê e Infantil</option>
                                                        <option value="Beleza e Cuidados Pessoais">Beleza e Cuidados Pessoais</option>
                                                        <option value="Bijuterias">Bijuterias</option>
                                                        <option value="Bolsas e Mochilas">Bolsas e Mochilas</option>
                                                        <option value="Brinquedos">Brinquedos</option>
                                                        <option value="Calçados Femininos">Calçados Femininos</option>
                                                        <option value="Calçados Masculinos">Calçados Masculinos</option>
                                                        <option value="Câmeras e Foto">Câmeras e Foto</option>
                                                        <option value="Casa e Decoração">Casa e Decoração</option>
                                                        <option value="Celulares e Telefones">Celulares e Telefones</option>
                                                        <option value="Computadores">Computadores</option>
                                                        <option value="Eletrodomésticos">Eletrodomésticos</option>
                                                        <option value="Eletrônicos">Eletrônicos</option>
                                                        <option value="Esportes e Fitness">Esportes e Fitness</option>
                                                        <option value="Ferramentas">Ferramentas</option>
                                                        <option value="Filmes e Música">Filmes e Música</option>
                                                        <option value="Games e Consoles">Games e Consoles</option>
                                                        <option value="Informática">Informática</option>
                                                        <option value="Instrumentos Musicais">Instrumentos Musicais</option>
                                                        <option value="Jardim e Ar Livre">Jardim e Ar Livre</option>
                                                        <option value="Joias e Relógios">Joias e Relógios</option>
                                                        <option value="Livros">Livros</option>
                                                        <option value="Moda Feminina">Moda Feminina</option>
                                                        <option value="Moda Masculina">Moda Masculina</option>
                                                        <option value="PCs e Notebooks">PCs e Notebooks</option>
                                                        <option value="Pet Shop">Pet Shop</option>
                                                        <option value="Papelaria e Escritório">Papelaria e Escritório</option>
                                                        <option value="Saúde">Saúde</option>
                                                        <option value="Smartphones e Acessórios">Smartphones e Acessórios</option>
                                                        <option value="TVs e Vídeo">TVs e Vídeo</option>
                                                        <option value="Óculos e Acessórios">Óculos e Acessórios</option>
                                                    </>
                                                )}

                                                {/* Categorias para Service - EXPANDIDAS (25 opções) */}
                                                {formData.type === 'service' && (
                                                    <>
                                                        <option value="Barbearia">Barbearia</option>
                                                        <option value="Bronzeamento">Bronzeamento</option>
                                                        <option value="Consultoria">Consultoria</option>
                                                        <option value="Depilação">Depilação</option>
                                                        <option value="Design de Sobrancelhas">Design de Sobrancelhas</option>
                                                        <option value="Drenagem Linfática">Drenagem Linfática</option>
                                                        <option value="Escova">Escova</option>
                                                        <option value="Estética Corporal">Estética Corporal</option>
                                                        <option value="Estética Facial">Estética Facial</option>
                                                        <option value="Limpeza de Pele">Limpeza de Pele</option>
                                                        <option value="Manicure e Pedicure">Manicure e Pedicure</option>
                                                        <option value="Maquiagem">Maquiagem</option>
                                                        <option value="Massagem">Massagem</option>
                                                        <option value="Mecânica">Mecânica</option>
                                                        <option value="Micropigmentação">Micropigmentação</option>
                                                        <option value="Personal Trainer">Personal Trainer</option>
                                                        <option value="Pilates">Pilates</option>
                                                        <option value="Podologia">Podologia</option>
                                                        <option value="Reparos Domésticos">Reparos Domésticos</option>
                                                        <option value="Saúde e Bem-estar">Saúde e Bem-estar</option>
                                                        <option value="Spa">Spa</option>
                                                        <option value="Tatuagem e Piercing">Tatuagem e Piercing</option>
                                                        <option value="Terapias">Terapias</option>
                                                        <option value="Tratamento Capilar">Tratamento Capilar</option>
                                                        <option value="Yoga">Yoga</option>
                                                    </>
                                                )}

                                                {/* Categorias para Event - EXPANDIDAS (20 opções) */}
                                                {formData.type === 'event' && (
                                                    <>
                                                        <option value="Balada e Festas">Balada e Festas</option>
                                                        <option value="Cinema">Cinema</option>
                                                        <option value="Conferências">Conferências</option>
                                                        <option value="Congressos">Congressos</option>
                                                        <option value="Cursos Presenciais">Cursos Presenciais</option>
                                                        <option value="Esportes">Esportes</option>
                                                        <option value="Exposições">Exposições</option>
                                                        <option value="Feiras">Feiras</option>
                                                        <option value="Festivais">Festivais</option>
                                                        <option value="Gastronomia">Gastronomia</option>
                                                        <option value="Humor">Humor</option>
                                                        <option value="Infantil">Infantil</option>
                                                        <option value="Meetups">Meetups</option>
                                                        <option value="Música">Música</option>
                                                        <option value="Networking">Networking</option>
                                                        <option value="Palestras">Palestras</option>
                                                        <option value="Shows">Shows</option>
                                                        <option value="Teatro">Teatro</option>
                                                        <option value="Workshops">Workshops</option>
                                                        <option value="Outros Eventos">Outros Eventos</option>
                                                    </>
                                                )}

                                                {/* Categorias para Accommodation - EXPANDIDAS (15 opções) */}
                                                {formData.type === 'accommodation' && (
                                                    <>
                                                        <option value="Apartamento">Apartamento</option>
                                                        <option value="Bangalô">Bangalô</option>
                                                        <option value="Casa">Casa</option>
                                                        <option value="Chalé">Chalé</option>
                                                        <option value="Cobertura">Cobertura</option>
                                                        <option value="Flat">Flat</option>
                                                        <option value="Loft">Loft</option>
                                                        <option value="Quarto Compartilhado">Quarto Compartilhado</option>
                                                        <option value="Quarto Deluxe">Quarto Deluxe</option>
                                                        <option value="Quarto Duplo">Quarto Duplo</option>
                                                        <option value="Quarto Individual">Quarto Individual</option>
                                                        <option value="Quarto Standard">Quarto Standard</option>
                                                        <option value="Quarto Triplo">Quarto Triplo</option>
                                                        <option value="Suíte Master">Suíte Master</option>
                                                        <option value="Suíte Premium">Suíte Premium</option>
                                                    </>
                                                )}

                                                {/* Categorias para Combo - EXPANDIDAS (8 opções) */}
                                                {formData.type === 'combo' && (
                                                    <>
                                                        <option value="Combos">Combos</option>
                                                        <option value="Kits">Kits</option>
                                                        <option value="Ofertas Especiais">Ofertas Especiais</option>
                                                        <option value="Pacotes">Pacotes</option>
                                                        <option value="Pacotes Família">Pacotes Família</option>
                                                        <option value="Promoções">Promoções</option>
                                                        <option value="Promoções Relâmpago">Promoções Relâmpago</option>
                                                        <option value="Super Combos">Super Combos</option>
                                                    </>
                                                )}
                                            </select>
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
                                                    onChange={e => setFormData({ ...formData, stock: e.target.value })}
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
                                                            onChange={e => setFormData({ ...formData, colors: e.target.value })}
                                                            placeholder="Ex: #FF0000, Azul"
                                                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                                        />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2"><Ruler size={12} /> Tamanhos</label>
                                                        <input
                                                            type="text"
                                                            value={formData.sizes}
                                                            onChange={e => setFormData({ ...formData, sizes: e.target.value })}
                                                            placeholder="Ex: P, M, G"
                                                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                                        />
                                                    </div>
                                                </>
                                            )}
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase">Ingredientes</label>
                                                <textarea
                                                    value={formData.ingredients}
                                                    onChange={e => setFormData({ ...formData, ingredients: e.target.value })}
                                                    placeholder="Lista de ingredientes separados por vírgula"
                                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none resize-none h-20 text-white"
                                                />
                                            </div>
                                            <div className="grid grid-cols-3 gap-4">
                                                <div className="space-y-2">
                                                    <label className="text-xs font-bold text-zinc-500 uppercase">Calorias</label>
                                                    <input
                                                        type="number"
                                                        value={formData.calories}
                                                        onChange={e => setFormData({ ...formData, calories: e.target.value })}
                                                        placeholder="kcal"
                                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-xs font-bold text-zinc-500 uppercase">Preparo (min)</label>
                                                    <input
                                                        type="number"
                                                        value={formData.prepTime}
                                                        onChange={e => setFormData({ ...formData, prepTime: e.target.value })}
                                                        placeholder="min"
                                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-xs font-bold text-zinc-500 uppercase">Serve (pessoas)</label>
                                                    <input
                                                        type="number"
                                                        value={formData.servingSize}
                                                        onChange={e => setFormData({ ...formData, servingSize: e.target.value })}
                                                        placeholder="1"
                                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                                    />
                                                </div>
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <label className="flex items-center gap-2 text-sm text-zinc-300">
                                                    <input type="checkbox" checked={formData.isVegan} onChange={() => setFormData(prev => ({ ...prev, isVegan: !prev.isVegan }))} className="w-4 h-4 rounded bg-zinc-800 border-zinc-700 text-primary focus:ring-primary" />
                                                    Vegano
                                                </label>
                                                <label className="flex items-center gap-2 text-sm text-zinc-300">
                                                    <input type="checkbox" checked={formData.isGlutenFree} onChange={() => setFormData(prev => ({ ...prev, isGlutenFree: !prev.isGlutenFree }))} className="w-4 h-4 rounded bg-zinc-800 border-zinc-700 text-primary focus:ring-primary" />
                                                    Sem Glúten
                                                </label>
                                                <label className="flex items-center gap-2 text-sm text-zinc-300">
                                                    <input type="checkbox" checked={formData.isSpicy} onChange={() => setFormData(prev => ({ ...prev, isSpicy: !prev.isSpicy }))} className="w-4 h-4 rounded bg-zinc-800 border-zinc-700 text-primary focus:ring-primary" />
                                                    Picante
                                                </label>
                                                <label className="flex items-center gap-2 text-sm text-zinc-300">
                                                    <input type="checkbox" checked={formData.isPopular} onChange={() => setFormData(prev => ({ ...prev, isPopular: !prev.isPopular }))} className="w-4 h-4 rounded bg-zinc-800 border-zinc-700 text-primary focus:ring-primary" />
                                                    Popular
                                                </label>
                                            </div>
                                        </div>
                                    )}

                                    {/* Combo */}
                                    {formData.type === 'combo' && (
                                        <div className="p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 space-y-4 animate-fade-in">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2"><Layers size={12} /> Itens do Combo</label>
                                                <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto custom-scrollbar bg-zinc-900 border border-zinc-700 rounded-xl p-3">
                                                    {menuItems.filter(item => item.type !== 'combo').map(item => (
                                                        <label key={item.id} className="flex items-center gap-3 text-sm text-zinc-300 cursor-pointer hover:bg-zinc-800 p-2 rounded-lg transition-colors">
                                                            <input
                                                                type="checkbox"
                                                                checked={selectedComboItems.includes(item.id)}
                                                                onChange={() => {
                                                                    setSelectedComboItems(prev =>
                                                                        prev.includes(item.id)
                                                                            ? prev.filter(id => id !== item.id)
                                                                            : [...prev, item.id]
                                                                    );
                                                                }}
                                                                className="w-4 h-4 rounded bg-zinc-800 border-zinc-700 text-primary focus:ring-primary"
                                                            />
                                                            <span className="flex-1">{item.name}</span>
                                                            <span className="text-xs text-zinc-500">{formatCurrency(item.price)}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                                <p className="text-xs text-zinc-500 mt-1">Soma dos itens: <strong className="text-white">{formatCurrency(suggestedComboPrice)}</strong></p>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2"><Percent size={12} /> Desconto (Opcional)</label>
                                                <div className="flex gap-2">
                                                    <div className="relative flex-1">
                                                        {comboDiscountType === 'percentage' ? (
                                                            <Percent className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                                                        ) : (
                                                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                                                        )}
                                                        <input
                                                            type="number"
                                                            step="0.01"
                                                            value={comboDiscountValue}
                                                            onChange={e => setComboDiscountValue(e.target.value)}
                                                            placeholder="0"
                                                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-sm focus:border-primary outline-none text-white"
                                                        />
                                                    </div>
                                                    <div className="flex bg-zinc-900 border border-zinc-700 rounded-xl p-1">
                                                        <button
                                                            type="button"
                                                            onClick={() => setComboDiscountType('percentage')}
                                                            className={cn(
                                                                "px-3 py-2 rounded-lg text-xs font-bold transition-colors",
                                                                comboDiscountType === 'percentage' ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300"
                                                            )}
                                                        >%</button>
                                                        <button
                                                            type="button"
                                                            onClick={() => setComboDiscountType('fixed')}
                                                            className={cn(
                                                                "px-3 py-2 rounded-lg text-xs font-bold transition-colors",
                                                                comboDiscountType === 'fixed' ? "bg-zinc-800 text-white" : "text-zinc-500 hover:text-zinc-300"
                                                            )}
                                                        >R$</button>
                                                    </div>
                                                </div>
                                            </div>
                                            <label className="flex items-center gap-2 text-sm text-zinc-300">
                                                <input type="checkbox" checked={formData.isPopular} onChange={() => setFormData(prev => ({ ...prev, isPopular: !prev.isPopular }))} className="w-4 h-4 rounded bg-zinc-800 border-zinc-700 text-primary focus:ring-primary" />
                                                Popular
                                            </label>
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
                                                    onChange={e => setFormData({ ...formData, duration: e.target.value })}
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
                                                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                                                    placeholder="DD/MM/AAAA"
                                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2"><MapPin size={12} /> Local</label>
                                                <input
                                                    type="text"
                                                    value={formData.location}
                                                    onChange={e => setFormData({ ...formData, location: e.target.value })}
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
                                                    onChange={e => setFormData({ ...formData, capacity: e.target.value })}
                                                    placeholder="2"
                                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase flex items-center gap-2"><Check size={12} /> Comodidades</label>
                                                <input
                                                    type="text"
                                                    value={formData.amenities}
                                                    onChange={e => setFormData({ ...formData, amenities: e.target.value })}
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
                                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                                            placeholder="Detalhes do item..."
                                            className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none resize-none h-24 text-white"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-zinc-500 uppercase">URL da Imagem</label>
                                        <input
                                            type="text"
                                            value={formData.image}
                                            onChange={e => setFormData({ ...formData, image: e.target.value })}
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