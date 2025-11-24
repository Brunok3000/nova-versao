import React from 'react';
import { Outlet } from 'react-router-dom';
import PartnerSidebar from './PartnerSidebar'; // Importa a barra lateral do parceiro

export default function PartnerAppShell() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 lg:pl-64"> {/* Ajuste para o padding da sidebar */}
      <PartnerSidebar /> {/* A barra lateral do parceiro é fixa */}
      <main className="pt-4 px-4 pb-4"> {/* Conteúdo principal do parceiro */}
        <Outlet />
      </main>
    </div>
  );
}