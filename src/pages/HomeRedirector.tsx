import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '@contexts/AppContext';
import { Loader2 } from 'lucide-react';
import { DEFAULT_USER } from '@/data/defaultUser';

export default function HomeRedirector() {
  const navigate = useNavigate();
  const { currentUser, isLoading } = useApp();

  useEffect(() => {
    if (isLoading) return;

    // Se o usuário atual não é o DEFAULT_USER (convidado), redireciona para o portal dele
    if (currentUser.id !== DEFAULT_USER.id) {
      const targetPath = currentUser.accountType === 'partner' ? '/partner/portal' : '/portal';
      navigate(targetPath, { replace: true });
    } else {
      // Se é o DEFAULT_USER (convidado), redireciona para a página de login
      navigate('/login', { replace: true });
    }
  }, [currentUser, isLoading, navigate]);

  // Mostra um spinner de carregamento enquanto redireciona
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="text-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto mb-4" />
        <p className="text-zinc-400">Carregando...</p>
      </div>
    </div>
  );
}