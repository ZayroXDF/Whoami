import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function ProtectedRoute({ children, editorOnly = false }) {

    const location = useLocation();
    const {
        loading,
        error,
        isAuthenticated,
        isEditorOrAdmin
    } = useAuth();

    /* SESSIE WORDT GECONTROLEERD */
    if (loading) {
        return <p role="status">Sessie wordt gecontroleerd...</p>;
    }

    /* FOUT BIJ SESSIECONTROLE */
    if (error) {
        return <p role="alert">{error}</p>;
    }

    /* NIET INGELOGD */
    if (!isAuthenticated) {
        return <Navigate to="/login" replace state={{ from: location.pathname, message: location.state?.message }} />;
    }

    /* ONVOLDOENDE RECHTEN */
    if (editorOnly && !isEditorOrAdmin) {
        return (
            <p role="alert">
                Je hebt onvoldoende rechten om deze pagina te bekijken.
            </p>
        );
    }

    /* TOEGANG TOEGESTAAN */
    return children;
}

export default ProtectedRoute