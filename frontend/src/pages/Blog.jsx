import { useState, useEffect } from 'react'
import BlogCard from '../components/BlogCard.jsx'
import { getBlogposts } from '../api/blogpostsApi.js'

function Blog() {

    /* BLOGPOSTSTATE
       Bewaart de opgehaalde blogposts vanuit de backend. */
    const [blogposts, setBlogposts] = useState([]);

    /* LOADINGSTATE
       Geeft aan of de blogposts nog worden opgehaald. */
    const [loading, setLoading] = useState(true);

    /* ERRORSTATE
       Bewaart een eventuele foutmelding. */
    const [error, setError] = useState("");

    /* BLOGPOSTS OPHALEN
       Haalt de blogposts op wanneer de pagina wordt geladen. */
    useEffect(() => {

        async function laadBlogposts() {
            try {
                // Blogpostgegevens ophalen vanuit de API
                const data = await getBlogposts();

                // Ontvangen gegevens opslaan in de state
                setBlogposts(data);

            } catch (error) {
                console.error(error);

                setError("Blogposts konden niet worden geladen.");

            } finally {
                // Laadstatus bijwerken
                setLoading(false);
            }
        }

        laadBlogposts();

    }, []);

    return (
        <>
            {/* BLOGINTRODUCTIE */}
            <section className="page-intro">

                <h1>Blog</h1>

                <p>
                    Hier deel ik wat ik leer tijdens mijn opleiding
                    en mijn ontwikkeling binnen ICT.
                </p>

            </section>

            {/* LAADMELDING */}
            {loading && (
                <p role="status">Blogposts worden geladen...</p>
            )}

            {/* FOUTMELDING */}
            {error && (
                <p role="alert">{error}</p>
            )}

            {/* GEEN RESULTATEN */}
            {!loading && !error && blogposts.length === 0 && (
                <p>Geen blogposts gevonden.</p>
            )}

            {/* DYNAMISCHE BLOGPOSTSLIJST */}
            {!loading && !error && (
                <div className="blog-grid">

                    {blogposts.map((blogpost) => (
                        <BlogCard
                            key={blogpost.id}
                            id={blogpost.id}
                            titel={blogpost.titel}
                            inhoud={blogpost.inhoud}
                            publicatiedatum={blogpost.publicatiedatum}
                        />
                    ))}

                </div>
            )}

        </>
    )
}

export default Blog