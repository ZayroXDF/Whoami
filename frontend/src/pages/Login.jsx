import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { safeReturnPath } from '../utils/contentValidation.js'
import { useAuth } from '../context/AuthContext.jsx'

function Login() {

    const { signIn, loading } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    /* FORMULIERSTATE */
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    /* INLOGFORMULIER VERWERKEN */
    async function handleSubmit(event) {

        event.preventDefault();

        setError("");
        setSubmitting(true);

        try {

            await signIn(email.trim(), password);

            // Na succesvol inloggen naar de homepage.
            navigate(safeReturnPath(location.state?.from), { replace: true });

        } catch (error) {

            setError(error.message);

        } finally {

            setSubmitting(false);
        }
    }

    return (
        <section className="contact-form-section">

            <h1>Inloggen</h1>

            <p>Log in met je bestaande account.</p>

            {location.state?.message && <p role="status">{location.state.message}</p>}

            <form className="auth-form" onSubmit={handleSubmit}>

                <label htmlFor="login-email">
                    E-mailadres
                </label>

                <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                />

                <label htmlFor="login-password">
                    Wachtwoord
                </label>

                <input
                    id="login-password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                />

                {error && (
                    <p role="alert">{error}</p>
                )}

                <button type="submit" disabled={submitting || loading}>
                    {submitting ? "Bezig met inloggen..." : "Inloggen"}
                </button>

            </form>

            <p>
                Nog geen account?{" "}
                <Link to="/register">Registreren</Link>
            </p>

        </section>
    )
}

export default Login