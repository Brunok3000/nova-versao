import React from 'react';
import { categories } from '../data/places';
import { LayoutGrid, Utensils, Coffee, Dumbbell, ShoppingBasket, Pill, Briefcase } from 'lucide-react';
import { cn } from '../lib/utils';

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
}

const iconMap: Record<string, React.ElementType> = {
  LayoutGrid,
  Utensils,
  Coffee,
  Dumbbell,
  ShoppingBasket,
  Pill,
  Briefcase, // Adicionado ícone para Serviços
};

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="w-full overflow-x-auto pb-2 px-4 md:px-8 no-scrollbar">
      <div className="flex gap-3 min-w-max max-w-7xl mx-auto">
        {categories.map((category) => {
          const Icon = iconMap[category.icon];
          const isSelected = selectedCategory === category.id;
          
          return (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={cn(
                "flex flex-col items-center gap-2 p-3 min-w-[80px] rounded-2xl transition-all duration-300 border",
                isSelected 
                  ? "bg-orange-500 border-orange-500 text-white shadow-md scale-105" 
                  : "bg-white border-gray-100 text-gray-500 hover:bg-gray-50 hover:border-gray-200"
              )}
            >
              <div className={cn(
                "p-2 rounded-full",
                isSelected ? "bg-white/20" : "bg-gray-100"
              )}>
                {Icon && <Icon className="w-5 h-5" />}
              </div>
              <span className="text-xs font-medium">{category.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
