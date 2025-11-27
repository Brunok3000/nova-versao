import { useState } from 'react';
import { useReviews } from '@contexts/ReviewsContext';
import { ItemReview } from '@types';
import ReviewStats from './ReviewStats';
import ReviewCard from './ReviewCard';
import { Filter, Star, Image as ImageIcon } from 'lucide-react';
import { cn } from '@lib/utils';

interface ReviewListProps {
    itemId: string;
    itemType: ItemReview['itemType'];
    limit?: number;
    showStats?: boolean;
}

type FilterType = 'most-recent' | 'most-helpful' | 'highest-rating' | 'lowest-rating' | 'with-photos';

const FILTER_OPTIONS: { value: FilterType; label: string; icon?: React.ComponentType<{ size?: number }> }[] = [
    { value: 'most-recent', label: 'Mais recentes' },
    { value: 'most-helpful', label: 'Mais úteis' },
    { value: 'highest-rating', label: 'Melhor avaliação', icon: Star },
    { value: 'lowest-rating', label: 'Pior avaliação', icon: Star },
    { value: 'with-photos', label: 'Com fotos', icon: ImageIcon },
];

export default function ReviewList({
    itemId,
    itemType,
    limit = 10,
    showStats = true
}: ReviewListProps) {
    const { getReviewsByItem, getReviewStats, toggleHelpful } = useReviews();
    const [currentFilter, setCurrentFilter] = useState<FilterType>('most-recent');
    const [showAll, setShowAll] = useState(false);

    const allReviews = getReviewsByItem(itemId, itemType);
    const stats = getReviewStats(itemId, itemType);

    // Aplicar filtros
    let filteredReviews = [...allReviews];

    switch (currentFilter) {
        case 'most-helpful':
            filteredReviews.sort((a, b) => b.helpful - a.helpful);
            break;
        case 'highest-rating':
            filteredReviews.sort((a, b) => b.rating - a.rating);
            break;
        case 'lowest-rating':
            filteredReviews.sort((a, b) => a.rating - b.rating);
            break;
        case 'with-photos':
            filteredReviews = filteredReviews.filter(r => r.photos && r.photos.length > 0);
            break;
        case 'most-recent':
        default:
            // Já vem ordenado por data do getReviewsByItem
            break;
    }

    const displayedReviews = showAll ? filteredReviews : filteredReviews.slice(0, limit);
    const hasMore = filteredReviews.length > limit && !showAll;

    if (allReviews.length === 0) {
        return (
            <div className="text-center py-12 bg-zinc-900/30 rounded-xl border border-zinc-800">
                <p className="text-zinc-500">Nenhuma avaliação ainda</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Stats */}
            {showStats && <ReviewStats stats={stats} />}

            {/* Filtros */}
            <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-2">
                    <Filter size={18} className="text-zinc-500" />
                    <span className="text-sm font-medium text-zinc-400">Ordenar por:</span>
                </div>

                <div className="flex flex-wrap gap-2">
                    {FILTER_OPTIONS.map((option) => {
                        const Icon = option.icon;
                        return (
                            <button
                                key={option.value}
                                onClick={() => setCurrentFilter(option.value)}
                                className={cn(
                                    "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                                    currentFilter === option.value
                                        ? "bg-primary text-white shadow-lg shadow-primary/20"
                                        : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 border border-zinc-800"
                                )}
                            >
                                <span className="flex items-center gap-1.5">
                                    {Icon && <Icon size={14} />}
                                    {option.label}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Contador */}
            <div className="text-sm text-zinc-500">
                Mostrando {displayedReviews.length} de {filteredReviews.length} avaliações
                {currentFilter === 'with-photos' && filteredReviews.length < allReviews.length && (
                    <span className="ml-1">com fotos</span>
                )}
            </div>

            {/* Lista de Reviews */}
            <div className="space-y-4">
                {displayedReviews.map((review) => (
                    <ReviewCard
                        key={review.id}
                        review={review}
                        onToggleHelpful={() => toggleHelpful(review.id)}
                    />
                ))}
            </div>

            {/* Botão Ver Mais */}
            {hasMore && (
                <div className="text-center">
                    <button
                        onClick={() => setShowAll(true)}
                        className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-medium rounded-xl border border-zinc-800 transition-colors"
                    >
                        Ver todas as {filteredReviews.length} avaliações
                    </button>
                </div>
            )}
        </div>
    );
}
