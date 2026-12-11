import { useState } from 'react'
import { Link } from 'react-router-dom'

function BlogCard({ id, titel, inhoud, publicatiedatum }) {

    /* OPENSTATE
       Bepaalt of de volledige blogtekst zichtbaar is. */
    const [open, setOpen] = useState(false);

    /* SAMENVATTING
       Toont maximaal 120 tekens van de blogtekst. */
    const samenvatting = inhoud.length > 120
        ? inhoud.substring(0, 120) + "..."
        : inhoud;

    return (
        <article className="blog-card">

            {/* PUBLICATIEDATUM */}
            <p className="blog-date">
                {new Date(publicatiedatum).toLocaleDateString("nl-NL", {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                })}
            </p>

            {/* TITEL */}
            <h2>{titel}</h2>

            {/* SAMENVATTING */}
            <p>{samenvatting}</p>

            {/* LEES MEER / LEES MINDER */}
            {inhoud.length > 120 && (
                <>
                    <button
                        type="button"
                        className="lees-meer"
                        aria-expanded={open}
                        onClick={() => setOpen(vorigeOpen => !vorigeOpen)}
                    >
                        {open ? "Lees minder" : "Lees meer"}
                    </button>

                    <div className={`blog-extra ${open ? "open" : ""}`}>
                        <p>{inhoud.substring(120)}</p>
                    </div>
                </>
            )}

            {/* LINK NAAR DETAILPAGINA */}
            <Link to={`/blog/${id}`}>
                Bekijk blogbericht →
            </Link>

        </article>
    )
}

export default BlogCard