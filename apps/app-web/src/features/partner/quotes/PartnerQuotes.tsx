import { useState } from 'react';
import { FileText, Send, Inbox } from 'lucide-react';
import { useB2B } from '../../../contexts/B2BContext';
import QuoteCard from '../../../components/partner/QuoteCard';

export default function PartnerQuotes() {
    const { quotes } = useB2B();
    const [activeTab, setActiveTab] = useState<'sent' | 'received'>('sent');

    const sentQuotes = quotes.filter(q => q.requesterId === 'current-business');
    const receivedQuotes = quotes.filter(q => q.supplierId === 'current-business');

    const currentQuotes = activeTab === 'sent' ? sentQuotes : receivedQuotes;

    const pendingCount = currentQuotes.filter(q => q.status === 'pending').length;
    const acceptedCount = currentQuotes.filter(q => q.status === 'accepted').length;
    const negotiatingCount = currentQuotes.filter(q => q.status === 'negotiating').length;

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Cotações</h1>
                <p className="text-gray-600">
                    Gerencie suas solicitações e propostas de cotação
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-lg shadow-sm p-4 border">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-yellow-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Pendentes</p>
                            <p className="text-xl font-bold text-gray-900">{pendingCount}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4 border">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Aceitas</p>
                            <p className="text-xl font-bold text-gray-900">{acceptedCount}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4 border">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Em Negociação</p>
                            <p className="text-xl font-bold text-gray-900">{negotiatingCount}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg shadow-sm mb-6">
                <div className="border-b">
                    <div className="flex">
                        <button
                            onClick={() => setActiveTab('sent')}
                            className={`flex-1 px-6 py-3 font-medium text-sm transition-colors relative ${activeTab === 'sent'
                                    ? 'text-indigo-600'
                                    : 'text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            <div className="flex items-center justify-center gap-2">
                                <Send className="w-4 h-4" />
                                <span>Enviadas ({sentQuotes.length})</span>
                            </div>
                            {activeTab === 'sent' && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />
                            )}
                        </button>
                        <button
                            onClick={() => setActiveTab('received')}
                            className={`flex-1 px-6 py-3 font-medium text-sm transition-colors relative ${activeTab === 'received'
                                    ? 'text-indigo-600'
                                    : 'text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            <div className="flex items-center justify-center gap-2">
                                <Inbox className="w-4 h-4" />
                                <span>Recebidas ({receivedQuotes.length})</span>
                            </div>
                            {activeTab === 'received' && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Quotes List */}
            {currentQuotes.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {currentQuotes.map((quote) => (
                        <QuoteCard key={quote.id} quote={quote} type={activeTab} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 bg-white rounded-lg">
                    <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">
                        {activeTab === 'sent'
                            ? 'Você ainda não enviou nenhuma cotação'
                            : 'Você não tem cotações recebidas'
                        }
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                        {activeTab === 'sent'
                            ? 'Conecte-se com fornecedores no Marketplace para solicitar cotações'
                            : 'Aguarde solicitações de outros parceiros'
                        }
                    </p>
                </div>
            )}
        </div>
    );
}
