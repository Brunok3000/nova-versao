import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Menu } from 'lucide-react';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { CURRENT_USER } from '../../data/mock';

interface AppHeaderProps {
  title?: string;
  showBackButton?: boolean;
  leftContent?: 'avatar' | 'backButton';
  rightActions?: React.ReactNode;
}

export function AppHeader({ title, showBackButton, leftContent = 'backButton', rightActions }: AppHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 h-16 flex items-center px-4 justify-between">
      <div className="flex items-center gap-3">
        {leftContent === 'backButton' && (showBackButton || window.history.length > 2) ? (
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
        ) : leftContent === 'avatar' ? (
           <Avatar className="h-8 w-8 cursor-pointer" onClick={() => navigate('/profile')}>
             <AvatarImage src={CURRENT_USER.avatar} />
             <AvatarFallback>U</AvatarFallback>
           </Avatar>
        ) : null}
        
        <h1 className="text-lg font-bold text-foreground truncate">{title || 'Rede'}</h1>
      </div>

      <div className="flex items-center gap-2">
        {rightActions}
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
