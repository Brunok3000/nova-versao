import React from 'react';
import { useIsMobile } from '../../hooks/useIsMobile';
import { AppHeader } from './AppHeader';
import { BottomNavigationBar } from './BottomNavigationBar';
import { LeftSidebar } from './LeftSidebar';
import { RightSidebar } from './RightSidebar';
import { Outlet, useLocation } from 'react-router-dom';
import GlobalNavbar from '../GlobalNavbar';

export default function MainLayout() {
  const isMobile = useIsMobile();
  const location = useLocation();
  const path = location.pathname;
  
  // Lógica para determinar o layout baseado na rota
  const isSocialRoute = path === '/social' || path.startsWith('/social/');
  const isPortal = path === '/';
  
  // Título dinâmico para Mobile Header
  const getTitle = () => {
    if (path === '/') return 'Rede';
    if (path.startsWith('/delivery')) return 'Delivery';
    if (path.startsWith('/events')) return 'Eventos';
    if (path.startsWith('/travel')) return 'Viagens';
    if (path.startsWith('/social')) return 'Social';
    if (path === '/profile') return 'Perfil';
    return 'Rede';
  };

  // --- MOBILE LAYOUT ---
  if (isMobile) {
    return (
      <div className="min-h-screen bg-background pb-20">
        {/* Header Fixo Mobile */}
        <AppHeader 
            title={getTitle()} 
            leftContent={isPortal ? 'avatar' : 'backButton'} 
            showBackButton={!isPortal}
        />
        
        <main className="p-0">
          <Outlet />
        </main>
        
        {/* Navegação Inferior Mobile */}
        <BottomNavigationBar />
      </div>
    );
  }

  // --- DESKTOP LAYOUT ---
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar Global Desktop (Substitui o AppHeader simples no Desktop para ter os links do topo) */}
      <GlobalNavbar />
      
      {isSocialRoute ? (
        // Layout de 3 Colunas APENAS para a Rede Social
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-12 gap-6">
            <div className="col-span-3 hidden lg:block">
            <LeftSidebar />
            </div>
            <main className="col-span-12 lg:col-span-6">
            <Outlet />
            </main>
            <div className="col-span-3 hidden lg:block">
            <RightSidebar />
            </div>
        </div>
      ) : (
        // Layout Full Width para Portal, Delivery, Eventos, Viagens
        // Isso permite que os banners e grids desses clones ocupem o espaço necessário
        <main className="w-full">
            <Outlet />
        </main>
      )}
    </div>
  );
}
