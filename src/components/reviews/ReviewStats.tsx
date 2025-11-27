import { ReviewStats as ReviewStatsType } from '../../types';
import RatingStars from '../common/RatingStars';
import { cn } from '../../lib/utils';

interface ReviewStatsProps {
    stats: ReviewStatsType;
    compact?: boolean;
}

export default function ReviewStats({ stats, compact = false }: ReviewStatsProps) {
    if (stats.count === 0) {
        return (
            <div className="text-center py-8 text-zinc-500">
                <p>Nenhuma avaliação ainda</p>
            </div>
        );
    }



    return (
        <div className={cn(
            "bg-zinc-900/50 border border-zinc-800 rounded-xl",
            compact ? "p-4" : "p-6"
        )}>
            <div className="flex items-start gap-6">
                {/* Média Geral */}
                <div className="flex flex-col items-center">
                    <div className="text-5xl font-bold text-white mb-2">
                        {stats.average.toFixed(1)}
                    </div>
                    <RatingStars rating={stats.average} size="md" />
                    <p className="text-sm text-zinc-500 mt-2">
                        {stats.count} {stats.count === 1 ? 'avaliação' : 'avaliações'}
                    </p>
                </div>

                {/* Distribuição */}
                <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map((star) => {
                        const count = stats.distribution[star] || 0;
                        const percentage = stats.count > 0 ? (count / stats.count) * 100 : 0;

                        return (
                            <div key={star} className="flex items-center gap-3">
                                <div className="flex items-center gap-1 w-12">
                                    <span className="text-sm font-medium">{star}</span>
                                    <span className="text-yellow-500">★</span>
                                </div>

                                <div className="flex-1 h-3 bg-zinc-800 rounded-full overflow-hidden">
                                    <div
                                        className={cn(
                                            "h-full rounded-full transition-all duration-500",
                                            star === 5 && "bg-emerald-500",
                                            star === 4 && "bg-blue-500",
                                            star === 3 && "bg-yellow-500",
                                            star === 2 && "bg-orange-500",
                                            star === 1 && "bg-red-500"
                                        )}
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>

                                <span className="text-sm text-zinc-500 w-12 text-right">
                                    {count}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
