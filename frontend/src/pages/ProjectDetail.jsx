import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getProjectById } from '../api/projectsApi.js'

function ProjectDetail() {

    const { id } = useParams();

    /* PROJECTSTATE
    Bewaart het opgehaalde project. */
    const [project, setProject] = useState(null);

    /* LOADINGSTATE
    Geeft aan of het project nog wordt opgehaald. */
    const [loading, setLoading] = useState(true);

    /* ERRORSTATE
    Bewaart een eventuele foutmelding. */
    const [error, setError] = useState("");

    /* PROJECT OPHALEN
    Haalt het geselecteerde project op vanuit de backend. */
    useEffect(() => {

    async function laadProject() {

        setLoading(true);
        setError("");
        setProject(null);

        try {

            // Roep getProjectById(id) aan met await.
            const data = await getProjectById(id);

            // Sla het ontvangen project op met setProject().
            setProject(data);

        } catch (error) {

            // Log de fout in de console.
            console.error(error);

            // Sla een gebruikersvriendelijke foutmelding op.
            setError("Er is een fout opgetreden bij het ophalen van het project.");

        } finally {

            // Beëindig de laadstatus.
            setLoading(false);
        }
    }

    laadProject();

}, [id]);

    return (
    <>

        {/* TERUG NAAR PROJECTEN */}
        <Link to="/projects">
            ← Terug naar projecten
        </Link>

        {/* LAADMELDING */}
        {loading && (
            <p role="status">Project wordt geladen...</p>
        )}

        {/* FOUTMELDING */}
        {error && (
            <p role="alert">{error}</p>
        )}

        {/* PROJECTDETAILS */}
        {!loading && !error && project && (
            <section className="page-intro">

                <h1>{project.titel}</h1>

                {/* Toon de beschrijving */}
                <p>{project.beschrijving}</p>

                {/* Toon de categorie */}
                <p>Categorie: {project.categorie}</p>

                {/* Toon de datum */}
                <p>Datum: {new Date(project.datum).toLocaleDateString("nl-NL")}</p>

                {/* GITHUB REPOSITORY */}
                {project.gitHubUrl?.startsWith("https://github.com/") && (
                    <a
                        href={project.gitHubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Bekijk GitHub-repository →
                    </a>
                )}

            </section>
        )}
    </>
)
}

export default ProjectDetail