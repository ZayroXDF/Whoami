const API_URL = import.meta.env?.VITE_API_URL || "/api";

/* API-FOUT
   Bewaart de statuscode en veldfouten voor formulieren en routing. */
export class ApiError extends Error {
    constructor(message, status = 0, errors = {}) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.errors = errors;
    }
}

/* RESPONSE VERWERKEN
   Zowel lege responses als validatie-, Identity- en CSRF-fouten ondersteunen. */
async function sendRequest(path, options) {
    let response;

    try {
        response = await fetch(`${API_URL}${path}`, {
            ...options,
            credentials: "include"
        });
    } catch {
        throw new ApiError("De server is niet bereikbaar. Probeer het opnieuw.");
    }

    if (response.status === 204) {
        return null;
    }

    let data = null;

    try {
        const text = await response.text();
        data = text ? JSON.parse(text) : null;
    } catch {
        // Een foutpagina van de server hoeft geen JSON te bevatten.
        if (response.ok) {
            throw new ApiError("De server gaf een ongeldige response.", response.status);
        }
    }

    if (!response.ok) {
        const messages = {
            400: "Controleer de ingevulde gegevens.",
            401: "Je sessie is verlopen of je bent niet ingelogd.",
            403: "Je hebt onvoldoende rechten voor deze actie.",
            404: "Het gevraagde item is niet gevonden."
        };

        const identityMessage = Array.isArray(data)
            ? data.map(error => error.description).filter(Boolean).join(" ")
            : null;

        const message = data?.message || identityMessage || data?.detail ||
            messages[response.status] || "Er is een serverfout opgetreden.";

        throw new ApiError(message, response.status, data?.errors || {});
    }

    return data;
}

/* CSRF-TOKEN OPHALEN
   Niet bewaren: na inloggen hoort het token bij de nieuwe identiteit. */
export async function getCsrfToken() {
    const data = await sendRequest("/auth/csrf", {
        method: "GET",
        cache: "no-store"
    });

    if (typeof data?.token !== "string" || !data.token.trim()) {
        throw new ApiError("Geen geldig CSRF-token ontvangen.");
    }

    return data.token;
}

/* BEVEILIGD API-VERZOEK
   Schrijfacties krijgen altijd een vers token en worden nooit automatisch herhaald. */
export async function secureApi(path, { method = "GET", body } = {}) {
    method = method.toUpperCase();
    const headers = {};

    if (["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
        headers["X-CSRF-TOKEN"] = await getCsrfToken();
    }

    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    return sendRequest(path, {
        method,
        headers,
        ...(body !== undefined ? { body: JSON.stringify(body) } : {})
    });
}
