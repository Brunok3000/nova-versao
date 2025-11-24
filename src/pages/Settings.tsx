import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
    User, Bell, Lock, CreditCard, HelpCircle, LogOut, ChevronRight, 
    Moon, Users, Plus, Check, Shield, Key, CreditCard as CardIcon, Mail, X,
    MapPin, Globe, Loader2, Store, Clock, Bike, DollarSign, Landmark, Power
} from 'lucide-react';
import { CURRENT_USER, PARTNER_USER } from '../data/mock';
import { useToast } from '../context/ToastContext';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';

export default function Settings() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { currentUser, switchAccount, isLoading, updateUserProfile } = useApp();
  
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
      category: 'Restaurante',
      deliveryTime: '30-40 min',
      deliveryFee: '5.99',
      minOrder: '30.00',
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

  const handleAction = (action?: string, path?: string) => {
    if (action === 'logout') {
        navigate('/login');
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
      // Aqui salvaria no backend/contexto
      updateUserProfile({ name: businessData.storeName }); // Atualiza nome se mudou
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
                onClick={() => handleAction(item.action, item.path)}
                className={`p-4 flex items-center gap-4 hover:bg-white/5 transition-colors cursor-pointer ${idx !== group.items.length - 1 ? 'border-b border-white/5' : ''}`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.danger ? 'bg-red-500/10 text-red-500' : 'bg-zinc-800 text-zinc-400'}`}>
                  <item.icon size={18} />
                </div>
                <span className={`flex-1 font-medium ${item.danger ? 'text-red-500' : 'text-zinc-200'}`}>
                  {item.label}
                </span>
                {item.value && (
                  <span className="text-sm text-zinc-500 mr-2">{item.value}</span>
                )}
                <ChevronRight size={16} className="text-zinc-600" />
              </div>
            ))}
          </div>
        </motion.section>
      ))}
      
      <div className="text-center text-xs text-zinc-600 pt-8">
        Rede Pro • Versão 2.1.0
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
                                                onClick={() => setBusinessData({...businessData, isOpen: !businessData.isOpen})}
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
                                                onChange={e => setBusinessData({...businessData, storeName: e.target.value})}
                                                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-zinc-500 uppercase">Categoria</label>
                                            <select 
                                                value={businessData.category}
                                                onChange={e => setBusinessData({...businessData, category: e.target.value})}
                                                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none text-white"
                                            >
                                                <option>Restaurante</option>
                                                <option>Mercado</option>
                                                <option>Farmácia</option>
                                                <option>Loja</option>
                                            </select>
                                        </div>
                                        
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase">Tempo Entrega</label>
                                                <div className="relative">
                                                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                                                    <input 
                                                        type="text" 
                                                        value={businessData.deliveryTime}
                                                        onChange={e => setBusinessData({...businessData, deliveryTime: e.target.value})}
                                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-sm focus:border-primary outline-none"
                                                    />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase">Taxa Entrega (R$)</label>
                                                <div className="relative">
                                                    <Bike className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                                                    <input 
                                                        type="text" 
                                                        value={businessData.deliveryFee}
                                                        onChange={e => setBusinessData({...businessData, deliveryFee: e.target.value})}
                                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-sm focus:border-primary outline-none"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-zinc-500 uppercase">Horário de Funcionamento</label>
                                            <input 
                                                type="text" 
                                                value={businessData.openingHours}
                                                onChange={e => setBusinessData({...businessData, openingHours: e.target.value})}
                                                placeholder="Ex: 18:00 - 23:00"
                                                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none"
                                            />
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
                                                    onChange={e => setBusinessData({...businessData, bankName: e.target.value})}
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
                                                    onChange={e => setBusinessData({...businessData, agency: e.target.value})}
                                                    placeholder="0000"
                                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none"
                                                />
                                            </div>
                                            <div className="space-y-2 col-span-2">
                                                <label className="text-xs font-bold text-zinc-500 uppercase">Conta</label>
                                                <input 
                                                    type="text" 
                                                    value={businessData.accountNumber}
                                                    onChange={e => setBusinessData({...businessData, accountNumber: e.target.value})}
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
                                                onChange={e => setBusinessData({...businessData, pixKey: e.target.value})}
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
                                        onChange={e => setPersonalData({...personalData, name: e.target.value})}
                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase">Usuário</label>
                                    <input 
                                        type="text" 
                                        value={personalData.handle}
                                        onChange={e => setPersonalData({...personalData, handle: e.target.value})}
                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-3 text-sm focus:border-primary outline-none"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase">Bio</label>
                                <textarea 
                                    value={personalData.bio}
                                    onChange={e => setPersonalData({...personalData, bio: e.target.value})}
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
                                        onChange={e => setPersonalData({...personalData, location: e.target.value})}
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
                                        onChange={e => setPersonalData({...personalData, website: e.target.value})}
                                        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl py-3 pl-10 pr-4 text-sm focus:border-primary outline-none"
                                    />
                                </div>
                            </div>

                            <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary/90 transition-colors mt-4">
                                Salvar Alterações
                            </button>
                        </form>
                    )}

                    {/* SWITCH ACCOUNT (Mantido) */}
                    {activeModal === 'switch_account' && (
                        <div className="p-6 space-y-3">
                            {/* Conta Atual */}
                            <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-xl border border-primary/30">
                                <img src={currentUser.avatar} className="w-10 h-10 rounded-full object-cover" />
                                <div className="flex-1">
                                    <p className="font-bold text-sm text-white">{currentUser.name}</p>
                                    <p className="text-xs text-zinc-400">Ativo agora</p>
                                </div>
                                {isLoading ? <Loader2 className="animate-spin text-primary" size={18} /> : <Check size={18} className="text-primary" />}
                            </div>

                            {/* Outra Conta (Lógica de Toggle) */}
                            <div 
                                onClick={() => {
                                    const targetUser = currentUser.id === CURRENT_USER.id ? PARTNER_USER : CURRENT_USER;
                                    switchAccount(targetUser);
                                    addToast(`Alternando para ${targetUser.name}...`, 'info');
                                    setTimeout(() => {
                                        closeModal();
                                        if (targetUser.accountType === 'partner') {
                                            navigate('/partner/portal', { replace: true }); // Rota corrigida aqui
                                        } else {
                                            navigate('/portal', { replace: true });
                                        }
                                    }, 600); // Delay para permitir toast e atualização de estado
                                }} 
                                className="flex items-center gap-3 p-3 rounded-xl border border-transparent hover:bg-zinc-800 cursor-pointer transition-colors"
                            >
                                <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-700 flex items-center justify-center">
                                    <img 
                                        src={currentUser.id === CURRENT_USER.id ? PARTNER_USER.avatar : CURRENT_USER.avatar} 
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="flex-1">
                                    <p className="font-bold text-sm text-zinc-200">
                                        {currentUser.id === CURRENT_USER.id ? PARTNER_USER.name : CURRENT_USER.name}
                                    </p>
                                    <p className="text-xs text-zinc-500">
                                        {currentUser.id === CURRENT_USER.id ? 'Parceiro • Estabelecimento' : 'Pessoal'}
                                    </p>
                                </div>
                            </div>

                            <div className="h-px bg-zinc-800 my-2" />
                            <button className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors">
                                <div className="w-10 h-10 rounded-full border border-dashed border-zinc-600 flex items-center justify-center"><Plus size={20} /></div>
                                <span className="text-sm font-medium">Adicionar outra conta</span>
                            </button>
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