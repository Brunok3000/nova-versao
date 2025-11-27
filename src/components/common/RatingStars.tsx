import { Star } from 'lucide-react';
import { cn } from '../../lib/utils';

interface RatingStarsProps {
    rating: number;
    maxRating?: number;
    size?: 'sm' | 'md' | 'lg';
    interactive?: boolean;
    onChange?: (rating: number) => void;
    showCount?: boolean;
    count?: number;
}

const SIZE_CLASSES = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
};

export default function RatingStars({
    rating,
    maxRating = 5,
    size = 'md',
    interactive = false,
    onChange,
    showCount = false,
    count
}: RatingStarsProps) {
    const handleClick = (value: number) => {
        if (interactive && onChange) {
            onChange(value);
        }
    };

    const stars = Array.from({ length: maxRating }, (_, i) => i + 1);

    return (
        <div className="flex items-center gap-1">
            <div className="flex items-center gap-0.5">
                {stars.map((star) => {
                    const filled = star <= Math.floor(rating);
                    const half = star === Math.ceil(rating) && rating % 1 >= 0.5;

                    return (
                        <button
                            key={star}
                            type="button"
                            disabled={!interactive}
                            onClick={() => handleClick(star)}
                            className={cn(
                                'relative inline-flex transition-transform',
                                interactive && 'hover:scale-110 cursor-pointer',
                                !interactive && 'cursor-default'
                            )}
                        >
                            <Star
                                className={cn(
                                    SIZE_CLASSES[size],
                                    'transition-colors',
                                    filled || half ? 'text-yellow-500' : 'text-zinc-700',
                                    interactive && 'hover:text-yellow-400'
                                )}
                                fill={filled || half ? 'currentColor' : 'none'}
                            />
                            {half && (
                                <div className="absolute inset-0 overflow-hidden w-1/2">
                                    <Star
                                        className={cn(SIZE_CLASSES[size], 'text-yellow-500')}
                                        fill="currentColor"
                                    />
                                </div>
                            )}
                        </button>
                    );
                })}
            </div>
            {showCount && count !== undefined && (
                <span className="text-sm text-zinc-500 ml-1">({count})</span>
            )}
        </div>
    );
}
