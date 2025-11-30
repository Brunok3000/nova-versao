import { NavLink, useLocation } from 'react-router-dom';
import { Home, Settings, LogOut, Users } from 'lucide-react';
import { cn } from "@/lib/utils";

// Links de navegação simplificados para o sidebar do parceiro
const PARTNER_NAV_ITEMS = [
  { to: '/partner/portal', label: 'Portal', icon: Home },
  { to: '/social', label: 'Social', icon: Users },
  { to: '/partner/settings', label: 'Configurações', icon: Settings },
];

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
    <aside className="hidden lg:flex w-64 h-screen fixed top-0 left-0 bg-zinc-950 border-r border-zinc-900 p-4 flex-col">
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
          <img src="/assets/logo.png" alt="MEU AGITO" className="w-full h-full object-cover" />
        </div>
        <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
          MEU AGITO
        </span>
      </div>

      {/* Title */}
      <div className="px-4 mb-4">
        <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Navegação Rápida</h3>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-1 overflow-y-auto custom-scrollbar">
        {PARTNER_NAV_ITEMS.map(link => <NavItem key={link.to} {...link} />)}
      </nav>

      {/* Logout */}
      <div className="mt-auto">
        <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-500/80 hover:text-red-500/80 hover:bg-red-500/10">
          <LogOut size={18} />
          Sair da Conta
        </button>
      </div>
    </aside>
  );
};

export default PartnerSidebar;