import { Users, CheckCircle, Clock } from 'lucide-react';
import { useB2B } from '../../../contexts/B2BContext';
import ConnectionsList from '../../../components/partner/ConnectionsList';

export default function PartnerConnections() {
    const { connections } = useB2B();

    const acceptedConnections = connections.filter(c => c.status === 'accepted');
    const pendingConnections = connections.filter(c => c.status === 'pending');

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Conexões B2B</h1>
                <p className="text-gray-600">
                    Gerencie sua rede de parceiros e fornecedores
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-lg shadow-sm p-4 border">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                            <Users className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Total de Conexões</p>
                            <p className="text-xl font-bold text-gray-900">{connections.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4 border">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Conectados</p>
                            <p className="text-xl font-bold text-gray-900">{acceptedConnections.length}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow-sm p-4 border">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                            <Clock className="w-5 h-5 text-yellow-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Pendentes</p>
                            <p className="text-xl font-bold text-gray-900">{pendingConnections.length}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Pending Connections */}
            {pendingConnections.length > 0 && (
                <div className="mb-8">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">
                        Solicitações Pendentes ({pendingConnections.length})
                    </h2>
                    <ConnectionsList connections={pendingConnections} type="received" />
                </div>
            )}

            {/* Active Connections */}
            <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    Conexões Ativas ({acceptedConnections.length})
                </h2>
                <ConnectionsList connections={acceptedConnections} type="sent" />
            </div>
        </div>
    );
}
