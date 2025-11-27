import { useApp } from '@contexts/AppContext';
import AppShell from './AppShell';
import PartnerAppShell from './PartnerAppShell';

/**
 * SmartShell - Shell Inteligente que detecta o tipo de usuário
 * e renderiza o shell apropriado (AppShell ou PartnerAppShell)
 */
export default function SmartShell() {
    const { currentUser } = useApp();

    // Detectar tipo de conta e renderizar shell apropriado
    if (currentUser.accountType === 'partner') {
        return <PartnerAppShell />;
    }

    return <AppShell />;
}
