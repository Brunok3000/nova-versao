import React from 'react';
import { POSTS } from '../../data/mock';
import { MessageCircle, Share2, Heart, Image, Smile, Video, MoreHorizontal, Send } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '../../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../../components/ui/avatar';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { StoryRail } from '../../components/StoryRail';
import { PostDisplayCard } from '../../components/PostDisplayCard';

export default function SocialFeed() {
  // O Layout (MainLayout) já cuida das colunas laterais (LeftSidebar e RightSidebar).
  // Aqui focamos apenas no conteúdo central do Feed.

  return (
    <div className="space-y-6 pb-20">
      {/* Stories no topo do feed */}
      <StoryRail />

      {/* Create Post Widget */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-3 mb-4">
            <Avatar>
              <AvatarImage src="https://i.pravatar.cc/150?u=dualite" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex-grow">
              <Input 
                placeholder="No que você está pensando, Dualite?" 
                className="bg-gray-50 border-none focus-visible:ring-1 focus-visible:ring-redeOrange/50 h-10 rounded-full px-4 cursor-pointer hover:bg-gray-100 transition-colors"
              />
            </div>
          </div>
          <div className="border-t pt-3 flex justify-between px-2">
            <Button variant="ghost" size="sm" className="flex-1 gap-2 text-gray-600 hover:bg-gray-50 hover:text-red-500">
              <Video className="h-5 w-5 text-red-500" /> 
              <span className="hidden sm:inline font-medium">Ao vivo</span>
            </Button>
            <Button variant="ghost" size="sm" className="flex-1 gap-2 text-gray-600 hover:bg-gray-50 hover:text-green-500">
              <Image className="h-5 w-5 text-green-500" /> 
              <span className="hidden sm:inline font-medium">Foto/Vídeo</span>
            </Button>
            <Button variant="ghost" size="sm" className="flex-1 gap-2 text-gray-600 hover:bg-gray-50 hover:text-yellow-500">
              <Smile className="h-5 w-5 text-yellow-500" /> 
              <span className="hidden sm:inline font-medium">Sentimento</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Posts Feed */}
      <div className="space-y-6">
        {POSTS.map(post => (
          <PostDisplayCard key={post.id} post={post} />
        ))}
      </div>
      
      {/* End of Feed Message */}
      <div className="text-center py-8 text-muted-foreground text-sm">
        <p>Você viu todas as atualizações recentes.</p>
      </div>
    </div>
  );
}
