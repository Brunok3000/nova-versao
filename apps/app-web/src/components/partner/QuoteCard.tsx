import { Clock, CheckCircle, XCircle, MessageSquare, TrendingUp } from 'lucide-react';
import { Quote } from '../../types/b2b';
import { useB2B } from '../../contexts/B2BContext';

interface QuoteCardProps {
    quote: Quote;
    type: 'sent' | 'received';
}

export default function QuoteCard({ quote, type }: QuoteCardProps) {
    const { updateQuoteStatus } = useB2B();

    const getStatusColor = (status: Quote['status']) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'accepted':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'rejected':
                return 'bg-red-100 text-red-800 border-red-200';
            case 'negotiating':
                return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'completed':
                return 'bg-gray-100 text-gray-800 border-gray-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const getStatusText = (status: Quote['status']) => {
        switch (status) {
            case 'pending':
                return 'Pendente';
            case 'accepted':
                return 'Aceita';
            case 'rejected':
                return 'Rejeitada';
            case 'negotiating':
                return 'Em Negociação';
            case 'completed':
                return 'Concluída';
            default:
                return status;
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

    const handleAccept = () => {
        updateQuoteStatus(quote.id, 'accepted', 'Cotação aceita! Entraremos em contato em breve.');
    };

    const handleReject = () => {
        updateQuoteStatus(quote.id, 'rejected', 'Cotação rejeitada.');
    };

    const handleNegotiate = () => {
        updateQuoteStatus(quote.id, 'negotiating', 'Vamos negociar os termos.');
    };

    return (
        <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {type === 'sent' ? quote.supplierName : quote.requesterName}
                    </h3>
                    <p className="text-sm text-gray-500">
                        Cotação #{quote.id.slice(-6).toUpperCase()}
                    </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(quote.status)}`}>
                    {getStatusText(quote.status)}
                </span>
            </div>

            {/* Items */}
            <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Itens:</h4>
                <div className="space-y-2">
                    {quote.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-start text-sm">
                            <div className="flex-1">
                                <p className="font-medium text-gray-900">{item.name}</p>
                                <p className="text-gray-500">
                                    {item.quantity} {item.unit}
                                    {item.specifications && ` • ${item.specifications}`}
                                </p>
                            </div>
                            {item.estimatedPrice && (
                                <p className="font-medium text-gray-900 ml-4">
                                    R$ {item.estimatedPrice.toFixed(2)}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Total */}
            {quote.total && (
                <div className="flex justify-between items-center py-3 border-t border-b mb-4">
                    <span className="font-semibold text-gray-900">Total:</span>
                    <span className="text-xl font-bold text-indigo-600">
                        R$ {quote.total.toFixed(2)}
                    </span>
                </div>
            )}

            {/* Message */}
            {quote.message && (
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-start gap-2">
                        <MessageSquare className="w-4 h-4 text-gray-500 mt-0.5" />
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-700 mb-1">Mensagem:</p>
                            <p className="text-sm text-gray-600">{quote.message}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Response */}
            {quote.response && (
                <div className="mb-4 p-3 bg-indigo-50 rounded-lg">
                    <div className="flex items-start gap-2">
                        <TrendingUp className="w-4 h-4 text-indigo-600 mt-0.5" />
                        <div className="flex-1">
                            <p className="text-sm font-medium text-indigo-900 mb-1">Resposta:</p>
                            <p className="text-sm text-indigo-700">{quote.response}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>Criada em {formatDate(quote.createdAt)}</span>
                </div>
                {quote.expiresAt && quote.status === 'pending' && (
                    <span className="text-orange-600">
                        Expira em {formatDate(quote.expiresAt)}
                    </span>
                )}
            </div>

            {/* Actions */}
            {type === 'received' && quote.status === 'pending' && (
                <div className="flex gap-2">
                    <button
                        onClick={handleAccept}
                        className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-medium text-sm hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                    >
                        <CheckCircle className="w-4 h-4" />
                        Aceitar
                    </button>
                    <button
                        onClick={handleNegotiate}
                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                    >
                        <MessageSquare className="w-4 h-4" />
                        Negociar
                    </button>
                    <button
                        onClick={handleReject}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium text-sm hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                    >
                        <XCircle className="w-4 h-4" />
                        Rejeitar
                    </button>
                </div>
            )}

            {type === 'sent' && quote.status === 'pending' && (
                <div className="text-center text-sm text-gray-500">
                    Aguardando resposta do fornecedor...
                </div>
            )}
        </div>
    );
}
