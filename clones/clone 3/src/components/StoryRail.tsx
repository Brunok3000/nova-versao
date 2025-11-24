import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Plus } from 'lucide-react';
import { CURRENT_USER } from '../data/mock';

export function StoryRail() {
  const stories = [
    { id: 1, name: "Seu Story", img: CURRENT_USER.avatar, isUser: true },
    { id: 2, name: "Méqui", img: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
    { id: 3, name: "Sushi House", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
    { id: 4, name: "Ana Clara", img: "https://i.pravatar.cc/150?u=a042581f4e29026024d" },
    { id: 5, name: "Coco Bambu", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80" },
  ];

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 mb-4 scrollbar-hide px-1">
      {stories.map((story) => (
        <div key={story.id} className="flex flex-col items-center space-y-1 min-w-[72px] cursor-pointer group">
          <div className={`relative p-[2px] rounded-full ${story.isUser ? '' : 'bg-gradient-to-tr from-redeOrange to-purple-500'}`}>
            <Avatar className="h-16 w-16 border-2 border-background">
              <AvatarImage src={story.img} />
              <AvatarFallback>{story.name[0]}</AvatarFallback>
            </Avatar>
            {story.isUser && (
              <div className="absolute bottom-0 right-0 bg-redeOrange text-white rounded-full p-1 border-2 border-background">
                <Plus className="h-3 w-3" />
              </div>
            )}
          </div>
          <span className="text-xs text-muted-foreground font-medium truncate w-full text-center">
            {story.name}
          </span>
        </div>
      ))}
    </div>
  );
}
