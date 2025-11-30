import { Star, MapPin, CheckCircle, Package } from 'lucide-react';
import { Supplier } from '../../types/b2b';
import { useB2B } from '../../contexts/B2BContext';

interface SupplierCardProps {
    supplier: Supplier;
}

export default function SupplierCard({ supplier }: SupplierCardProps) {
    const { connections, requestConnection } = useB2B();

    const isConnected = connections.some(
        c => c.business2Id === supplier.id && c.status === 'accepted'
    );

    const isPending = connections.some(
        c => c.business2Id === supplier.id && c.status === 'pending'
    );

    const handleConnect = () => {
        if (!isConnected && !isPending) {
            requestConnection(supplier.id, supplier.name);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6">
            {/* Header */}
            <div className="flex items-start gap-4 mb-4">
                <img
                    src={supplier.logo}
                    alt={supplier.name}
                    className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-semibold text-gray-900">{supplier.name}</h3>
                        {supplier.verified && (
                            <CheckCircle className="w-5 h-5 text-blue-500" title="Verificado" />
                        )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{supplier.category}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{supplier.rating}</span>
                            <span>({supplier.reviewCount})</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{supplier.location}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Description */}
            <p className="text-gray-700 text-sm mb-4">{supplier.description}</p>

            {/* Products */}
            <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                    <Package className="w-4 h-4 text-gray-500" />
                    <span className="text-sm font-medium text-gray-700">Produtos:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                    {supplier.products.slice(0, 4).map((product, index) => (
                        <span
                            key={index}
                            className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                        >
                            {product}
                        </span>
                    ))}
                    {supplier.products.length > 4 && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-500 text-xs rounded-full">
                            +{supplier.products.length - 4} mais
                        </span>
                    )}
                </div>
            </div>

            {/* Info */}
            <div className="flex items-center justify-between text-sm text-gray-600 mb-4 pb-4 border-b">
                <div>
                    <span className="font-medium">Pedido mínimo:</span>{' '}
                    R$ {supplier.minOrder?.toFixed(2)}
                </div>
                <div>
                    <span className="font-medium">Entrega:</span> {supplier.deliveryTime}
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
                {isConnected ? (
                    <>
                        <button className="flex-1 px-4 py-2 bg-green-50 text-green-700 rounded-lg font-medium text-sm border border-green-200">
                            ✓ Conectado
                        </button>
                        <button className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium text-sm hover:bg-indigo-700 transition-colors">
                            Solicitar Cotação
                        </button>
                    </>
                ) : isPending ? (
                    <button className="w-full px-4 py-2 bg-yellow-50 text-yellow-700 rounded-lg font-medium text-sm border border-yellow-200" disabled>
                        Conexão Pendente
                    </button>
                ) : (
                    <button
                        onClick={handleConnect}
                        className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium text-sm hover:bg-indigo-700 transition-colors"
                    >
                        Conectar
                    </button>
                )}
            </div>
        </div>
    );
}
