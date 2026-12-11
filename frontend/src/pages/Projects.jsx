import { useState, useEffect } from 'react'
import { originalProjectTags } from '../utils/originalProjectTags.js'
import ProjectCard from '../components/ProjectCard.jsx'
import { getProjects } from '../api/projectsApi.js'

function Projects() {

    /* PROJECTSTATE
        Bewaart de opgehaalde projecten vanuit de backend. */
    const [projecten, setProjecten] = useState([]);

    /* FILTERSTATE
       Bewaart het momenteel geselecteerde projectfilter. */
    const [filter, setFilter] = useState("Alles");

    /* LOADINGSTATE
    Geeft aan of de projecten nog worden opgehaald. */
    const [loading, setLoading] = useState(true);

    /* ERRORSTATE
    Bewaart een eventuele foutmelding. */
    const [error, setError] = useState("");

    /* PROJECTEN OPHALEN
    Haalt de projecten op wanneer de pagina wordt geladen. */
    useEffect(() => {

    async function laadProjecten() {
        try {
            // Projectgegevens ophalen vanuit de API
            const data = await getProjects();

            // Ontvangen gegevens opslaan in de state
            setProjecten(data);

        } catch (error) {
            console.error(error);

            setError("Projecten konden niet worden geladen.");

        } finally {
            // Laadstatus bijwerken
            setLoading(false);
        }
    }

    laadProjecten();

}, []);

    /* PROJECTEN FILTEREN
       Selecteert projecten op basis van het actieve filter. */
    const gefilterdeProjecten = filter === "Alles"
        ? projecten
        : projecten.filter((project) => (originalProjectTags[project.titel] || [project.categorie]).includes(filter));

    return (
        <>
            {/* PROJECTINTRODUCTIE */}
            <section className="page-intro">

                <h1>Projects</h1>

                <p>
                    Hieronder vind je een aantal projecten waaraan
                    ik tijdens mijn opleiding heb gewerkt.
                </p>

            </section>

            {/* PROJECTFILTERS */}
            <div className="project-filter">

                <button onClick={() => setFilter("Alles")}>
                    Alle projecten
                </button>

                <button onClick={() => setFilter("Java")}>
                    Java
                </button>

                <button onClick={() => setFilter("Web")}>
                    Web
                </button>

            </div>

            {/* LAADMELDING */}
            {loading && (
                <p role="status">Projecten worden geladen...</p>
            )}

            {/* FOUTMELDING */}
            {error && (
                <p role="alert">{error}</p>
            )}

            {/* GEEN RESULTATEN */}
            {!loading && !error && gefilterdeProjecten.length === 0 && (
                <p>Geen projecten gevonden.</p>
            )}

            {/* DYNAMISCHE PROJECTENLIJST */}
            {!loading && !error && (
                <div className="project-grid">

                    {gefilterdeProjecten.map((project) => (
                        <ProjectCard
                            key={project.id}
                            id={project.id}
                            nummer={String(project.id).padStart(2, '0')}
                            titel={project.titel}
                            beschrijving={project.beschrijving}
                            tags={originalProjectTags[project.titel] || [project.categorie]}
                        />
                    ))}

                </div>
            )}
            
        </>
    )
}

export default Projects