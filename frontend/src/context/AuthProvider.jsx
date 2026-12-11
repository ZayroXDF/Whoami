import { useState, useEffect } from 'react'
import { AuthContext } from './AuthContext.jsx'
import {
    login,
    logout,
    getCurrentUser
} from '../api/authApi.js'

function AuthProvider({ children }) {

    /* USERSTATE
       Bewaart de huidige ingelogde gebruiker. */
    const [user, setUser] = useState(null);

    /* LOADINGSTATE
       Geeft aan of de sessie wordt gecontroleerd. */
    const [loading, setLoading] = useState(true);

    /* ERRORSTATE
       Bewaart fouten tijdens de sessiecontrole. */
    const [error, setError] = useState("");

    /* SESSIE CONTROLEREN
       Controleert bij het openen van de applicatie
       of er een geldige authenticatiecookie bestaat. */
    useEffect(() => {

        async function controleerSessie() {

            try {

                const gebruiker = await getCurrentUser();
                setUser(gebruiker);

            } catch (error) {

                console.error(error);
                setError("De gebruikerssessie kon niet worden gecontroleerd.");

            } finally {

                setLoading(false);
            }
        }

        controleerSessie();

    }, []);

    /* INLOGGEN */
    async function signIn(email, password) {

        await login(email, password);

        const gebruiker = await getCurrentUser();

        if (!gebruiker) {
            throw new Error("De gebruikerssessie kon niet worden gestart.");
        }

        setUser(gebruiker);
        setError("");
    }

    /* UITLOGGEN */
    async function signOut() {

        await logout();

        setUser(null);
        setError("");
    }

    // Een 401 maakt ook de lokale sessiestatus ongeldig.
    function expireSession() {
        setUser(null);
        setError("");
    }

    /* AUTHENTICATIE CONTROLEREN */
    const isAuthenticated = user !== null;

    /* AUTORISATIE CONTROLEREN */
    const isEditorOrAdmin =
        user?.roles?.includes("Editor") ||
        user?.roles?.includes("Admin") ||
        false;

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                error,
                isAuthenticated,
                isEditorOrAdmin,
                signIn,
                signOut,
                expireSession
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider