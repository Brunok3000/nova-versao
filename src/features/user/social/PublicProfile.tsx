import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { UserPlus, UserCheck, ArrowLeft, Users, Briefcase, Mail, Phone, Package, MapPin, Link as LinkIcon, Calendar, Bike, Zap, Clock, Building2 } from 'lucide-react';
import { useSocial } from '@contexts/SocialContext';
import { useApp } from '@contexts/AppContext';
import { cn } from '@lib/utils';

import PostCard from '@components/social/PostCard';

export default function PublicProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useApp();
  const { getUser, toggleFollow, toggleFriendship, posts } = useSocial();
  const [activeTab, setActiveTab] = useState('Posts');

  const user = getUser(id || '');
  const isOwnProfile = user?.id === currentUser.id;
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

  // Filter posts from this specific user
  const userPosts = posts.filter(p => p.user.id === user.id);
  // Filter testimonials *for* this specific user (only approved ones for public view)
  const userApprovedTestimonials = MY_TESTIMONIALS.filter(t => t.toUserId === user.id && t.status === 'approved');

  // Mapeamento de serviços para rotas e ícones
  const SERVICE_ROUTES: Record<string, { route: (ownerId?: string) => string; icon: any; label: string; color: string }> = {
    'reserva-mesa': { route: (id) => `/delivery/${id}`, icon: Calendar, label: 'Reserva de Mesa', color: 'bg-blue-500/10 text-blue-400 border-blue-500/30 hover:bg-blue-500/20' },
    'delivery': { route: (id) => `/delivery/${id}`, icon: Bike, label: 'Delivery', color: 'bg-orange-500/10 text-orange-400 border-orange-500/30 hover:bg-orange-500/20' },
    'venda-ingressos': { route: (id) => `/events/${id}`, icon: Zap, label: 'Venda de Ingressos', color: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/20' },
    'agendamento': { route: (id) => `/services/${id}`, icon: Clock, label: 'Agendamento de Serviços', color: 'bg-purple-500/10 text-purple-400 border-purple-500/30 hover:bg-purple-500/20' },
    'reserva-quartos': { route: (id) => `/travel/${id}`, icon: Building2, label: 'Reserva de Quartos', color: 'bg-green-500/10 text-green-400 border-green-500/30 hover:bg-green-500/20' },
    'venda-online': { route: (id) => `/shop/${id}`, icon: Package, label: 'Venda Online', color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30 hover:bg-indigo-500/20' },
    'consultoria': { route: (id) => `/services/${id}`, icon: Briefcase, label: 'Consultoria', color: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30 hover:bg-cyan-500/20' },
    'atendimento-presencial': { route: (id) => `/delivery/${id}`, icon: Users, label: 'Atendimento Presencial', color: 'bg-pink-500/10 text-pink-400 border-pink-500/30 hover:bg-pink-500/20' },
    'aulas-cursos': { route: (id) => `/services/${id}`, icon: Clock, label: 'Aulas e Cursos', color: 'bg-teal-500/10 text-teal-400 border-teal-500/30 hover:bg-teal-500/20' },
    'aluguel-espaco': { route: (id) => `/events/${id}`, icon: Building2, label: 'Aluguel de Espaço', color: 'bg-rose-500/10 text-rose-400 border-rose-500/30 hover:bg-rose-500/20' },
    'fotografia': { route: (id) => `/services/${id}`, icon: Zap, label: 'Fotografia', color: 'bg-amber-500/10 text-amber-400 border-amber-500/30 hover:bg-amber-500/20' },
    'buffet-catering': { route: (id) => `/delivery/${id}`, icon: Package, label: 'Buffet e Catering', color: 'bg-red-500/10 text-red-400 border-red-500/30 hover:bg-red-500/20' },
    'transporte': { route: (id) => `/services/${id}`, icon: Bike, label: 'Serviço de Transporte', color: 'bg-sky-500/10 text-sky-400 border-sky-500/30 hover:bg-sky-500/20' },
    'personal-trainer': { route: (id) => `/services/${id}`, icon: Users, label: 'Personal Trainer', color: 'bg-lime-500/10 text-lime-400 border-lime-500/30 hover:bg-lime-500/20' },
    'manicure-pedicure': { route: (id) => `/services/${id}`, icon: Clock, label: 'Manicure e Pedicure', color: 'bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/30 hover:bg-fuchsia-500/20' },
    'corte-cabelo': { route: (id) => `/services/${id}`, icon: Clock, label: 'Corte de Cabelo', color: 'bg-violet-500/10 text-violet-400 border-violet-500/30 hover:bg-violet-500/20' },
    'limpeza': { route: (id) => `/services/${id}`, icon: Briefcase, label: 'Serviço de Limpeza', color: 'bg-slate-500/10 text-slate-400 border-slate-500/30 hover:bg-slate-500/20' },
    'reparos': { route: (id) => `/services/${id}`, icon: Zap, label: 'Serviço de Reparos', color: 'bg-zinc-600/20 text-zinc-300 border-zinc-600/50 hover:bg-zinc-600/30' },
    'instalacao': { route: (id) => `/services/${id}`, icon: Package, label: 'Serviço de Instalação', color: 'bg-orange-600/10 text-orange-300 border-orange-600/30 hover:bg-orange-600/20' },
    'consultoria-digital': { route: (id) => `/services/${id}`, icon: Briefcase, label: 'Consultoria Digital', color: 'bg-blue-600/10 text-blue-300 border-blue-600/30 hover:bg-blue-600/20' },
    'coaching': { route: (id) => `/services/${id}`, icon: Users, label: 'Coaching', color: 'bg-purple-600/10 text-purple-300 border-purple-600/30 hover:bg-purple-600/20' },
    'eventos-corporativos': { route: (id) => `/events/${id}`, icon: Calendar, label: 'Eventos Corporativos', color: 'bg-green-600/10 text-green-300 border-green-600/30 hover:bg-green-600/20' },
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
                  <div className="space-y-3">
                    <p className="flex items-center gap-2"><strong className="text-white flex-shrink-0">Serviços Disponíveis:</strong></p>
                    <div className="flex flex-wrap gap-2">
                      {user.businessInfo.servicesOffered.map((serviceId: string) => {
                        const service = SERVICE_ROUTES[serviceId];
                        if (!service) return null;
                        const Icon = service.icon;
                        return (
                          <Link
                            key={serviceId}
                            to={service.route(user.id)}
                            className={cn(
                              "flex items-center gap-2 px-3 py-2 rounded-lg border transition-all font-medium text-sm",
                              service.color
                            )}
                          >
                            <Icon size={16} />
                            {service.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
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
          {['Posts', 'Depoimentos'].map((tab) => ( // Removed 'Aprovações'
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 text-sm font-medium border-t-2 transition-colors whitespace-nowrap ${activeTab === tab ? 'border-primary text-white' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
            >
              {tab}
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
                <div className="text-center text-zinc-500 py-10">Este usuário ainda não publicou nada.</div>
              )}
            </div>
          )}

          {activeTab === 'Depoimentos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {userApprovedTestimonials.length > 0 ? (
                userApprovedTestimonials.map(t => (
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
                <div className="col-span-2 text-center text-zinc-500">Nenhum depoimento disponível para este usuário.</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}