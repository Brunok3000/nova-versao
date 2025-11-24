import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Heart, MessageCircle, Share2, MoreHorizontal, Send } from 'lucide-react';
import { Input } from './ui/input';
import { Post } from '../types';

interface PostProps {
  post: Post;
}

export function PostDisplayCard({ post }: PostProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [showComments, setShowComments] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      setLikesCount(prev => prev - 1);
    } else {
      setLikesCount(prev => prev + 1);
    }
    setIsLiked(!isLiked);
  };

  return (
    <Card className="mb-6">
      <CardHeader className="flex flex-row items-center gap-4 p-4 pb-2">
        <Avatar>
          <AvatarImage src={post.author.avatar} />
          <AvatarFallback>{post.author.name[0]}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <p className="text-sm font-semibold">{post.author.name}</p>
          <p className="text-xs text-muted-foreground">{post.timestamp}</p>
        </div>
        <Button variant="ghost" size="icon" className="ml-auto">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </CardHeader>
      
      <CardContent className="p-4 pt-2 space-y-3">
        <p className="text-sm leading-relaxed">{post.content}</p>
        {post.image && (
          <div className="rounded-md overflow-hidden">
            <img src={post.image} alt="Post content" className="w-full h-auto object-cover max-h-[500px]" />
          </div>
        )}
      </CardContent>

      <CardFooter className="flex flex-col p-0">
        <div className="flex w-full items-center justify-between p-2 px-4 border-t">
          <Button 
            variant="ghost" 
            size="sm" 
            className={`gap-2 ${isLiked ? 'text-red-500 hover:text-red-600' : 'text-muted-foreground'}`}
            onClick={handleLike}
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
            <span>{likesCount}</span>
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm" 
            className="gap-2 text-muted-foreground"
            onClick={() => setShowComments(!showComments)}
          >
            <MessageCircle className="h-4 w-4" />
            <span>{post.comments}</span>
          </Button>
          
          <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
            <Share2 className="h-4 w-4" />
            <span>{post.shares}</span>
          </Button>
        </div>

        {showComments && (
          <div className="w-full bg-gray-50 p-4 border-t space-y-4">
            <div className="flex gap-2">
              <Input placeholder="Escreva um comentário..." className="bg-white" />
              <Button size="icon" className="bg-redeOrange hover:bg-redeOrange-dark">
                <Send className="h-4 w-4" />
              </Button>
            </div>
            {/* Mock Comments */}
            <div className="space-y-3">
              <div className="flex gap-2 text-sm">
                <span className="font-bold">Maria Souza:</span>
                <span className="text-gray-600">Adorei! Muito bom.</span>
              </div>
            </div>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
