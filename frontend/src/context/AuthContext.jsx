import { createContext, useContext } from 'react'

/* AUTHENTICATIECONTEXT
   Maakt authenticatiegegevens beschikbaar binnen de applicatie. */
export const AuthContext = createContext(null);

/* CUSTOM HOOK
   Geeft componenten toegang tot de authenticatiecontext. */
export function useAuth() {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth moet binnen AuthProvider worden gebruikt.");
    }

    return context;
}