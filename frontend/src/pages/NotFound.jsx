import { Link } from 'react-router-dom'

function NotFound() {
    return <section className="page-intro"><h1>Pagina niet gevonden</h1><p>Deze pagina of dit item bestaat niet (meer).</p><Link className="button" to="/">Naar de homepage</Link></section>;
}

export default NotFound
