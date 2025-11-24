import React from 'react';
import { Home, Heart, User, Compass } from 'lucide-react';
import { cn } from '../lib/utils';

interface BottomNavProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Início' },
    { id: 'explore', icon: Compass, label: 'Explorar' },
    { id: 'saved', icon: Heart, label: 'Salvos' },
    { id: 'profile', icon: User, label: 'Perfil' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 md:hidden z-50 pb-safe">
      <div className="flex justify-between items-center">
        {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
                <button 
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                        "flex flex-col items-center gap-1 transition-colors",
                        isActive ? "text-orange-500" : "text-gray-400 hover:text-gray-600"
                    )}
                >
                    <Icon className={cn("w-6 h-6", isActive && "fill-current")} />
                    <span className="text-[10px] font-medium">{tab.label}</span>
                </button>
            )
        })}
      </div>
    </div>
  );
};
