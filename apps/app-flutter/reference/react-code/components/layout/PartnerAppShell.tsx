
import { Outlet } from 'react-router-dom';
import PartnerSidebar from './PartnerSidebar';
import PartnerMobileHeader from './PartnerMobileHeader';
import PartnerBottomNavigationBar from './PartnerBottomNavigationBar';
import { useIsMobile } from '@/hooks/useIsMobile';

export default function PartnerAppShell() {
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen bg-background text-zinc-100">
      {isMobile ? (
        <>
          <PartnerMobileHeader />
          <main className="pt-16 px-4 pb-24">
            <Outlet />
          </main>
          <PartnerBottomNavigationBar />
        </>
      ) : (
        <div className="md:pl-20 lg:pl-64">
          <PartnerSidebar />
          <main className="pt-4 px-4 pb-4">
            <Outlet />
          </main>
        </div>
      )}
    </div>
  );
}