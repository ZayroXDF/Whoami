function SkillCard({ title, description, icon }) {
    return (
            <article className="skill-card">

                 <div className ="card-icon">
                    {icon}
                </div>

                <div>
                    <h3>{title}</h3>

                    <p>
                        {description}
                    </p>
                </div>

            </article>

    )
}

export default SkillCard