import { secureApi } from './secureApi.js'

// Alle blogberichten ophalen vanuit de backend.
export async function getBlogposts() {
    return secureApi(`/blogposts`);
}

// Een blogbericht ophalen op basis van het ID.
export async function getBlogpostById(id) {
    return secureApi(`/blogposts/${id}`);
}

// Een blogbericht toevoegen; de API geeft het aangemaakte item terug.
export async function createBlogpost(data) {
    return secureApi(`/blogposts`, { method: "POST", body: data });
}

// Een blogbericht wijzigen; een geslaagde 204-response geeft null terug.
export async function updateBlogpost(id, data) {
    return secureApi(`/blogposts/${id}`, { method: "PUT", body: data });
}

// Een blogbericht verwijderen met CSRF-beveiliging.
export async function deleteBlogpost(id) {
    return secureApi(`/blogposts/${id}`, { method: "DELETE" });
}
