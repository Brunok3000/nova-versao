import React from 'react';
import { Outlet } from 'react-router-dom';
import PartnerSidebar from '../components/PartnerSidebar';

interface PartnerLayoutProps {
  children?: React.ReactNode; // 'children' é opcional quando usando <Outlet />
}

export default function PartnerLayout({ children }: PartnerLayoutProps) {
  return (
    <div className="flex h-screen bg-zinc-950 text-white">
      <PartnerSidebar />
      <main className="flex-1 overflow-y-auto">
        {children || <Outlet />} {/* Renderiza children ou Outlet */}
      </main>
    </div>
  );
}