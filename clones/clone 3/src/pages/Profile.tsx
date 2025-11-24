import React, { useState } from 'react';
import { CURRENT_USER, POSTS } from '../data/mock';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Button } from '../components/ui/button';
import { MapPin, Link as LinkIcon, Calendar, Settings } from 'lucide-react';
import { PostDisplayCard } from '../components/PostDisplayCard';

export default function Profile() {
  const [activeTab, setActiveTab] = useState<'posts' | 'testimonials'>('posts');

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-lg border p-6">
        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
          <Avatar className="h-24 w-24 border-4 border-redeOrange">
            <AvatarImage src={CURRENT_USER.avatar} />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 text-center md:text-left space-y-2">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <h1 className="text-2xl font-bold">{CURRENT_USER.name}</h1>
                <p className="text-muted-foreground">{CURRENT_USER.username}</p>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <Settings className="h-4 w-4" /> Editar Perfil
              </Button>
            </div>
            
            <p className="text-sm">{CURRENT_USER.bio}</p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-muted-foreground pt-2">
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> São Paulo, SP</span>
              <span className="flex items-center gap-1"><LinkIcon className="h-4 w-4" /> rede.social</span>
              <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> Entrou em 2025</span>
            </div>

            <div className="flex justify-center md:justify-start gap-6 pt-4 border-t mt-4">
              <div className="text-center">
                <span className="block font-bold text-lg">{CURRENT_USER.posts?.length || 12}</span>
                <span className="text-xs text-muted-foreground">Posts</span>
              </div>
              <div className="text-center">
                <span className="block font-bold text-lg">{CURRENT_USER.followers}</span>
                <span className="text-xs text-muted-foreground">Seguidores</span>
              </div>
              <div className="text-center">
                <span className="block font-bold text-lg">{CURRENT_USER.following}</span>
                <span className="text-xs text-muted-foreground">Seguindo</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b bg-white rounded-t-lg px-4">
        <button 
          onClick={() => setActiveTab('posts')}
          className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'posts' ? 'border-redeOrange text-redeOrange' : 'border-transparent text-muted-foreground'}`}
        >
          Posts
        </button>
        <button 
          onClick={() => setActiveTab('testimonials')}
          className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'testimonials' ? 'border-redeOrange text-redeOrange' : 'border-transparent text-muted-foreground'}`}
        >
          Depoimentos
        </button>
      </div>

      {/* Content */}
      <div className="space-y-4">
        {activeTab === 'posts' ? (
          POSTS.map(post => <PostDisplayCard key={post.id} post={post} />)
        ) : (
          <div className="text-center py-12 bg-white rounded-lg border">
            <p className="text-muted-foreground">Nenhum depoimento ainda.</p>
          </div>
        )}
      </div>
    </div>
  );
}
