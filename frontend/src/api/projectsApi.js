const API_URL = "http://localhost:5111/api/projects";

// Alle projecten ophalen vanuit de backend
export async function getProjects() {

    const response = await fetch(API_URL);

    // Controleren of het HTTP-verzoek succesvol is
    if (!response.ok) {
        throw new Error("Projecten konden niet worden geladen.");
    }

    // JSON-gegevens teruggeven
    return response.json();
}

// Eén project ophalen op basis van het ID
export async function getProjectById(id) {

    const response = await fetch(`${API_URL}/${id}`);

    // Controleer of de response succesvol is.
    if (!response.ok) {
        throw new Error("Project kon niet worden geladen.");
    }

    // Geef de JSON-gegevens terug.
    return response.json();

}