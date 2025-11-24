import React from 'react';
import { categories } from '../data/menu';
import { cn } from '../lib/utils';
import { Category } from '../types';

interface CategoryNavProps {
  activeCategory: string;
  onSelectCategory: (category: Category) => void;
}

export function CategoryNav({ activeCategory, onSelectCategory }: CategoryNavProps) {
  return (
    <div className="w-full overflow-x-auto pb-4 pt-2 scrollbar-hide">
      <div className="flex gap-3 px-4 min-w-max">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id as Category)}
            className={cn(
              "px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
              activeCategory === cat.id
                ? "bg-gray-900 text-white border-gray-900 shadow-md transform scale-105"
                : "bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:bg-gray-50"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
}
