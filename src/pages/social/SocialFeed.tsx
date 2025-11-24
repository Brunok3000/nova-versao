import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Video, Search, UserPlus, X, Paperclip } from 'lucide-react';
import { useSocial } from '../../context/SocialContext';
import { useApp } from '../../context/AppContext';
import PostCard from '../../components/social/PostCard';

export default function SocialFeed() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { posts, addPost } = useSocial();
  const { currentUser } = useApp();
  const [newPostContent, setNewPostContent] = useState('');

  const handlePublish = () => {
    if (newPostContent.trim()) {
      addPost(newPostContent);
      setNewPostContent('');
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-6 px-4 space-y-6 pb-24">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6 relative h-12">
        <AnimatePresence mode="wait">
          {!isSearchOpen ? (
            <motion.div 
              key="title"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute left-0 flex items-center gap-3"
            >
              <Link to="/profile" className="relative group">
                <img 
                    src={currentUser.avatar} 
                    alt="Meu Perfil" 
                    className="w-10 h-10 rounded-full object-cover border-2 border-transparent group-hover:border-primary transition-all" 
                />
              </Link>
              <h1 className="text-2xl font-bold">Feed</h1>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="flex items-center gap-2 ml-auto w-full justify-end">
          <AnimatePresence>
            {isSearchOpen && (
              <motion.input
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: '100%', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                type="text"
                placeholder="Buscar pessoas..."
                className="bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2 text-sm focus:border-primary outline-none"
                autoFocus
              />
            )}
          </AnimatePresence>
          
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-2 bg-zinc-800 rounded-full hover:bg-zinc-700 transition-colors flex-shrink-0 z-10"
          >
            {isSearchOpen ? <X size={20} /> : <Search size={20} />}
          </button>
        </div>
      </div>

      {/* Create Post Widget */}
      <div className="glass p-4 rounded-2xl flex gap-4 items-start border border-zinc-800">
        <img src={currentUser.avatar} alt="Me" className="w-10 h-10 rounded-full object-cover" />
        <div className="flex-1 space-y-3">
          <textarea 
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            placeholder={`No que você está pensando, ${currentUser.name.split(' ')[0]}?`} 
            className="w-full bg-transparent resize-none focus:outline-none text-zinc-200 placeholder:text-zinc-500 min-h-[60px]"
          />
          <div className="flex justify-between items-center pt-2 border-t border-zinc-800">
            <div className="flex items-center gap-1">
                <button className="text-zinc-400 hover:text-primary hover:bg-primary/10 p-2 rounded-lg transition-colors flex items-center gap-2" title="Adicionar Foto">
                    <ImageIcon size={20} />
                </button>
                <button className="text-zinc-400 hover:text-blue-400 hover:bg-blue-500/10 p-2 rounded-lg transition-colors flex items-center gap-2" title="Adicionar Vídeo">
                    <Video size={20} />
                </button>
            </div>
            <button 
              onClick={handlePublish}
              disabled={!newPostContent.trim()}
              className="bg-primary text-white px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Publicar
            </button>
          </div>
        </div>
      </div>

      {/* Suggested Users (Simulado) */}
      <div className="overflow-x-auto hide-scrollbar pb-2">
        <div className="flex gap-3 w-max">
          {['u2', 'u3'].map((uid) => (
            <Link to={`/profile/${uid}`} key={uid} className="w-32 h-40 rounded-xl bg-zinc-900/50 border border-zinc-800 p-3 flex flex-col items-center justify-center gap-2 flex-shrink-0 hover:border-zinc-600 transition-colors cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-zinc-800 overflow-hidden">
                 <img src={`https://i.pravatar.cc/150?u=${uid}`} alt="User" className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-medium truncate w-full text-center">Ver Perfil</span>
              <button className="text-xs bg-white text-black px-3 py-1 rounded-full font-bold flex items-center gap-1 hover:bg-zinc-200">
                <UserPlus size={10} /> Visitar
              </button>
            </Link>
          ))}
        </div>
      </div>

      {/* Feed Posts */}
      <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
      </div>
    </div>
  );
}
