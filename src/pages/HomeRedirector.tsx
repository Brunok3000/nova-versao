import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Loader2 } from 'lucide-react';

export default function HomeRedirector() {
  const { currentUser, isLoading } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading) {
      if (currentUser.accountType === 'partner') {
        navigate('/partner/portal', { replace: true }); // Redireciona para /partner/portal
      } else {
        navigate('/portal', { replace: true });
      }
    }
  }, [currentUser, isLoading, navigate]);

  // Mostra um spinner de carregamento enquanto redireciona
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Loader2 className="h-10 w-10 animate-spin text-primary" />
    </div>
  );
}