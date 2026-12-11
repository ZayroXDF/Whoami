import { secureApi } from './secureApi.js'

/* GEBRUIKER REGISTREREN */
export async function register(email, password) {
    return secureApi("/auth/register", {
        method: "POST",
        body: { email, password }
    });
}

/* GEBRUIKER INLOGGEN */
export async function login(email, password) {
    try {
        return await secureApi("/auth/login", {
            method: "POST",
            body: { email, password }
        });
    } catch (error) {
        if (error.status === 401) {
            error.message = "Onjuist e-mailadres of wachtwoord.";
        }

        throw error;
    }
}

/* HUIDIGE GEBRUIKER OPHALEN */
export async function getCurrentUser() {
    try {
        return await secureApi("/auth/me");
    } catch (error) {
        if (error.status === 401) {
            return null;
        }

        throw error;
    }
}

/* GEBRUIKER UITLOGGEN */
export async function logout() {
    return secureApi("/auth/logout", { method: "POST" });
}
