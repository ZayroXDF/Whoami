import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function Navbar() {

    const {
        user,
        loading,
        isAuthenticated,
        isEditorOrAdmin,
        signOut
    } = useAuth();

    const navigate = useNavigate();

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    /* UITLOGGEN */
    async function handleLogout() {

        setError("");
        setSubmitting(true);

        try {

            await signOut();

            navigate("/", { replace: true });

        } catch (error) {

            setError(error.message);

        } finally {

            setSubmitting(false);
        }
    }

    return (
        <>
            <nav className="top-nav">

                <NavLink to="/" end>
                    Whoami
                </NavLink>

                <NavLink to="/projects">
                    Projects
                </NavLink>

                <NavLink to="/blog">
                    Blog
                </NavLink>

                {/* NIET INGELOGD */}
                {!loading && !isAuthenticated && (
                    <>
                        <NavLink to="/login">
                            Inloggen
                        </NavLink>

                        <NavLink to="/register">
                            Registreren
                        </NavLink>
                    </>
                )}

                {/* WEL INGELOGD */}
                {!loading && isAuthenticated && (
                    <>
                        <span className="auth-role">
                            {user.roles.join(", ")}
                        </span>

                        <button
                            type="button"
                            className="logout-button"
                            onClick={handleLogout}
                            disabled={submitting}
                        >
                            {submitting ? "Uitloggen..." : "Uitloggen"}
                        </button>
                    </>
                )}

                {/* ALLEEN EDITOR EN ADMIN */}
                {!loading && isEditorOrAdmin && (
                    <NavLink to="/beheer">
                        Beheer
                    </NavLink>
                )}

            </nav>

            {error && (
                <p role="alert">{error}</p>
            )}
        </>
    )
}

export default Navbar