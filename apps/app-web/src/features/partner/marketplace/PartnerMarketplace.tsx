import { useState } from 'react';
import { Search, Filter, Store } from 'lucide-react';
import { useB2B } from '../../../contexts/B2BContext';
import SupplierCard from '../../../components/partner/SupplierCard';
import QuoteForm from '../../../components/partner/QuoteForm';

export default function PartnerMarketplace() {
    const { suppliers, categories, searchSuppliers, filterSuppliersByCategory } = useB2B();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [showQuoteForm, setShowQuoteForm] = useState(false);
    const [selectedSupplier, setSelectedSupplier] = useState<{ id: string; name: string } | null>(null);

    const filteredSuppliers = searchQuery
        ? searchSuppliers(searchQuery)
        : filterSuppliersByCategory(selectedCategory);

    const handleRequestQuote = (supplierId: string, supplierName: string) => {
        setSelectedSupplier({ id: supplierId, name: supplierName });
        setShowQuoteForm(true);
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Marketplace B2B</h1>
                <p className="text-gray-600">
                    Encontre fornecedores, equipamentos e serviços para seu negócio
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
                            <p className="text-xl font-bold text-gray-900">{suppliers.length}</p>
                        </div>
                    </div>
                </div>
                {categories.slice(0, 3).map((category) => (
                    <div key={category.id} className="bg-white rounded-lg shadow-sm p-4 border">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                                {category.icon}
                            </div>
                            <div>
                                <p className="text-sm text-gray-600">{category.name}</p>
                                <p className="text-xl font-bold text-gray-900">{category.supplierCount}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Search */}
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Buscar fornecedores, produtos..."
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>

                    {/* Category Filter */}
                    <div className="md:w-64 relative">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 appearance-none"
                        >
                            <option value="all">Todas as Categorias</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.name}>
                                    {category.icon} {category.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Results */}
            <div className="mb-4 flex items-center justify-between">
                <p className="text-sm text-gray-600">
                    {filteredSuppliers.length} fornecedor(es) encontrado(s)
                </p>
            </div>

            {/* Suppliers Grid */}
            {filteredSuppliers.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredSuppliers.map((supplier) => (
                        <SupplierCard key={supplier.id} supplier={supplier} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 bg-white rounded-lg">
                    <Store className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">Nenhum fornecedor encontrado</p>
                    <p className="text-sm text-gray-400 mt-1">
                        Tente ajustar os filtros de busca
                    </p>
                </div>
            )}

            {/* Quote Form Modal */}
            {showQuoteForm && selectedSupplier && (
                <QuoteForm
                    supplierId={selectedSupplier.id}
                    supplierName={selectedSupplier.name}
                    onClose={() => {
                        setShowQuoteForm(false);
                        setSelectedSupplier(null);
                    }}
                />
            )}
        </div>
    );
}
