const API_URL = "http://localhost:5111/api/blogposts";

/* ALLE BLOGBERICHTEN OPHALEN */
export async function getBlogposts() {

    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Blogberichten konden niet worden geladen.");
    }

    return response.json();
}

/* SPECIFIEK BLOGBERICHT OPHALEN */
export async function getBlogpostById(id) {

    const response = await fetch(`${API_URL}/${id}`);

    if (!response.ok) {
        throw new Error("Blogbericht kon niet worden geladen.");
    }

    return response.json();
}