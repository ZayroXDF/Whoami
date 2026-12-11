import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getBlogpostById } from '../api/blogpostsApi.js'

function BlogDetail() {

    const { id } = useParams();

    /* BLOGPOSTSTATE
       Bewaart het opgehaalde blogbericht. */
    const [blogpost, setBlogpost] = useState(null);

    /* LOADINGSTATE
       Geeft aan of het blogbericht nog wordt opgehaald. */
    const [loading, setLoading] = useState(true);

    /* ERRORSTATE
       Bewaart een eventuele foutmelding. */
    const [error, setError] = useState("");

    /* BLOGPOST OPHALEN
       Haalt het geselecteerde blogbericht op vanuit de backend. */
    useEffect(() => {

        async function laadBlogpost() {

            setLoading(true);
            setError("");
            setBlogpost(null);

            try {

                // Blogbericht ophalen vanuit de API.
                const data = await getBlogpostById(id);

                // Ontvangen blogbericht opslaan in de state.
                setBlogpost(data);

            } catch (error) {

                // Log de fout in de console.
                console.error(error);

                // Sla een gebruikersvriendelijke foutmelding op.
                setError("Er is een fout opgetreden bij het ophalen van het blogbericht.");

            } finally {

                // Beëindig de laadstatus.
                setLoading(false);
            }
        }

        laadBlogpost();

    }, [id]);

    return (
        <>

            {/* TERUG NAAR BLOG */}
            <Link to="/blog">
                ← Terug naar blog
            </Link>

            {/* LAADMELDING */}
            {loading && (
                <p role="status">Blogpost wordt geladen...</p>
            )}

            {/* FOUTMELDING */}
            {error && (
                <p role="alert">{error}</p>
            )}

            {/* BLOGPOSTDETAILS */}
            {!loading && !error && blogpost && (
                <section className="page-intro">

                    {/* TITEL */}
                    <h1>{blogpost.titel}</h1>

                    {/* PUBLICATIEDATUM */}
                    <p className="blog-date">
                        {new Date(blogpost.publicatiedatum)
                            .toLocaleDateString("nl-NL", {
                                day: "numeric",
                                month: "long",
                                year: "numeric"
                            })}
                    </p>

                    {/* VOLLEDIGE BLOGINHOUD */}
                    <p>{blogpost.inhoud}</p>

                </section>
            )}
        </>
    )
}

export default BlogDetail