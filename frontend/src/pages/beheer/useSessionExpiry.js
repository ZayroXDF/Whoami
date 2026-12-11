import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

export function useSessionExpiry() {
    const { expireSession } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    return () => {
        expireSession();
        navigate('/login', { replace: true, state: { from: location.pathname, message: 'Je sessie is verlopen. Log opnieuw in; je laatste actie is niet automatisch herhaald.' } });
    };
}
