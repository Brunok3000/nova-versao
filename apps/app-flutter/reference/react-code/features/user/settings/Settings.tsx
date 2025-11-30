import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    User, Bell, Lock, CreditCard, HelpCircle, LogOut, ChevronRight,
    Moon, Users, Plus, Check, Shield, Key, CreditCard as CardIcon, Mail, X,
    MapPin, Globe, Store, Clock, DollarSign, Landmark, Power
} from 'lucide-react';
import { useToast } from '@contexts/ToastContext';
import { useApp } from '@contexts/AppContext';
import { cn } from '@lib/utils';

export default function Settings() {
    const navigate = useNavigate();
    const { addToast } = useToast();
    const { currentUser, updateUserProfile, logout } = useApp(); // Importar logout

    const isPartner = currentUser.accountType === 'partner';

    // Modals State
    const [activeModal, setActiveModal] = useState<string | null>(null);

    // Partner Settings Tabs
    const [partnerTab, setPartnerTab] = useState<'general' | 'payments' | 'banking'>('general');

    // Form States
    const [personalData, setPersonalData] = useState({
        name: currentUser.name,
        handle: currentUser.handle,
        bio: currentUser.bio || '',
        location: currentUser.location || '',
        website: currentUser.website || ''
    });

    // Partner Business Data State (Expandido)
    const [businessData, setBusinessData] = useState({
        // Geral
        storeName: currentUser.name,
        
        // Tipo de Estabelecimento
        primaryActivity: 'restaurante',
        secondaryActivity: '',
        tertiaryActivity: '',
        
        // Serviços Disponíveis (até 5)
        availableServices: ['reserva-mesa'],
        
        // Horário de Funcionamento
        openingHours: '18:00 - 23:00',
        isOpen: true,

        // Pagamentos Aceitos (Booleans)
        acceptsCredit: true,
        acceptsDebit: true,
        acceptsPix: true,
        acceptsCash: true,
        acceptsVoucher: false,

        // Dados Bancários
        bankName: '',
        agency: '',
        accountNumber: '',
        pixKey: ''
    });

    const SETTINGS_GROUPS = [
        {
            title: 'Conta',
            items: [
                { icon: User, label: 'Dados Pessoais', action: 'personal_data' },
                // Item extra para parceiros
                ...(isPartner ? [{ icon: Store, label: 'Configurações da Loja', action: 'business_data' }] : []),
                { icon: Users, label: 'Trocar Conta', action: 'switch_account' },
                { icon: Lock, label: 'Segurança e Senha', action: 'security' },
                { icon: CreditCard, label: 'Meus Cartões (Compra)', action: 'payments' },
            ]
        },
        {
            title: 'Preferências',
            items: [
                { icon: Bell, label: 'Notificações', path: '/notifications' },
                { icon: Moon, label: 'Aparência', value: 'Escuro', action: 'theme' },
            ]
        },
        {
            title: 'Suporte',
            items: [
                { icon: HelpCircle, label: 'Ajuda e Suporte', action: 'help' },
                { icon: LogOut, label: 'Sair da Conta', danger: true, action: 'logout' },
            ]
        }
    ];

    // Categorias de Estabelecimentos
    const ESTABLISHMENT_CATEGORIES = [
        'Restaurante',
        'Pizzaria',
        'Hotel',
        'Loja Online',
        'Serviços Gerais',
        'Agência de Viagens',
        'Casa de Eventos',
        'Spa e Beleza',
        'Academia',
        'Clínica Médica',
        'Outro'
    ];

    // Lista completa de serviços para dropdown
    const ALL_SERVICES_LIST = [
        { id: 'reserva-mesa', label: 'Reserva de Mesa' },
        { id: 'delivery', label: 'Delivery' },
        { id: 'venda-ingressos', label: 'Venda de Ingressos' },
        { id: 'agendamento', label: 'Agendamento de Serviços' },
        { id: 'reserva-quartos', label: 'Reserva de Quartos' },
        { id: 'venda-online', label: 'Venda Online' },
        { id: 'consultoria', label: 'Consultoria' },
        { id: 'atendimento-presencial', label: 'Atendimento Presencial' },
        { id: 'aulas-cursos', label: 'Aulas e Cursos' },
        { id: 'aluguel-espaco', label: 'Aluguel de Espaço' },
        { id: 'fotografia', label: 'Fotografia' },
        { id: 'buffet-catering', label: 'Buffet e Catering' },
        { id: 'transporte', label: 'Serviço de Transporte' },
        { id: 'personal-trainer', label: 'Personal Trainer' },
        { id: 'manicure-pedicure', label: 'Manicure e Pedicure' },
        { id: 'corte-cabelo', label: 'Corte de Cabelo' },
        { id: 'limpeza', label: 'Serviço de Limpeza' },
        { id: 'reparos', label: 'Serviço de Reparos' },
        { id: 'instalacao', label: 'Serviço de Instalação' },
        { id: 'consultoria-digital', label: 'Consultoria Digital' },
        { id: 'coaching', label: 'Coaching' },
        { id: 'eventos-corporativos', label: 'Eventos Corporativos' },
    ];

    const handleAction = (action?: string, path?: string) => {
        if (action === 'logout') {
            logout(); // Chama a função de logout
            navigate('/login'); // Redireciona para a página de login
        } else if (action === 'theme') {
            addToast('O tema claro estará disponível em breve!', 'info');
        } else if (path) {
            navigate(path);
        } else if (action) {
            if (action === 'personal_data') {
                setPersonalData({
                    name: currentUser.name,
                    handle: currentUser.handle,
                    bio: currentUser.bio || '',
                    location: currentUser.location || '',
                    website: currentUser.website || ''
                });
            }
            setActiveModal(action);
        }
    };

    const closeModal = () => {
        setActiveModal(null);
        setPartnerTab('general'); // Reset tab
    };

    const handleSavePersonalData = (e: React.FormEvent) => {
        e.preventDefault();
        updateUserProfile(personalData);
        addToast('Perfil atualizado com sucesso!', 'success');
        closeModal();
    };

    const handleSaveBusinessData = (e: React.FormEvent) => {
        e.preventDefault();
        // Atualiza o perfil com todos os dados de negócio
        updateUserProfile({
            name: businessData.storeName,
            businessInfo: {
                ...currentUser.businessInfo,
                businessName: businessData.storeName,
                businessCategory: businessData.primaryActivity,
                servicesOffered: businessData.availableServices,
                // Dados de pagamento e bancários serão salvos em abas futuras
            }
        });
        addToast('Configurações da loja atualizadas!', 'success');
        closeModal();
    };

    return (
        <div className="p-6 max-w-2xl mx-auto space-y-8 min-h-screen pb-24">
            <h1 className="text-2xl font-bold">Configurações</h1>

            {SETTINGS_GROUPS.map((group, i) => (
                <motion.section
                    key={group.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="space-y-3"
                >
                    <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider ml-2">{group.title}</h2>
                    <div className="glass rounded-2xl overflow-hidden border border-border">
                        {group.items.map((item, idx) => (
                            <div
                                key={item.label}
                                onClick={() => handleAction(item.action as string, (item as any).path)}
                                className={`p-4 flex items-center gap-4 hover:bg-white/5 transition-colors cursor-pointer ${idx !== group.items.length - 1 ? 'border-b border-white/5' : ''}`}
                            >
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${(item as any).danger ? 'bg-red-500/10 text-red-500' : 'bg-zinc-800 text-zinc-400'}`}>
                                    <item.icon size={18} />
                                </div>
                                <span className={`flex-1 font-medium ${(item as any).danger ? 'text-red-500' : 'text-zinc-200'}`}>
                                    {item.label}
                                </span>
                                {(item as any).value && (
                                    <span className="text-sm text-zinc-500 mr-2">{(item as any).value}</span>
                                )}
                                <ChevronRight size={16} className="text-zinc-600" />
                            </div>
                        ))}
                    </div>
                </motion.section>
            ))}

            <div className="text-center text-xs text-zinc-600 pt-8">
                MEU AGITO • Versão 2.1.0
            </div>

            {/* MODAIS */}
            <AnimatePresence>
                {activeModal && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            onClick={closeModal}
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
                        />
                        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                                className="w-full max-w-md bg-[#18181b] border border-zinc-700 rounded-2xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col max-h-[85vh]"
                            >
                                {/* Modal Header */}
                                <div className="p-5 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
                                    <h3 className="font-bold text-lg text-white">
                                        {activeModal === 'personal_data' && 'Dados Pessoais'}
                                        {activeModal === 'business_data' && 'Configurações da Loja'}
                                        {activeModal === 'switch_account' && 'Trocar de Conta'}
                                        {activeModal === 'security' && 'Segurança'}
                                        {activeModal === 'payments' && 'Meus Cartões'}
                                        {activeModal === 'help' && 'Ajuda e Suporte'}
                                    </h3>
                                    <button onClick={closeModal} className="p-2 hover:bg-zinc-800 rounded-full text-zinc-400">
                                        <X size={20} />
                                    </button>
                                </div>

                                {/* Modal Content */}
                                <div className="p-0 overflow-y-auto custom-scrollbar">

                                    {/* BUSINESS DATA (COMPLETO COM ABAS) */}
                                    {activeModal === 'business_data' && (
                                        <div className="flex flex-col h-full">
                                            {/* Tabs */}
                                            <div className="flex border-b border-zinc-800">
                                                <button
                                                    onClick={() => setPartnerTab('general')}
                                                    className={cn(
                                                        "flex-1 py-3 text-sm font-medium transition-colors border-b-2",
                                                        partnerTab === 'general' ? "border-primary text-white" : "border-transparent text-zinc-500 hover:text-zinc-300"
                                                    )}
                                                >
                                                    Geral
                                                </button>
                                                <button
                                                    onClick={() => setPartnerTab('payments')}
                                                    className={cn(
                                                        "flex-1 py-3 text-sm font-medium transition-colors border-b-2",
                                                        partnerTab === 'payments' ? "border-primary text-white" : "border-transparent text-zinc-500 hover:text-zinc-300"
                                                    )}
                                                >
                                                    Pagamentos
                                                </button>
                                                <button
                                                    onClick={() => setPartnerTab('banking')}
                                                    className={cn(
                                                        "flex-1 py-3 text-sm font-medium transition-colors border-b-2",
                                                        partnerTab === 'banking' ? "border-primary text-white" : "border-transparent text-zinc-500 hover:text-zinc-300"
                                                    )}
                                                >
                                                    Bancário
                                                </button>
                                            </div>

                                            <form onSubmit={handleSaveBusinessData} className="p-6 space-y-4">

                                                {/* ABA GERAL */}
                                                {partnerTab === 'general' && (
                                                    <div className="space-y-4 animate-fade-in">
                                                        {/* Status Toggle */}
                                                        <div className="flex items-center justify-between p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                                                            <div className="flex items-center gap-3">
                                                                <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", businessData.isOpen ? "bg-emerald-500/20 text-emerald-500" : "bg-red-500/20 text-red-500")}>
                                                                    <Power size={20} />
                                                                </div>
                                                                <div>
                                                                    <p className="font-bold text-sm">Status da Loja</p>
                                                                    <p className="text-xs text-zinc-500">{businessData.isOpen ? 'Loja Aberta' : 'Loja Fechada Temporariamente'}</p>
                                                                </div>
                                                            </div>
                                                            <button
                                                                type="button"
                                                                onClick={() => setBusinessData({ ...businessData, isOpen: !businessData.isOpen })}
                                                                className={cn("w-12 h-6 rounded-full relative transition-colors", businessData.isOpen ? "bg-emerald-500" : "bg-zinc-700")}
                                                            >
                                                                <div className={cn("absolute top-1 w-4 h-4 rounded-full bg-white transition-all", businessData.isOpen ? "right-1" : "left-1")} />
                                                            </button>
                                                        </div>

                                                        <div className="space-y-2">
                                                            <label className="text-xs font-bold text-zinc-500 uppercase">Nome do Estabelecimento</label>
                                                            <input
                                                                type="text"
                                                                value={businessData.storeName}
                                                                onChange={e => setBusinessData({ ...businessData, storeName: e.target.value })}
                                                                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none"
                                                            />
                                                        </div>

                                                        {/* TIPO DE ESTABELECIMENTO */}
                                                        <div className="space-y-3 border-t border-zinc-800 pt-4">
                                                            <h3 className="text-sm font-bold text-zinc-300">Tipo de Estabelecimento</h3>
                                                            
                                                            <div className="space-y-2">
                                                                <label className="text-xs font-bold text-zinc-500 uppercase">Atividade Principal</label>
                                                                <select
                                                                    value={businessData.primaryActivity}
                                                                    onChange={e => setBusinessData({ ...businessData, primaryActivity: e.target.value })}
                                                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                                                >
                                                                    {ESTABLISHMENT_CATEGORIES.map(cat => (
                                                                        <option key={cat} value={cat.toLowerCase()}>{cat}</option>
                                                                    ))}
                                                                </select>
                                                            </div>

                                                            <div className="space-y-2">
                                                                <label className="text-xs font-bold text-zinc-500 uppercase">Atividade Secundária (Opcional)</label>
                                                                <select
                                                                    value={businessData.secondaryActivity}
                                                                    onChange={e => setBusinessData({ ...businessData, secondaryActivity: e.target.value })}
                                                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                                                >
                                                                    <option value="">Nenhuma</option>
                                                                    {ESTABLISHMENT_CATEGORIES.map(cat => (
                                                                        <option key={cat} value={cat.toLowerCase()}>{cat}</option>
                                                                    ))}
                                                                </select>
                                                            </div>

                                                            <div className="space-y-2">
                                                                <label className="text-xs font-bold text-zinc-500 uppercase">Atividade Terciária (Opcional)</label>
                                                                <select
                                                                    value={businessData.tertiaryActivity}
                                                                    onChange={e => setBusinessData({ ...businessData, tertiaryActivity: e.target.value })}
                                                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                                                >
                                                                    <option value="">Nenhuma</option>
                                                                    {ESTABLISHMENT_CATEGORIES.map(cat => (
                                                                        <option key={cat} value={cat.toLowerCase()}>{cat}</option>
                                                                    ))}
                                                                </select>
                                                            </div>
                                                        </div>

                                                        {/* SERVIÇOS DISPONÍVEIS */}
                                                        <div className="space-y-3 border-t border-zinc-800 pt-4">
                                                            <div>
                                                                <h3 className="text-sm font-bold text-zinc-300">Serviços Disponíveis</h3>
                                                                <p className="text-xs text-zinc-500 mt-1">Selecione até 5 serviços que você oferece</p>
                                                            </div>

                                                            {/* Dropdown para adicionar serviços */}
                                                            <select
                                                                onChange={(e) => {
                                                                    if (e.target.value && businessData.availableServices.length < 5 && !businessData.availableServices.includes(e.target.value)) {
                                                                        setBusinessData({
                                                                            ...businessData,
                                                                            availableServices: [...businessData.availableServices, e.target.value]
                                                                        });
                                                                    }
                                                                    e.target.value = '';
                                                                }}
                                                                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                                            >
                                                                <option value="">+ Adicionar Serviço</option>
                                                                {ALL_SERVICES_LIST.map(service => (
                                                                    <option 
                                                                        key={service.id} 
                                                                        value={service.id}
                                                                        disabled={businessData.availableServices.includes(service.id)}
                                                                    >
                                                                        {service.label}
                                                                    </option>
                                                                ))}
                                                            </select>

                                                            {/* Serviços selecionados como checkboxes */}
                                                            {businessData.availableServices.length > 0 && (
                                                                <div className="space-y-2">
                                                                    <p className="text-xs text-zinc-400">Serviços selecionados:</p>
                                                                    {businessData.availableServices.map(serviceId => {
                                                                        const service = ALL_SERVICES_LIST.find(s => s.id === serviceId);
                                                                        return (
                                                                            <div
                                                                                key={serviceId}
                                                                                className="flex items-center justify-between p-3 rounded-xl bg-primary/10 border border-primary text-white"
                                                                            >
                                                                                <span className="text-sm font-medium">{service?.label}</span>
                                                                                <button
                                                                                    type="button"
                                                                                    onClick={() => setBusinessData({
                                                                                        ...businessData,
                                                                                        availableServices: businessData.availableServices.filter(s => s !== serviceId)
                                                                                    })}
                                                                                    className="text-primary hover:text-red-500 transition-colors"
                                                                                >
                                                                                    <X size={18} />
                                                                                </button>
                                                                            </div>
                                                                        );
                                                                    })}
                                                                </div>
                                                            )}

                                                            {businessData.availableServices.length === 5 && (
                                                                <p className="text-xs text-primary">✓ Máximo de 5 serviços selecionados</p>
                                                            )}
                                                            {businessData.availableServices.length === 0 && (
                                                                <p className="text-xs text-zinc-500">Selecione pelo menos um serviço</p>
                                                            )}
                                                        </div>

                                                        <div className="space-y-4 border-t border-zinc-800 pt-4">
                                                            <label className="text-xs font-bold text-zinc-500 uppercase">Horário de Funcionamento</label>
                                                            
                                                            {/* Time Pickers Grid */}
                                                            <div className="grid grid-cols-2 gap-4">
                                                                {/* Horário de Abertura */}
                                                                <div className="space-y-2">
                                                                    <label className="text-xs text-zinc-400">Abertura</label>
                                                                    <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 rounded-xl p-3 hover:border-primary/50 transition-colors">
                                                                        <input
                                                                            type="time"
                                                                            value={businessData.openingHours.split(' - ')[0] || '18:00'}
                                                                            onChange={(e) => {
                                                                                const closing = businessData.openingHours.split(' - ')[1] || '23:00';
                                                                                setBusinessData({
                                                                                    ...businessData,
                                                                                    openingHours: `${e.target.value} - ${closing}`
                                                                                });
                                                                            }}
                                                                            className="flex-1 bg-transparent outline-none text-white font-bold text-lg cursor-pointer"
                                                                        />
                                                                        <Clock size={18} className="text-primary" />
                                                                    </div>
                                                                </div>

                                                                {/* Horário de Fechamento */}
                                                                <div className="space-y-2">
                                                                    <label className="text-xs text-zinc-400">Fechamento</label>
                                                                    <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 rounded-xl p-3 hover:border-primary/50 transition-colors">
                                                                        <input
                                                                            type="time"
                                                                            value={businessData.openingHours.split(' - ')[1] || '23:00'}
                                                                            onChange={(e) => {
                                                                                const opening = businessData.openingHours.split(' - ')[0] || '18:00';
                                                                                setBusinessData({
                                                                                    ...businessData,
                                                                                    openingHours: `${opening} - ${e.target.value}`
                                                                                });
                                                                            }}
                                                                            className="flex-1 bg-transparent outline-none text-white font-bold text-lg cursor-pointer"
                                                                        />
                                                                        <Clock size={18} className="text-primary" />
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Preview Card */}
                                                            <div className="bg-primary/5 border border-primary/30 rounded-lg p-4 flex items-center justify-between">
                                                                <div className="flex items-center gap-2 text-primary">
                                                                    <Clock size={16} />
                                                                    <span className="text-sm font-medium">Seu horário:</span>
                                                                </div>
                                                                <span className="font-bold text-white text-lg">{businessData.openingHours}</span>
                                                            </div>

                                                            {/* Quick Options */}
                                                            <div className="grid grid-cols-2 gap-2">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => setBusinessData({ ...businessData, openingHours: '11:00 - 23:00' })}
                                                                    className="px-3 py-2 text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg transition-colors border border-zinc-700"
                                                                >
                                                                    ☕ Almoço/Jantar (11h-23h)
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => setBusinessData({ ...businessData, openingHours: '18:00 - 23:00' })}
                                                                    className="px-3 py-2 text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg transition-colors border border-zinc-700"
                                                                >
                                                                    🍽️ Noite (18h-23h)
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => setBusinessData({ ...businessData, openingHours: '08:00 - 18:00' })}
                                                                    className="px-3 py-2 text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg transition-colors border border-zinc-700"
                                                                >
                                                                    🏢 Comercial (8h-18h)
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => setBusinessData({ ...businessData, openingHours: '00:00 - 23:59' })}
                                                                    className="px-3 py-2 text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg transition-colors border border-zinc-700"
                                                                >
                                                                    🌙 24 Horas
                                                                </button>
                                                            </div>

                                                            {/* Checkbox Funcionamento */}
                                                            <label className="flex items-center gap-3 p-3 bg-zinc-900/50 rounded-lg border border-zinc-800 cursor-pointer hover:bg-zinc-800/50 transition-colors">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={businessData.isOpen}
                                                                    onChange={(e) => {
                                                                        setBusinessData({ ...businessData, isOpen: e.target.checked });
                                                                    }}
                                                                    className="w-4 h-4 rounded cursor-pointer accent-primary"
                                                                />
                                                                <div className="flex-1">
                                                                    <span className="text-sm font-medium text-zinc-300">Estabelecimento aberto</span>
                                                                    <p className="text-xs text-zinc-500">Clientes podem fazer pedidos agora</p>
                                                                </div>
                                                            </label>
                                                        </div>
                                                    </div>
                                                )}

                                                {/* ABA PAGAMENTOS */}
                                                {partnerTab === 'payments' && (
                                                    <div className="space-y-4 animate-fade-in">
                                                        <p className="text-sm text-zinc-400 mb-2">Selecione quais métodos de pagamento você aceita dos clientes:</p>

                                                        {[
                                                            { id: 'acceptsCredit', label: 'Cartão de Crédito', icon: CreditCard },
                                                            { id: 'acceptsDebit', label: 'Cartão de Débito', icon: CreditCard },
                                                            { id: 'acceptsPix', label: 'PIX', icon: DollarSign },
                                                            { id: 'acceptsCash', label: 'Dinheiro', icon: DollarSign },
                                                            { id: 'acceptsVoucher', label: 'Vale Refeição/Alimentação', icon: CardIcon },
                                                        ].map((method) => (
                                                            <div
                                                                key={method.id}
                                                                onClick={() => setBusinessData({
                                                                    ...businessData,
                                                                    [method.id]: !businessData[method.id as keyof typeof businessData]
                                                                })}
                                                                className={cn(
                                                                    "flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all",
                                                                    businessData[method.id as keyof typeof businessData]
                                                                        ? "bg-primary/10 border-primary text-white"
                                                                        : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700"
                                                                )}
                                                            >
                                                                <div className="flex items-center gap-3">
                                                                    <method.icon size={18} />
                                                                    <span className="text-sm font-medium">{method.label}</span>
                                                                </div>
                                                                {businessData[method.id as keyof typeof businessData] && (
                                                                    <Check size={18} className="text-primary" />
                                                                )}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}

                                                {/* ABA BANCÁRIO */}
                                                {partnerTab === 'banking' && (
                                                    <div className="space-y-4 animate-fade-in">
                                                        <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800 mb-4">
                                                            <p className="text-xs text-zinc-400 flex items-center gap-2">
                                                                <Shield size={14} className="text-emerald-500" />
                                                                Seus dados são criptografados e seguros.
                                                            </p>
                                                        </div>

                                                        <div className="space-y-2">
                                                            <label className="text-xs font-bold text-zinc-500 uppercase">Banco</label>
                                                            <div className="relative">
                                                                <Landmark className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                                                                <input
                                                                    type="text"
                                                                    value={businessData.bankName}
                                                                    onChange={e => setBusinessData({ ...businessData, bankName: e.target.value })}
                                                                    placeholder="Ex: Nubank, Itaú..."
                                                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-sm focus:border-primary outline-none"
                                                                />
                                                            </div>
                                                        </div>

                                                        <div className="grid grid-cols-3 gap-4">
                                                            <div className="space-y-2 col-span-1">
                                                                <label className="text-xs font-bold text-zinc-500 uppercase">Agência</label>
                                                                <input
                                                                    type="text"
                                                                    value={businessData.agency}
                                                                    onChange={e => setBusinessData({ ...businessData, agency: e.target.value })}
                                                                    placeholder="0000"
                                                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none"
                                                                />
                                                            </div>
                                                            <div className="space-y-2 col-span-2">
                                                                <label className="text-xs font-bold text-zinc-500 uppercase">Conta</label>
                                                                <input
                                                                    type="text"
                                                                    value={businessData.accountNumber}
                                                                    onChange={e => setBusinessData({ ...businessData, accountNumber: e.target.value })}
                                                                    placeholder="00000-0"
                                                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-sm focus:border-primary outline-none"
                                                                />
                                                            </div>
                                                        </div>

                                                        <div className="space-y-2">
                                                            <label className="text-xs font-bold text-zinc-500 uppercase">Chave PIX (Opcional)</label>
                                                            <input
                                                                type="text"
                                                                value={businessData.pixKey}
                                                                onChange={e => setBusinessData({ ...businessData, pixKey: e.target.value })}
                                                                placeholder="CPF, Email ou Aleatória"
                                                                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-sm focus:border-primary outline-none"
                                                            />
                                                        </div>
                                                    </div>
                                                )}

                                                <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary/90 transition-colors mt-4">
                                                    Salvar Configurações
                                                </button>
                                            </form>
                                        </div>
                                    )}

                                    {/* PERSONAL DATA (Mantido - apenas com padding ajustado) */}
                                    {activeModal === 'personal_data' && (
                                        <form onSubmit={handleSavePersonalData} className="p-6 space-y-4">
                                            <div className="flex justify-center mb-6">
                                                <div className="relative">
                                                    <img src={currentUser.avatar} className="w-24 h-24 rounded-full object-cover border-4 border-zinc-800" />
                                                    <button type="button" className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full border-4 border-[#18181b]">
                                                        <User size={14} />
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <label className="text-xs font-bold text-zinc-500 uppercase">Nome</label>
                                                    <input
                                                        type="text"
                                                        value={personalData.name}
                                                        onChange={e => setPersonalData({ ...personalData, name: e.target.value })}
                                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-xs font-bold text-zinc-500 uppercase">Usuário</label>
                                                    <input
                                                        type="text"
                                                        value={personalData.handle}
                                                        onChange={e => setPersonalData({ ...personalData, handle: e.target.value })}
                                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none"
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase">Bio</label>
                                                <textarea
                                                    value={personalData.bio}
                                                    onChange={e => setPersonalData({ ...personalData, bio: e.target.value })}
                                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none resize-none h-24"
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase">Localização</label>
                                                <div className="relative">
                                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                                                    <input
                                                        type="text"
                                                        value={personalData.location}
                                                        onChange={e => setPersonalData({ ...personalData, location: e.target.value })}
                                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-sm focus:border-primary outline-none"
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase">Site</label>
                                                <div className="relative">
                                                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                                                    <input
                                                        type="text"
                                                        value={personalData.website}
                                                        onChange={e => setPersonalData({ ...personalData, website: e.target.value })}
                                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-sm focus:border-primary outline-none"
                                                    />
                                                </div>
                                            </div>

                                            <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary/90 transition-colors mt-4">
                                                Salvar Alterações
                                            </button>
                                        </form>
                                    )}

                                    {/* SWITCH ACCOUNT */}
                                    {activeModal === 'switch_account' && (
                                        <div className="p-6 space-y-3">
                                            <p className="text-sm text-zinc-400 mb-4">Selecione uma conta para alternar</p>
                                            <p className="text-xs text-zinc-500 p-3 bg-zinc-800/50 rounded-lg">
                                                ⚠️ Funcionalidade de trocar conta será implementada com integração do banco de dados.
                                                Por enquanto, você pode criar múltiplas contas durante o teste.
                                            </p>
                                        </div>
                                    )}
                                    {/* SECURITY (Mantido) */}
                                    {activeModal === 'security' && (
                                        <div className="p-6 space-y-4">
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-zinc-300">Senha Atual</label>
                                                <div className="relative">
                                                    <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                                                    <input type="password" placeholder="••••••••" className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:border-primary outline-none" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-zinc-300">Nova Senha</label>
                                                <div className="relative">
                                                    <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                                                    <input type="password" placeholder="••••••••" className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:border-primary outline-none" />
                                                </div>
                                            </div>
                                            <div className="flex items-center justify-between p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                                                <div className="flex items-center gap-3">
                                                    <Shield className="text-emerald-500" size={20} />
                                                    <div>
                                                        <p className="text-sm font-bold">Autenticação em 2 Fatores</p>
                                                        <p className="text-xs text-zinc-500">Proteção extra ativada</p>
                                                    </div>
                                                </div>
                                                <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" /></div>
                                            </div>
                                            <button onClick={() => { closeModal(); addToast('Senha atualizada com sucesso!', 'success'); }} className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary/90 transition-colors">Salvar Alterações</button>
                                        </div>
                                    )}

                                    {/* PAYMENTS (Mantido) */}
                                    {activeModal === 'payments' && (
                                        <div className="p-6 space-y-4">
                                            <div className="flex items-center gap-3 p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                                                <div className="w-12 h-8 bg-zinc-800 rounded flex items-center justify-center"><CardIcon size={16} /></div>
                                                <div className="flex-1">
                                                    <p className="font-bold text-sm">Mastercard **** 4242</p>
                                                    <p className="text-xs text-zinc-500">Expira em 12/28</p>
                                                </div>
                                                <button className="text-xs text-red-400 hover:underline">Remover</button>
                                            </div>
                                            <button className="w-full border border-dashed border-zinc-700 py-3 rounded-xl text-zinc-400 hover:text-white hover:border-zinc-500 transition-colors flex items-center justify-center gap-2">
                                                <Plus size={16} /> Adicionar Novo Cartão
                                            </button>
                                        </div>
                                    )}

                                    {/* HELP (Mantido) */}
                                    {activeModal === 'help' && (
                                        <div className="p-6 space-y-4">
                                            <p className="text-sm text-zinc-400">Como podemos ajudar você hoje?</p>
                                            <div className="grid grid-cols-2 gap-3">
                                                <button className="p-4 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-primary/50 transition-colors text-center">
                                                    <Mail className="mx-auto mb-2 text-primary" size={24} />
                                                    <span className="text-sm font-bold block">Fale Conosco</span>
                                                </button>
                                                <button className="p-4 bg-zinc-900 rounded-xl border border-zinc-800 hover:border-primary/50 transition-colors text-center">
                                                    <HelpCircle className="mx-auto mb-2 text-primary" size={24} />
                                                    <span className="text-sm font-bold block">FAQ</span>
                                                </button>
                                            </div>
                                            <div className="p-4 bg-zinc-900/50 rounded-xl text-xs text-zinc-500 text-center">
                                                ID de Suporte: <span className="font-mono text-zinc-300">USER-{currentUser.id}-X92</span>
                                            </div>
                                        </div>
                                    )}

                                </div>
                            </motion.div>
                        </div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}