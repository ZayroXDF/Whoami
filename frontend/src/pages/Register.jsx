import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../api/authApi.js'

function Register() {

    const navigate = useNavigate();

    /* FORMULIERSTATE */
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    /* REGISTRATIEFORMULIER VERWERKEN */
    async function handleSubmit(event) {

        event.preventDefault();
        setError("");

        /* WACHTWOORDEN CONTROLEREN */
        if (password !== confirmPassword) {

            setError("De wachtwoorden komen niet overeen.");
            return;
        }

        setSubmitting(true);

        try {

            await register(email.trim(), password);

            // Na registratie naar de loginpagina.
            navigate("/login", { replace: true });

        } catch (error) {

            setError(error.message);

        } finally {

            setSubmitting(false);
        }
    }

    return (
        <section className="contact-form-section">

            <h1>Registreren</h1>

            <p>Maak een nieuw account aan.</p>

            <form className="auth-form" onSubmit={handleSubmit}>

                <label htmlFor="register-email">
                    E-mailadres
                </label>

                <input
                    id="register-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                />

                <label htmlFor="register-password">
                    Wachtwoord
                </label>

                <input
                    id="register-password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="new-password"
                    minLength={6}
                    required
                />

                <label htmlFor="confirm-password">
                    Herhaal wachtwoord
                </label>

                <input
                    id="confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    autoComplete="new-password"
                    required
                />

                <p>
                    Gebruik minimaal 6 tekens, een hoofdletter,
                    een kleine letter, een cijfer en een speciaal teken.
                </p>

                {error && (
                    <p role="alert">{error}</p>
                )}

                <button type="submit" disabled={submitting}>
                    {submitting ? "Bezig met registreren..." : "Registreren"}
                </button>

            </form>

            <p>
                Heb je al een account?{" "}
                <Link to="/login">Inloggen</Link>
            </p>

        </section>
    )
}

export default Register