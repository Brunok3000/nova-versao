import { NavLink, useLocation } from 'react-router-dom';
import { Home, ShoppingCart, List, DollarSign, Star, Percent, Calendar, MessageSquare, BarChart2, Zap, User, Settings, LifeBuoy, LogOut, GalleryHorizontal, Briefcase } from 'lucide-react';
import { cn } from "@/lib/utils";
import { PARTNER_USER } from '@/data/mock'; // Mock user
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const NAV_LINKS = {
  main: [
    { to: '/partner/portal', label: 'Portal Parceiro', icon: Home },
    { to: '/partner/orders', label: 'Pedidos', icon: ShoppingCart },
    { to: '/partner/chat', label: 'Mensagens', icon: MessageSquare, badge: 3 },
  ],
  storeManagement: [
    { to: '/partner/profile', label: 'Perfil da Loja', icon: GalleryHorizontal },
    { to: '/partner/menu', label: 'Catálogo', icon: List },
    { to: '/partner/schedule', label: 'Agenda', icon: Calendar },
    { to: '/partner/finance', label: 'Financeiro', icon: DollarSign },
    { to: '/partner/marketing', label: 'Marketing', icon: Percent },
    { to: '/partner/reports', label: 'Relatórios', icon: BarChart2 },
    { to: '/partner/reviews', label: 'Avaliações', icon: Star },
    { to: '/partner/pricing', label: 'Precificação IA', icon: Zap },
  ],
  settings: [
    { to: '/settings', label: 'Configurações', icon: Settings },
    { to: '/help', label: 'Ajuda & Suporte', icon: LifeBuoy },
  ]
};

const NavItem = ({ to, label, icon: Icon, badge }) => {
  const location = useLocation();
  const isActive = location.pathname.startsWith(to);

  return (
    <NavLink 
      to={to} 
      className={cn(
        "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
        isActive 
          ? "bg-primary/10 text-primary" 
          : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
      )}
    >
      <Icon size={18} />
      <span className="flex-1">{label}</span>
      {badge && <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">{badge}</span>}
    </NavLink>
  );
};

const PartnerSidebar = () => {
  return (
    <aside className="hidden lg:flex w-64 h-screen fixed top-0 left-0 bg-zinc-950 border-r border-zinc-900 p-4 flex-col"> {/* Adjusted height and removed top-16 */}
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex-shrink-0 shadow-lg shadow-primary/20" />
          <span className="font-bold text-xl tracking-tight">
            Rede<span className="text-primary">.</span>
          </span>
      </div>

      {/* User Profile */}
      <div className="flex items-center gap-3 mb-6 px-2">
        <Avatar className="w-10 h-10 border-2 border-primary/50">
            <AvatarImage src={PARTNER_USER.avatar} />
            <AvatarFallback>{PARTNER_USER.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
            <p className="font-bold text-white text-sm">{PARTNER_USER.name}</p>
            <p className="text-xs text-zinc-400">{PARTNER_USER.accountType === 'partner' ? 'Parceiro' : 'Usuário'}</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-6 overflow-y-auto custom-scrollbar">
        <div>
          <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider px-4 mb-2">Principal</h3>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.main.map(link => <NavItem key={link.to} {...link} />)}
          </div>
        </div>
        <div>
          <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider px-4 mb-2">Gerenciamento da Loja</h3>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.storeManagement.map(link => <NavItem key={link.to} {...link} />)}
          </div>
        </div>
        <div>
          <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider px-4 mb-2">Conta</h3>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.settings.map(link => <NavItem key={link.to} {...link} />)}
          </div>
        </div>
      </nav>
      
      {/* Logout */}
      <div className="mt-auto">
         <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-500/80 hover:text-red-500 hover:bg-red-500/10">
            <LogOut size={18} />
            Sair da Conta
        </button>
      </div>
    </aside>
  );
};

export default PartnerSidebar;