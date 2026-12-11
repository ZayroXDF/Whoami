function Sidebar() {
  return (
     /* SIDEBAR
         Bevat mijn profiel, persoonlijke informatie en contactlinks.
         De positie wordt met CSS aangepast aan de schermgrootte. */
    <header className="sidebar">

        {/* PROFIEL
             Toont mijn initialen, naam en opleiding.
             Geeft bezoekers direct informatie over wie ik ben. */}
        <div className="profile">

            <div className="profile-image">
                <span>ZD</span>
            </div>

            <h3>Zayro Delgado Fortes</h3>
            <p>HBO-ICT Student</p>

        </div>

        {/* PERSOONLIJKE INFORMATIE
             Toont mijn studie, vaardigheden en andere gegevens.
             De informatie wordt op mobiele schermen verborgen via CSS. */}
        <div className="sidebar-info">

            <div className="info-item">
                <span className="info-label">Studie</span>
                <span>HBO-ICT</span>
            </div>

            <div className="info-item">
                <span className="info-label">Focus</span>
                <span>Software Development</span>
            </div>

            <div className="info-item">
                <span className="info-label">School</span>
                <span>De Haagse Hogeschool</span>
            </div>

            <div className="info-item">
                <span className="info-label">Locatie</span>
                <span>Den Haag</span>
            </div>

            <div className="info-item">
                <span className="info-label">Skills</span>
                <span>Java, HTML5, CSS3, JavaScript</span>
            </div>

            <div className="info-item">
                <span className="info-label">Talen</span>
                <span>Nederlands, Engels</span>
            </div>

        </div>

        {/* CONTACTLINKS
             Bevat links naar e-mail, GitHub en LinkedIn.
             De # verwijzingen zijn momenteel placeholders. */}
        <div className="contact-section">

            <h3>Contact</h3>

            <a href="#">
                Email
            </a>

            <a href="#">
                GitHub
            </a>

            <a href="#">
                LinkedIn
            </a>

        </div>

    </header>
  )
}

export default Sidebar