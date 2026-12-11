import { Link, Outlet } from 'react-router-dom'

export function BeheerLayout() {
    return <section className="beheer-section">
        <nav className="beheer-nav" aria-label="Beheernavigatie">
            <Link to="/beheer">Beheer</Link>
            <Link to="/beheer/projects">Projecten</Link>
            <Link to="/beheer/blog">Blogberichten</Link>
        </nav>
        <Outlet />
    </section>;
}

function Beheer() {
    return <>
        <h1>Beheer</h1>
        <p>Voeg portfolio-inhoud toe, werk deze bij of verwijder een item.</p>
        <div className="beheer-grid">
            <article className="project-card"><h2>Projecten</h2><p>Beheer je projecten, beschrijvingen en GitHub-links.</p><Link className="button" to="/beheer/projects">Projecten beheren</Link></article>
            <article className="project-card"><h2>Blogberichten</h2><p>Beheer je verhalen en publicatiedatums.</p><Link className="button" to="/beheer/blog">Blogberichten beheren</Link></article>
        </div>
    </>;
}

export default Beheer
