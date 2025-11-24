import React from 'react';

interface RatingBubblesProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
  showCount?: boolean;
  count?: number;
}

export default function RatingBubbles({ rating, size = 'md', showCount = false, count }: RatingBubblesProps) {
  // TripAdvisor uses circles. 
  // We will simulate this with 5 divs that are either filled green, half, or empty white with green border.
  
  const totalBubbles = 5;
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-6 h-6'
  };

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-0.5">
        {[...Array(totalBubbles)].map((_, index) => {
          const value = index + 1;
          let bgClass = 'bg-white border border-[#00aa6c]'; // Empty
          
          if (rating >= value) {
            bgClass = 'bg-[#00aa6c] border border-[#00aa6c]'; // Full
          } else if (rating >= value - 0.5) {
            // Half filled is tricky with simple CSS classes, usually requires an SVG or specific gradient.
            // For simplicity in this clone, we'll use a gradient or just fill it if it's close.
            // Let's use a linear gradient for half.
            bgClass = 'bg-gradient-to-r from-[#00aa6c] from-50% to-white to-50% border border-[#00aa6c]';
          }

          return (
            <div 
              key={index} 
              className={`rounded-full ${sizeClasses[size]} ${bgClass}`}
            />
          );
        })}
      </div>
      {showCount && count !== undefined && (
        <span className="text-xs text-gray-500 font-medium">{count.toLocaleString('pt-BR')} avaliações</span>
      )}
    </div>
  );
}
