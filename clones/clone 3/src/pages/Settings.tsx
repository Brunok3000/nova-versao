import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, Lock, Bell, CreditCard, Store, ChevronRight, Save } from 'lucide-react';

export default function Settings() {
  const { user, isPartnerMode } = useApp();
  const [activeTab, setActiveTab] = useState('profile');
  const [formData, setFormData] = useState({
    name: user.name,
    username: user.username,
    email: user.email,
    bio: user.bio,
    notifications: true,
    publicProfile: true
  });

  const handleSave = () => {
    alert('Configurações salvas com sucesso!');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Editar Perfil</h2>
            <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gray-100">
                    <img src={user.avatar} className="w-full h-full object-cover" />
                </div>
                <button className="px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 text-sm">
                    Alterar Foto
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                    <input 
                        type="text" 
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome de Usuário</label>
                    <input 
                        type="text" 
                        value={formData.username}
                        onChange={e => setFormData({...formData, username: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                </div>
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                    <textarea 
                        rows={3}
                        value={formData.bio}
                        onChange={e => setFormData({...formData, bio: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    />
                </div>
            </div>
          </div>
        );
      case 'partner':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Dados do Estabelecimento</h2>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Verificado</span>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800 mb-4">
                Essas informações aparecem publicamente nas suas páginas de Delivery e Eventos.
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Negócio</label>
                <input type="text" defaultValue="Dualite Foods & Events" className="w-full border border-gray-300 rounded-lg px-4 py-2" />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Categoria Principal</label>
                <select className="w-full border border-gray-300 rounded-lg px-4 py-2">
                    <option>Restaurante</option>
                    <option>Produtora de Eventos</option>
                    <option>Hotelaria</option>
                </select>
            </div>

            <div className="border-t border-gray-100 pt-6">
                <h3 className="font-bold text-gray-900 mb-4">Serviços Oferecidos</h3>
                <div className="space-y-3">
                    <label className="flex items-center">
                        <input type="checkbox" defaultChecked className="rounded text-primary focus:ring-primary" />
                        <span className="ml-2 text-gray-700">Delivery (iFood Clone)</span>
                    </label>
                    <label className="flex items-center">
                        <input type="checkbox" defaultChecked className="rounded text-primary focus:ring-primary" />
                        <span className="ml-2 text-gray-700">Reservas de Mesa</span>
                    </label>
                    <label className="flex items-center">
                        <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                        <span className="ml-2 text-gray-700">Venda de Ingressos (Sympla Clone)</span>
                    </label>
                </div>
            </div>
          </div>
        );
      default:
        return <div>Em desenvolvimento...</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Configurações</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="space-y-2">
                <button 
                    onClick={() => setActiveTab('profile')}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left font-medium transition-colors ${activeTab === 'profile' ? 'bg-white shadow-sm text-primary' : 'text-gray-600 hover:bg-white/50'}`}
                >
                    <div className="flex items-center gap-3">
                        <User size={20} /> Perfil
                    </div>
                    <ChevronRight size={16} className="opacity-50" />
                </button>
                <button 
                    onClick={() => setActiveTab('security')}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left font-medium transition-colors ${activeTab === 'security' ? 'bg-white shadow-sm text-primary' : 'text-gray-600 hover:bg-white/50'}`}
                >
                    <div className="flex items-center gap-3">
                        <Lock size={20} /> Segurança
                    </div>
                    <ChevronRight size={16} className="opacity-50" />
                </button>
                <button 
                    onClick={() => setActiveTab('notifications')}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left font-medium transition-colors ${activeTab === 'notifications' ? 'bg-white shadow-sm text-primary' : 'text-gray-600 hover:bg-white/50'}`}
                >
                    <div className="flex items-center gap-3">
                        <Bell size={20} /> Notificações
                    </div>
                    <ChevronRight size={16} className="opacity-50" />
                </button>
                <button 
                    onClick={() => setActiveTab('payments')}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left font-medium transition-colors ${activeTab === 'payments' ? 'bg-white shadow-sm text-primary' : 'text-gray-600 hover:bg-white/50'}`}
                >
                    <div className="flex items-center gap-3">
                        <CreditCard size={20} /> Pagamentos
                    </div>
                    <ChevronRight size={16} className="opacity-50" />
                </button>
                
                {/* Partner Section */}
                {(user.role === 'partner' || isPartnerMode) && (
                    <>
                        <div className="pt-4 pb-2 px-3 text-xs font-bold text-gray-400 uppercase tracking-wider">
                            Parceiro
                        </div>
                        <button 
                            onClick={() => setActiveTab('partner')}
                            className={`w-full flex items-center justify-between p-3 rounded-xl text-left font-medium transition-colors ${activeTab === 'partner' ? 'bg-white shadow-sm text-primary' : 'text-gray-600 hover:bg-white/50'}`}
                        >
                            <div className="flex items-center gap-3">
                                <Store size={20} /> Estabelecimento
                            </div>
                            <ChevronRight size={16} className="opacity-50" />
                        </button>
                    </>
                )}
            </div>

            {/* Content */}
            <div className="md:col-span-3">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
                    {renderContent()}
                    
                    <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
                        <button 
                            onClick={handleSave}
                            className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20"
                        >
                            <Save size={20} /> Salvar Alterações
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
