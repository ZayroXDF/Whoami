import { useState, useEffect } from 'react'

function Weather() {

    const [weerStatus, setWeerStatus] = useState("Weer laden...");

    useEffect(() => {

        function laadWeer() {

            /* API-ADRES
               Bevat de coördinaten van Den Haag en gewenste weergegevens.
               De API levert temperatuur en windsnelheid terug. */
            const url =
                "https://api.open-meteo.com/v1/forecast?latitude=52.07&longitude=4.30&current=temperature_2m,wind_speed_10m";

            /* API-REQUEST
               fetch verstuurt een HTTP GET-request naar Open-Meteo.
               De server stuurt een response met weergegevens terug. */
            fetch(url)
                .then(function(response) {

                    /* RESPONSE CONTROLEREN
                       Controleert of het request succesvol was. */
                    if (!response.ok) {
                        throw new Error("API kon niet worden geladen.");
                    }

                    /* JSON VERWERKEN
                       Zet de ontvangen JSON om naar een JavaScript-object. */
                    return response.json();
                })

                /* WEERGEGEVENS UITLEZEN
                   Haalt de actuele temperatuur en windsnelheid op. */
                .then(function(data) {

                    const temperatuur = data.current.temperature_2m;
                    const wind = data.current.wind_speed_10m;

                    /* WEERGEGEVENS TONEN
                       setWeerStatus werkt de React-state bij.
                       React toont de actuele temperatuur en windsnelheid. */
                    setWeerStatus(
                        "Temperatuur: " + temperatuur +
                        " °C | Wind: " + wind + " km/u"
                    );
                })

                /* FOUTAFHANDELING
                   Toont een foutmelding wanneer de API niet bereikbaar is. */
                .catch(function(error) {

                    setWeerStatus("Het weer kon niet worden geladen.");

                    console.error(error);
                });
        }

        /* WEERGEGEVENS LADEN
           Haalt de weergegevens op wanneer het component wordt geladen. */
        laadWeer();

    }, []);

    return (
        <section className="weer-section">

            <h2>Actueel weer in Den Haag</h2>

            <div id="weer">
                <p id="weer-status">{weerStatus}</p>
            </div>

        </section>
    )
}

export default Weather