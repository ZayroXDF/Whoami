import { Link } from 'react-router-dom'

function ProjectCard({ id, nummer, titel, beschrijving, tags }) {
    return (
        <article className="project-card">

            <div className="project-number">
                {nummer}
            </div>

            <h2>{titel}</h2>

            <p>{beschrijving}</p>

            <div className="tags">
                {tags.map((tag) => (
                    <span key={tag}>
                        {tag}
                    </span>
                ))}
            </div>

            <Link to={`/projects/${id}`}>
                Bekijk project →
            </Link>

        </article>
    )
}

export default ProjectCard