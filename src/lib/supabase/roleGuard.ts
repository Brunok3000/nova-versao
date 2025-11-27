
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../contexts/AppContext';

export const useRoleGuard = (requiredRole: 'user' | 'partner') => {
    const { currentUser, isLoading } = useApp();
    const navigate = useNavigate();
    const [isAuthorized, setIsAuthorized] = useState(false);

    useEffect(() => {
        if (isLoading) return;

        if (!currentUser) {
            navigate('/login');
            return;
        }

        if (requiredRole === 'partner' && currentUser.accountType !== 'partner') {
            navigate('/portal'); // Redirect unauthorized partners to user portal
            return;
        }

        setIsAuthorized(true);
    }, [currentUser, isLoading, navigate, requiredRole]);

    return { isAuthorized, isLoading };
};
