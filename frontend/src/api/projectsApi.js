import { secureApi } from './secureApi.js'

// Alle projecten ophalen vanuit de backend.
export async function getProjects() {
    return secureApi(`/projects`);
}

// Een project ophalen op basis van het ID.
export async function getProjectById(id) {
    return secureApi(`/projects/${id}`);
}

// Een project toevoegen; de API geeft het aangemaakte item terug.
export async function createProject(data) {
    return secureApi(`/projects`, { method: "POST", body: data });
}

// Een project wijzigen; een geslaagde 204-response geeft null terug.
export async function updateProject(id, data) {
    return secureApi(`/projects/${id}`, { method: "PUT", body: data });
}

// Een project verwijderen met CSRF-beveiliging.
export async function deleteProject(id) {
    return secureApi(`/projects/${id}`, { method: "DELETE" });
}
