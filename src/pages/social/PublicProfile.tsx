import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { UserPlus, UserCheck, Heart, MessageSquare, ArrowLeft, Users, Check, X, Grid, Lock, Briefcase, Mail, Phone, Tag, Package } from 'lucide-react';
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
  const isPartnerProfile = user?.accountType === 'partner';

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
                {isPartnerProfile && <span className="text-xs text-zinc-500 ml-2 bg-zinc-800 px-2 py-1 rounded-full">Parceiro</span>}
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

          <p className="text-zinc-300 max-w-lg">
            {user.bio || 'Sem biografia.'}
          </p>

          {/* Informações de Negócio (APENAS PARA PARCEIROS) */}
          {isPartnerProfile && user.businessInfo && (
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 space-y-3 mt-6">
                <h3 className="text-sm font-bold text-primary uppercase tracking-wider flex items-center gap-2">
                    <Briefcase size={16} /> Informações do Negócio
                </h3>
                <div className="space-y-2 text-sm text-zinc-400">
                    {user.businessInfo.businessName && (
                        <p><strong className="text-white">Nome:</strong> {user.businessInfo.businessName}</p>
                    )}
                    {user.businessInfo.businessCategory && (
                        <p><strong className="text-white">Categoria:</strong> {user.businessInfo.businessCategory}</p>
                    )}
                    {user.businessInfo.servicesOffered && user.businessInfo.servicesOffered.length > 0 && (
                        <p className="flex items-center gap-2"><strong className="text-white flex-shrink-0">Serviços:</strong> 
                            <span className="flex flex-wrap gap-1">
                                {user.businessInfo.servicesOffered.map((service, idx) => (
                                    <span key={idx} className="bg-zinc-800 px-2 py-0.5 rounded-full text-xs flex items-center gap-1">
                                        <Tag size={10} /> {service}
                                    </span>
                                ))}
                            </span>
                        </p>
                    )}
                    {user.businessInfo.productsOffered && user.businessInfo.productsOffered.length > 0 && (
                        <p className="flex items-center gap-2"><strong className="text-white flex-shrink-0">Produtos:</strong> 
                            <span className="flex flex-wrap gap-1">
                                {user.businessInfo.productsOffered.map((product, idx) => (
                                    <span key={idx} className="bg-zinc-800 px-2 py-0.5 rounded-full text-xs flex items-center gap-1">
                                        <Package size={10} /> {product}
                                    </span>
                                ))}
                            </span>
                        </p>
                    )}
                    {user.businessInfo.contactEmail && (
                        <p className="flex items-center gap-2"><Mail size={16} className="text-zinc-500" /> <strong className="text-white">Email:</strong> {user.businessInfo.contactEmail}</p>
                    )}
                    {user.businessInfo.contactPhone && (
                        <p className="flex items-center gap-2"><Phone size={16} className="text-zinc-500" /> <strong className="text-white">Telefone:</strong> {user.businessInfo.contactPhone}</p>
                    )}
                </div>
            </div>
          )}

          <div className="flex gap-4 text-sm text-zinc-500">
            {user.location && (
                <span className="flex items-center gap-1"><MapPin size={14} /> {user.location}</span>
            )}
            {user.website && (
                <span className="flex items-center gap-1"><LinkIcon size={14} /> {user.website}</span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-border">
        <div className="flex gap-8 mt-[-1px] overflow-x-auto hide-scrollbar">
          {['Posts', 'Depoimentos'].map((tab, i) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 text-sm font-medium border-t-2 transition-colors whitespace-nowrap ${activeTab === tab ? 'border-primary text-white' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
            >
              {tab}
              {tab === 'Aprovações' && !isOwnProfile && (
                <span className="ml-2 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                    {/* Mock count for pending testimonials */}
                    {user.id === CURRENT_USER.id ? testimonials.filter(t => t.status === 'pending').length : 0}
                </span>
              )}
            </button>
          ))}
        </div>
        
        <div className="py-8">
          {activeTab === 'Posts' && (
             <div className="space-y-6">
                {userPosts.length > 0 ? (
                    userPosts.map(post => (
                        <PostCard key={post.id} post={post} />
                    ))
                ) : (
                    <div className="text-center text-zinc-500 py-10">Você ainda não publicou nada.</div>
                )}
             </div>
          )}

          {activeTab === 'Depoimentos' && (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Mock approved testimonials for this user */}
                {user.id === CURRENT_USER.id ? (
                    testimonials.filter(t => t.status === 'approved').length > 0 ? (
                        testimonials.filter(t => t.status === 'approved').map(t => (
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
                        <div className="col-span-2 text-center text-zinc-500">Nenhum depoimento aprovado ainda.</div>
                    )
                ) : (
                    <div className="col-span-2 text-center text-zinc-500">Nenhum depoimento disponível para este usuário.</div>
                )}
             </div>
          )}

          {/* Aba de Aprovações (APENAS PARA O PRÓPRIO PERFIL) */}
          {isOwnProfile && activeTab === 'Aprovações' && (
             <div className="space-y-4">
                <h3 className="font-bold text-lg flex items-center gap-2">
                    <MessageSquare className="text-primary" size={20} /> Pendentes de Aprovação
                </h3>
                {testimonials.filter(t => t.status === 'pending').length > 0 ? (
                    testimonials.filter(t => t.status === 'pending').map(t => (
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