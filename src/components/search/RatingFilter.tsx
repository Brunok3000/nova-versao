import { Star } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface RatingFilterProps {
    selectedRating: number | null;
    onRatingChange: (rating: number | null) => void;
}

const RATING_OPTIONS = [
    { stars: 5, label: '5 estrelas' },
    { stars: 4, label: '4+ estrelas' },
    { stars: 3, label: '3+ estrelas' },
    { stars: 2, label: '2+ estrelas' },
    { stars: 1, label: '1+ estrela' },
];

export default function RatingFilter({
    selectedRating,
    onRatingChange,
}: RatingFilterProps) {
    return (
        <div className="space-y-3">
            <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                <Star size={14} fill="currentColor" />
                Avaliação Mínima
            </label>

            <div className="space-y-2">
                {RATING_OPTIONS.map((option) => (
                    <button
                        key={option.stars}
                        onClick={() =>
                            onRatingChange(
                                selectedRating === option.stars ? null : option.stars
                            )
                        }
                        className={cn(
                            'w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all',
                            selectedRating === option.stars
                                ? 'bg-primary/20 border-2 border-primary'
                                : 'bg-zinc-900/50 border border-zinc-700 hover:bg-zinc-800 hover:border-zinc-600'
                        )}
                    >
                        <div className="flex items-center gap-3">
                            <div className="flex gap-0.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        size={14}
                                        className={cn(
                                            i < option.stars
                                                ? 'text-yellow-500 fill-yellow-500'
                                                : 'text-zinc-600'
                                        )}
                                    />
                                ))}
                            </div>
                            <span
                                className={cn(
                                    'text-sm font-medium',
                                    selectedRating === option.stars
                                        ? 'text-white'
                                        : 'text-zinc-400'
                                )}
                            >
                                {option.label}
                            </span>
                        </div>

                        {selectedRating === option.stars && (
                            <div className="w-2 h-2 rounded-full bg-primary" />
                        )}
                    </button>
                ))}

                {selectedRating && (
                    <button
                        onClick={() => onRatingChange(null)}
                        className="w-full text-xs text-zinc-500 hover:text-zinc-300 py-2 transition-colors"
                    >
                        Limpar filtro
                    </button>
                )}
            </div>
        </div>
    );
}
