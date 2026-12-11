import SkillCard from '../components/SkillCard.jsx'

function Home () {
  return (
    <div className="home">
      { /* INTRODUCTIE
                 Stelt mij voor aan bezoekers van mijn portfolio.
                 Bevat een korte beschrijving van mijn studie en interesses. */ }
            <section className="page-intro">

                <h1>Who am I?</h1>

                <p>
                    Ik ben Zayro, HBO-ICT student aan De Haagse Hogeschool met een interesse in software, webdevelopment en technologie.
                     Ik vind het leuk om nieuwe dingen te leren, problemen op te lossen en ideeën om te zetten in werkende projecten.
                      Op deze portfolio neem ik je mee in mijn ontwikkeling binnen ICT.
                </p>

            </section>


            { /* OVER MIJ
                 Beschrijft mijn interesses binnen ICT.
                 Geeft bezoekers meer informatie over mijn ontwikkeling. */ }
            <section>

                <h2>Over mij</h2>

                <p>
                    Ik ben geïnteresseerd in softwareontwikkeling,
                    webdevelopment en technologie. Tijdens mijn opleiding
                    werk ik aan verschillende projecten waarmee ik mijn
                    technische kennis en vaardigheden verder ontwikkel.
                </p>

            </section>


            { /* VAARDIGHEDEN
                 Toont vier onderwerpen waarin ik kennis ontwikkel.
                 CSS Grid bepaalt hoe de kaarten worden weergegeven. */ }
            <section>

                <h2>Wat ik doe</h2>

                <div className="card-grid">

                  <SkillCard
                    icon="</>"
                    title="Software Development"
                    description="Applicaties ontwikkelen met onder andere Java, objectgeoriënteerd programmeren en MVC."
                  />

                  <SkillCard
                    icon="WEB"
                    title="Web Development"
                    description="Responsive websites bouwen met HTML5, CSS3 en moderne webprincipes."
                  />

                  <SkillCard
                    icon="IoT"
                    title="Internet of Things"
                    description="Werken met sensoren, Arduino, API-koppelingen en connected devices."
                  />

                  <SkillCard
                    icon="SEC"
                    title="Cyber Security"
                    description="Basiskennis van informatiebeveiliging, risico's, privacy en securityprincipes."
                  />

                </div>

            </section>
            </div>
  )
}

export default Home