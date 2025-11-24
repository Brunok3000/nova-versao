import React, { useState } from 'react';
import { Settings, MapPin, Link as LinkIcon, MessageSquare, Check, X } from 'lucide-react';
import { useSocial } from '../context/SocialContext';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PostCard from '../components/social/PostCard';

export default function Profile() {
  const { testimonials, approveTestimonial, rejectTestimonial, posts } = useSocial();
  const { currentUser } = useApp();
  const [activeTab, setActiveTab] = useState('Posts');

  // Filter testimonials *for* the current user
  const myTestimonials = testimonials.filter(t => t.toUserId === currentUser.id);
  const pendingTestimonials = myTestimonials.filter(t => t.status === 'pending');
  const approvedTestimonials = myTestimonials.filter(t => t.status === 'approved');
  
  // Filtrar posts do usuário atual
  const myPosts = posts.filter(p => p.user.id === currentUser.id);

  return (
    <div className="max-w-4xl mx-auto pt-10 px-6 pb-24">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-surfaceHighlight ring-2 ring-primary/20">
          <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-1 space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold">{currentUser.name}</h1>
              <p className="text-zinc-400">{currentUser.handle}</p>
            </div>
            <Link to="/settings" className="p-2 hover:bg-surfaceHighlight rounded-full transition-colors">
              <Settings className="text-zinc-400" />
            </Link>
          </div>

          <div className="flex gap-6 text-sm">
            <div className="flex items-center gap-1">
              <span className="font-bold text-white">{currentUser.followers}</span>
              <span className="text-zinc-500">seguidores</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-bold text-white">{currentUser.following}</span>
              <span className="text-zinc-500">seguindo</span>
            </div>
          </div>

          <p className="text-zinc-300 max-w-lg">
            {currentUser.bio || 'Sem biografia.'}
          </p>

          <div className="flex gap-4 text-sm text-zinc-500">
            {currentUser.location && (
                <span className="flex items-center gap-1"><MapPin size={14} /> {currentUser.location}</span>
            )}
            {currentUser.website && (
                <span className="flex items-center gap-1"><LinkIcon size={14} /> {currentUser.website}</span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-border">
        <div className="flex gap-8 mt-[-1px] overflow-x-auto hide-scrollbar">
          {['Posts', 'Depoimentos', 'Aprovações'].map((tab, i) => ( // Keep 'Aprovações' for own profile to manage
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 text-sm font-medium border-t-2 transition-colors whitespace-nowrap ${activeTab === tab ? 'border-primary text-white' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
            >
              {tab}
              {tab === 'Aprovações' && pendingTestimonials.length > 0 && (
                <span className="ml-2 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                    {pendingTestimonials.length}
                </span>
              )}
            </button>
          ))}
        </div>
        
        <div className="py-8">
          {activeTab === 'Posts' && (
             <div className="space-y-6">
                {myPosts.length > 0 ? (
                    myPosts.map(post => (
                        <PostCard key={post.id} post={post} />
                    ))
                ) : (
                    <div className="text-center text-zinc-500 py-10">Você ainda não publicou nada.</div>
                )}
             </div>
          )}

          {activeTab === 'Depoimentos' && (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {approvedTestimonials.length > 0 ? (
                    approvedTestimonials.map(t => (
                        <div key={t.id} className="bg-zinc-900/30 border border-zinc-800 p-5 rounded-xl">
                            <p className="text-zinc-200 italic mb-4">"{t.content}"</p>
                            <div className="flex items-center gap-3">
                                <img src={t.author.avatar} className="w-8 h-8 rounded-full object-cover" />
                                <div>
                                    <p className="text-sm font-bold">{t.author.name}</p>
                                    <p className="text-xs text-zinc-500">{t.timestamp}</p>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-2 text-center text-zinc-500">Você ainda não tem depoimentos aprovados.</div>
                )}
             </div>
          )}

          {activeTab === 'Aprovações' && (
             <div className="space-y-4">
                <h3 className="font-bold text-lg flex items-center gap-2">
                    <MessageSquare className="text-primary" size={20} /> Pendentes de Aprovação
                </h3>
                {pendingTestimonials.length > 0 ? (
                    pendingTestimonials.map(t => (
                        <motion.div 
                            key={t.id}
                            layout
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                        >
                            <div className="flex gap-4">
                                <img src={t.author.avatar} className="w-10 h-10 rounded-full object-cover" />
                                <div>
                                    <p className="text-sm text-zinc-400 mb-1">De <strong className="text-white">{t.author.name}</strong>:</p>
                                    <p className="text-zinc-200 italic">"{t.content}"</p>
                                </div>
                            </div>
                            <div className="flex gap-2 w-full md:w-auto">
                                <button 
                                    onClick={() => rejectTestimonial(t.id)}
                                    className="flex-1 md:flex-none px-4 py-2 rounded-lg border border-zinc-700 text-zinc-400 hover:bg-zinc-800 hover:text-red-400 transition-colors flex items-center justify-center gap-2"
                                >
                                    <X size={16} /> Recusar
                                </button>
                                <button 
                                    onClick={() => approveTestimonial(t.id)}
                                    className="flex-1 md:flex-none px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                                >
                                    <Check size={16} /> Aprovar
                                </button>
                            </div>
                        </motion.div>
                    ))
                ) : (
                    <p className="text-zinc-500">Nenhum depoimento pendente.</p>
                )}
             </div>
          )}
        </div>
      </div>
    </div>
  );
}