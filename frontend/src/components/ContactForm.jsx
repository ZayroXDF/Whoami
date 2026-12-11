import { useState } from 'react'

function ContactForm() {

    /* INVOERVELDEN
       React-state bewaart de invoer van de gebruiker. */
    const [naam, setNaam] = useState("");
    const [email, setEmail] = useState("");
    const [bericht, setBericht] = useState("");

    /* FOUTMELDINGEN
       Bewaart de foutmelding per invoerveld. */
    const [naamFout, setNaamFout] = useState("");
    const [emailFout, setEmailFout] = useState("");
    const [berichtFout, setBerichtFout] = useState("");

    /* RESULTAAT
       Bewaart de algemene formulierfeedback. */
    const [resultaat, setResultaat] = useState("");

    /* FORMULIER VERWERKEN
       Wordt uitgevoerd wanneer de gebruiker op Versturen klikt. */
    function handleSubmit(event) {

        /* STANDAARD VERZENDING STOPPEN */
        event.preventDefault();

        /* OUDE FOUTMELDINGEN VERWIJDEREN */
        setNaamFout("");
        setEmailFout("");
        setBerichtFout("");
        setResultaat("");

        /* FORMULIERSTATUS */
        let formulierGeldig = true;

        /* NAAM CONTROLEREN
           Controleert of de naam is ingevuld. */
        if (naam.trim() === "") {
            setNaamFout("Vul je naam in.");
            formulierGeldig = false;
        }

        /* E-MAILADRES CONTROLEREN
           Gebruikt de ingebouwde HTML-validatie. */
        if (email.trim() === "") {
            setEmailFout("Vul je e-mailadres in.");
            formulierGeldig = false;
        } else if (!event.currentTarget.elements.email.validity.valid) {
            setEmailFout("Vul een geldig e-mailadres in.");
            formulierGeldig = false;
        }

        /* BERICHT CONTROLEREN
           Het bericht moet minimaal 10 tekens bevatten. */
        if (bericht.trim() === "") {
            setBerichtFout("Vul een bericht in.");
            formulierGeldig = false;
        } else if (bericht.trim().length < 10) {
            setBerichtFout(
                "Het bericht moet minimaal 10 tekens bevatten."
            );
            formulierGeldig = false;
        }

        /* FORMULIER CORRECT INGEVULD
           Toont een bevestiging en maakt de invoervelden leeg. */
        if (formulierGeldig) {
            setResultaat(
                "Bedankt! Het formulier is correct ingevuld."
            );

            setNaam("");
            setEmail("");
            setBericht("");
        }
    }

    return (
        <section className="contact-form-section">

            <h2>Contactformulier</h2>

            <form
                id="contact-form"
                noValidate
                onSubmit={handleSubmit}
            >

                {/* NAAMVELD
                    React-state beheert de ingevulde naam. */}
                <div className="form-group">

                    <label htmlFor="naam">Naam</label>

                    <input
                        type="text"
                        id="naam"
                        name="naam"
                        aria-describedby="naam-fout"
                        value={naam}
                        onChange={(event) => setNaam(event.target.value)}
                    />

                    <p className="error-message" id="naam-fout">
                        {naamFout}
                    </p>

                </div>

                {/* E-MAILVELD
                    React-state beheert het ingevulde e-mailadres. */}
                <div className="form-group">

                    <label htmlFor="email">E-mailadres</label>

                    <input
                        type="email"
                        id="email"
                        name="email"
                        aria-describedby="email-fout"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                    />

                    <p className="error-message" id="email-fout">
                        {emailFout}
                    </p>

                </div>

                {/* BERICHTVELD
                    React-state beheert het ingevulde bericht. */}
                <div className="form-group">

                    <label htmlFor="bericht">Bericht</label>

                    <textarea
                        id="bericht"
                        name="bericht"
                        aria-describedby="bericht-fout"
                        value={bericht}
                        onChange={(event) => setBericht(event.target.value)}
                    />

                    <p className="error-message" id="bericht-fout">
                        {berichtFout}
                    </p>

                </div>

                {/* VERSTUURKNOP
                    Start de formulierverwerking via onSubmit. */}
                <button type="submit">Versturen</button>

                {/* RESULTAAT
                    aria-live kondigt nieuwe meldingen aan
                    voor gebruikers van een schermlezer. */}
                <p id="form-resultaat" aria-live="polite">
                    {resultaat}
                </p>

            </form>

        </section>
    )
}

export default ContactForm