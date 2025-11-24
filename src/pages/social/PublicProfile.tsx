import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { UserPlus, UserCheck, Heart, MessageSquare, ArrowLeft, Users, Check, X, Grid, Lock } from 'lucide-react';
import { useSocial } from '../../context/SocialContext';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import PostCard from '../../components/social/PostCard';
import { CURRENT_USER } from '../../data/mock';

export default function PublicProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getUser, toggleFollow, toggleFriendship, addTestimonial, posts } = useSocial();
  const [testimonialText, setTestimonialText] = useState('');
  const [isWritingTestimonial, setIsWritingTestimonial] = useState(false);
  const [activeTab, setActiveTab] = useState('Posts');

  const user = getUser(id || '');
  const isOwnProfile = user?.id === CURRENT_USER.id;

  if (!user) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center text-zinc-500">
            <p>Usuário não encontrado.</p>
            <button onClick={() => navigate('/social')} className="mt-4 text-primary hover:underline">
                Voltar para o Feed
            </button>
        </div>
    );
  }

  // Filtrar posts deste usuário específico
  const userPosts = posts.filter(p => p.user.id === user.id);

  const handleSendTestimonial = () => {
    if (testimonialText.trim()) {
        addTestimonial(testimonialText, user.id);
        setTestimonialText('');
        setIsWritingTestimonial(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pt-6 px-6 pb-24">
      <button onClick={() => navigate(-1)} className="mb-6 flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
        <ArrowLeft size={20} /> Voltar
      </button>

      {/* Header do Perfil */}
      <div className="flex flex-col md:flex-row gap-8 items-start mb-10">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-zinc-800 ring-2 ring-zinc-700 flex-shrink-0">
          <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-1 space-y-4 w-full">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2 text-white">
                {user.name}
                {user.isVerified && <span className="text-blue-400 text-lg">✓</span>}
              </h1>
              <p className="text-zinc-400">{user.handle}</p>
            </div>
            
            {!isOwnProfile && (
                <div className="flex gap-3 w-full md:w-auto">
                {/* Botão Seguir */}
                <button 
                    onClick={() => toggleFollow(user.id)}
                    className={cn(
                        "flex-1 md:flex-none px-6 py-2 rounded-full font-bold transition-all flex items-center justify-center gap-2",
                        user.isFollowing 
                            ? "bg-zinc-800 text-zinc-300 border border-zinc-700 hover:bg-zinc-700" 
                            : "bg-white text-black hover:bg-zinc-200"
                    )}
                >
                    {user.isFollowing ? 'Seguindo' : 'Seguir'}
                </button>

                {/* Botão Amizade */}
                <button 
                    onClick={() => toggleFriendship(user.id)}
                    className={cn(
                        "flex-1 md:flex-none px-4 py-2 rounded-full font-bold transition-all flex items-center justify-center gap-2 border",
                        user.friendshipStatus === 'friends'
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/50"
                            : user.friendshipStatus === 'pending'
                                ? "bg-zinc-800 text-zinc-400 border-zinc-700"
                                : "bg-transparent text-zinc-300 border-zinc-600 hover:border-zinc-400"
                    )}
                >
                    {user.friendshipStatus === 'friends' && <><UserCheck size={18} /> Amigos</>}
                    {user.friendshipStatus === 'pending' && <><Users size={18} /> Pendente</>}
                    {user.friendshipStatus === 'none' && <><UserPlus size={18} /> Adicionar</>}
                </button>
                </div>
            )}
          </div>

          <div className="flex gap-6 text-sm">
            <div className="flex items-center gap-1">
              <span className="font-bold text-white">{user.followers}</span>
              <span className="text-zinc-500">seguidores</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-bold text-white">{user.following}</span>
              <span className="text-zinc-500">seguindo</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-bold text-white">{userPosts.length}</span>
              <span className="text-zinc-500">publicações</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navegação por Abas */}
      <div className="border-t border-zinc-800">
        <div className="flex gap-8">
            {['Posts', 'Depoimentos'].map((tab) => (
                <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                        "py-4 text-sm font-medium border-t-2 transition-colors px-2",
                        activeTab === tab 
                            ? "border-primary text-white" 
                            : "border-transparent text-zinc-500 hover:text-zinc-300"
                    )}
                >
                    {tab}
                </button>
            ))}
        </div>
      </div>

      <div className="py-6">
        {/* Aba de Posts */}
        {activeTab === 'Posts' && (
            <div className="space-y-6">
                {userPosts.length > 0 ? (
                    userPosts.map(post => (
                        <PostCard key={post.id} post={post} />
                    ))
                ) : (
                    <div className="text-center py-12 bg-zinc-900/30 rounded-2xl border border-zinc-800/50">
                        <Grid className="mx-auto mb-3 text-zinc-600" size={32} />
                        <p className="text-zinc-400 font-medium">Nenhuma publicação ainda</p>
                        <p className="text-zinc-500 text-sm mt-1">As publicações de {user.name} aparecerão aqui.</p>
                    </div>
                )}
            </div>
        )}

        {/* Aba de Depoimentos */}
        {activeTab === 'Depoimentos' && (
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h2 className="text-lg font-bold flex items-center gap-2 text-white">
                        <MessageSquare className="text-primary" size={20} /> 
                        O que dizem sobre {user.name.split(' ')[0]}
                    </h2>
                    
                    {/* Condicional: Só mostra botão se forem amigos e não for o próprio perfil */}
                    {!isOwnProfile && (
                        user.friendshipStatus === 'friends' ? (
                            <button 
                                onClick={() => setIsWritingTestimonial(!isWritingTestimonial)}
                                className="text-sm font-bold text-primary hover:underline"
                            >
                                {isWritingTestimonial ? 'Cancelar' : 'Escrever'}
                            </button>
                        ) : (
                            <div className="flex items-center gap-1.5 text-xs text-zinc-500 bg-zinc-900/50 px-2 py-1 rounded-lg border border-zinc-800">
                                <Lock size={12} />
                                <span>Adicione como amigo para escrever</span>
                            </div>
                        )
                    )}
                </div>

                <AnimatePresence>
                    {isWritingTestimonial && user.friendshipStatus === 'friends' && (
                        <motion.div 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 overflow-hidden"
                        >
                            <p className="text-xs text-zinc-400 mb-2">
                                Este depoimento será enviado para {user.name} e só aparecerá aqui após aprovação.
                            </p>
                            <textarea 
                                value={testimonialText}
                                onChange={(e) => setTestimonialText(e.target.value)}
                                placeholder={`O que você admira em ${user.name}?`}
                                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg p-3 text-sm focus:border-primary outline-none resize-none h-24 mb-3 text-white"
                            />
                            <div className="flex justify-end">
                                <button 
                                    onClick={handleSendTestimonial}
                                    disabled={!testimonialText.trim()}
                                    className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary/90 disabled:opacity-50 transition-colors"
                                >
                                    Enviar
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Lista de Depoimentos (Simulação) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-zinc-900/30 border border-zinc-800 p-4 rounded-xl">
                        <p className="text-zinc-300 italic text-sm mb-3">"Uma pessoa incrível, super dedicada e parceira!"</p>
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-zinc-700 rounded-full" />
                            <span className="text-xs font-bold text-zinc-500">Usuário Anônimo</span>
                        </div>
                    </div>
                    <div className="bg-zinc-900/30 border border-zinc-800 p-4 rounded-xl flex items-center justify-center text-zinc-500 text-sm min-h-[100px]">
                        Mais depoimentos em breve...
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
}
