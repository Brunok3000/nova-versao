import { Store, TrendingUp, Users, ShoppingCart } from 'lucide-react';
import { useB2B } from '../../../contexts/B2BContext';

export default function PartnerSuppliers() {
    const { suppliers, connections, quotes } = useB2B();

    const connectedSuppliers = suppliers.filter(s =>
        connections.some(c => c.business2Id === s.id && c.status === 'accepted')
    );

    const activeQuotes = quotes.filter(q =>
        q.status === 'pending' || q.status === 'negotiating'
    ).length;

    const totalSpent = quotes
        .filter(q => q.status === 'accepted' || q.status === 'completed')
        .reduce((sum, q) => sum + (q.total || 0), 0);

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Meus Fornecedores</h1>
                <p className="text-gray-600">
                    Gerencie seus fornecedores conectados e histórico de compras
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-lg shadow-sm p-4 border">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                            <Store className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Fornecedores</p>
                            <p className="text-xl font-bold text-gray-900">{connectedSuppliers.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4 border">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                            <ShoppingCart className="w-5 h-5 text-yellow-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Cotações Ativas</p>
                            <p className="text-xl font-bold text-gray-900">{activeQuotes}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4 border">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <TrendingUp className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Total Investido</p>
                            <p className="text-xl font-bold text-gray-900">
                                R$ {totalSpent.toFixed(2)}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4 border">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Users className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Categorias</p>
                            <p className="text-xl font-bold text-gray-900">
                                {new Set(connectedSuppliers.map(s => s.category)).size}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Suppliers List */}
            {connectedSuppliers.length > 0 ? (
                <div className="space-y-4">
                    {connectedSuppliers.map((supplier) => {
                        const supplierQuotes = quotes.filter(q => q.supplierId === supplier.id);
                        const lastQuote = supplierQuotes[0];

                        return (
                            <div key={supplier.id} className="bg-white rounded-lg shadow-sm p-6 border">
                                <div className="flex items-start gap-4">
                                    <img
                                        src={supplier.logo}
                                        alt={supplier.name}
                                        className="w-16 h-16 rounded-lg object-cover"
                                    />
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-2">
                                            <div>
                                                <h3 className="text-lg font-semibold text-gray-900">{supplier.name}</h3>
                                                <p className="text-sm text-gray-600">{supplier.category}</p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                                                    ✓ Conectado
                                                </span>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t">
                                            <div>
                                                <p className="text-sm text-gray-600">Cotações</p>
                                                <p className="text-lg font-semibold text-gray-900">{supplierQuotes.length}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600">Última Cotação</p>
                                                <p className="text-lg font-semibold text-gray-900">
                                                    {lastQuote ? new Date(lastQuote.createdAt).toLocaleDateString('pt-BR') : '-'}
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600">Total Gasto</p>
                                                <p className="text-lg font-semibold text-gray-900">
                                                    R$ {supplierQuotes
                                                        .filter(q => q.status === 'accepted' || q.status === 'completed')
                                                        .reduce((sum, q) => sum + (q.total || 0), 0)
                                                        .toFixed(2)}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex gap-2 mt-4">
                                            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
                                                Nova Cotação
                                            </button>
                                            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                                                Ver Histórico
                                            </button>
                                            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                                                Mensagem
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="text-center py-12 bg-white rounded-lg">
                    <Store className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">Você ainda não tem fornecedores conectados</p>
                    <p className="text-sm text-gray-400 mt-1">
                        Visite o Marketplace para encontrar e conectar-se com fornecedores
                    </p>
                    <button className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors">
                        Ir para Marketplace
                    </button>
                </div>
            )}
        </div>
    );
}
