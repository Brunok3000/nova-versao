import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Image as ImageIcon, Video, UserPlus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useSocial } from '../../context/SocialContext';
import PostCard from '../../components/social/PostCard';
import { OTHER_USERS } from '../../data/mock';

export default function PartnerSocialFeed() {
  const { currentUser } = useApp();
  const { posts, addPost } = useSocial();
  const [newPostContent, setNewPostContent] = React.useState('');

  const handlePublish = () => {
    if (newPostContent.trim()) {
      addPost(newPostContent);
      setNewPostContent('');
    }
  };

  // Filtrar posts relevantes para o parceiro (seus próprios posts e talvez de outros parceiros/clientes que ele segue)
  const partnerPosts = posts.filter(p => 
    p.user.id === currentUser.id || 
    (p.user.accountType === 'partner' && currentUser.accountType === 'partner') // Exemplo: parceiro vê posts de outros parceiros
  );

  return (
    <div className="max-w-2xl mx-auto py-6 px-4 space-y-6 pb-24">
      <h1 className="text-3xl font-bold text-white">Meu Feed Social</h1>
      <p className="text-zinc-400">Compartilhe novidades, promoções e interaja com seus clientes e outros parceiros.</p>

      {/* Create Post Widget */}
      <div className="glass p-4 rounded-2xl flex gap-4 items-start border border-zinc-800">
        <img src={currentUser.avatar} alt="Me" className="w-10 h-10 rounded-full object-cover" />
        <div className="flex-1 space-y-3">
          <textarea 
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            placeholder={`O que há de novo na ${currentUser.businessInfo?.businessName || currentUser.name}?`} 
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

      {/* Suggested Connections (Outros Parceiros ou Clientes) */}
      <div className="overflow-x-auto hide-scrollbar pb-2">
        <h2 className="text-lg font-bold text-white mb-3">Sugestões de Conexão</h2>
        <div className="flex gap-3 w-max">
          {OTHER_USERS.filter(u => u.accountType === 'user' || u.accountType === 'partner').slice(0, 4).map((user) => (
            <Link to={`/profile/${user.id}`} key={user.id} className="w-32 h-40 rounded-xl bg-zinc-900/50 border border-zinc-800 p-3 flex flex-col items-center justify-center gap-2 flex-shrink-0 hover:border-zinc-600 transition-colors cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-zinc-800 overflow-hidden">
                 <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-medium truncate w-full text-center">{user.name}</span>
              <button className="text-xs bg-white text-black px-3 py-1 rounded-full font-bold flex items-center gap-1 hover:bg-zinc-200">
                <UserPlus size={10} /> Conectar
              </button>
            </Link>
          ))}
        </div>
      </div>

      {/* Feed Posts */}
      <div className="space-y-6">
          {partnerPosts.length > 0 ? (
            partnerPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))
          ) : (
            <div className="text-center text-zinc-500 py-10">Nenhuma publicação no seu feed ainda.</div>
          )}
      </div>
    </div>
  );
}