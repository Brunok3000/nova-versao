import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import PartnerSidebar from './PartnerSidebar';
import PartnerMobileHeader from './PartnerMobileHeader';
import PartnerBottomNavigationBar from './PartnerBottomNavigationBar';
import { useIsMobile } from '@/hooks/useIsMobile';

export default function PartnerAppShell() {
  const isMobile = useIsMobile();
  const location = useLocation();

  // Determine if the sidebar should be simplified based on the current route
  const isSimplifiedSidebarRoute = [
    '/partner/profile',
    '/partner/portal',
    '/partner/settings',
    '/partner/social-feed',
  ].includes(location.pathname);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {isMobile ? (
        <>
          <PartnerMobileHeader />
          <main className="pt-16 px-4 pb-24"> {/* Adjust padding for mobile header and bottom nav */}
            <Outlet />
          </main>
          <PartnerBottomNavigationBar />
        </>
      ) : (
        <div className="lg:pl-64"> {/* Adjust padding for desktop sidebar */}
          <PartnerSidebar simplified={isSimplifiedSidebarRoute} />
          <main className="pt-4 px-4 pb-4">
            <Outlet />
          </main>
        </div>
      )}
    </div>
  );
}