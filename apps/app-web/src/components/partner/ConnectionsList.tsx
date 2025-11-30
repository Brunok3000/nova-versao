import { CheckCircle, Clock, XCircle, MessageSquare } from 'lucide-react';
import { B2BConnection } from '../../types/b2b';
import { useB2B } from '../../contexts/B2BContext';

interface ConnectionsListProps {
    connections: B2BConnection[];
    type: 'sent' | 'received';
}

export default function ConnectionsList({ connections, type }: ConnectionsListProps) {
    const { acceptConnection, rejectConnection } = useB2B();

    const getStatusIcon = (status: B2BConnection['status']) => {
        switch (status) {
            case 'accepted':
                return <CheckCircle className="w-5 h-5 text-green-500" />;
            case 'pending':
                return <Clock className="w-5 h-5 text-yellow-500" />;
            case 'rejected':
                return <XCircle className="w-5 h-5 text-red-500" />;
        }
    };

    const getStatusText = (status: B2BConnection['status']) => {
        switch (status) {
            case 'accepted':
                return 'Conectado';
            case 'pending':
                return 'Pendente';
            case 'rejected':
                return 'Rejeitado';
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        });
    };

    if (connections.length === 0) {
        return (
            <div className="text-center py-12">
                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">
                    {type === 'sent'
                        ? 'Você ainda não enviou solicitações de conexão'
                        : 'Você não tem solicitações de conexão pendentes'
                    }
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {connections.map((connection) => {
                const businessName = type === 'sent'
                    ? connection.business2Name
                    : connection.business1Name;

                return (
                    <div
                        key={connection.id}
                        className="bg-white rounded-lg shadow-sm border p-4 hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 flex-1">
                                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-semibold text-lg">
                                    {businessName.charAt(0)}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-gray-900">{businessName}</h3>
                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                        {getStatusIcon(connection.status)}
                                        <span>{getStatusText(connection.status)}</span>
                                        <span>•</span>
                                        <span>{formatDate(connection.createdAt)}</span>
                                    </div>
                                    {connection.lastInteraction && connection.status === 'accepted' && (
                                        <p className="text-xs text-gray-400 mt-1">
                                            Última interação: {formatDate(connection.lastInteraction)}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2">
                                {type === 'received' && connection.status === 'pending' && (
                                    <>
                                        <button
                                            onClick={() => acceptConnection(connection.id)}
                                            className="px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
                                        >
                                            Aceitar
                                        </button>
                                        <button
                                            onClick={() => rejectConnection(connection.id)}
                                            className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                                        >
                                            Rejeitar
                                        </button>
                                    </>
                                )}

                                {connection.status === 'accepted' && (
                                    <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2">
                                        <MessageSquare className="w-4 h-4" />
                                        Mensagem
                                    </button>
                                )}

                                {type === 'sent' && connection.status === 'pending' && (
                                    <span className="px-4 py-2 bg-yellow-50 text-yellow-700 rounded-lg text-sm font-medium border border-yellow-200">
                                        Aguardando resposta
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
