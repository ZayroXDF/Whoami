import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { contentTypes } from './contentTypes.js'
import { useSessionExpiry } from './useSessionExpiry.js'

function ContentList({ type }) {
    const config = contentTypes[type];
    const location = useLocation();
    const navigate = useNavigate();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(location.state?.message || '');
    const [pending, setPending] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const busy = useRef(false);
    const dialog = useRef(null);
    const expire = useSessionExpiry();

    useEffect(() => {
        let active = true;
        config.getAll().then(data => { if (active) setItems(data); })
            .catch(failure => { if (active) setError(failure.message); })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, [config]);

    useEffect(() => {
        if (location.state?.message) navigate(location.pathname, { replace: true, state: null });
    }, [location, navigate]);

    function confirmDelete(item) {
        setPending(item);
        setError('');
        dialog.current.showModal();
    }

    function cancelDelete() {
        if (busy.current) return;
        dialog.current.close();
        setPending(null);
    }

    async function remove() {
        if (busy.current || !pending) return;
        busy.current = true;
        setDeleting(true);
        setError('');
        setSuccess('');
        try {
            await config.remove(pending.id);
            setItems(previous => previous.filter(item => item.id !== pending.id));
            setSuccess(`${config.singular} verwijderd: ${pending.titel}`);
            dialog.current.close();
            setPending(null);
        } catch (failure) {
            dialog.current.close();
            setPending(null);
            if (failure.status === 401) expire();
            else setError(failure.message);
        } finally {
            busy.current = false;
            setDeleting(false);
        }
    }

    return <>
        <div className="beheer-heading"><h1>{config.title}</h1><Link className="button" to={`${config.path}/nieuw`}>{config.singular} toevoegen</Link></div>
        {loading && <p role="status">Gegevens worden geladen...</p>}
        {error && <p className="feedback feedback-error" role="alert">{error}</p>}
        {success && <p className="feedback" role="status">{success}</p>}
        {!loading && !error && items.length === 0 && <p>Er zijn nog geen {config.title.toLowerCase()}.</p>}
        <div className="beheer-list">
            {items.map(item => <article className="blog-card beheer-item" key={item.id}>
                <div><h2>{item.titel}</h2><p>{type === 'projects' ? item.categorie : item.publicatiedatum?.slice(0, 10)}</p></div>
                <div className="beheer-actions"><Link className="button button-secondary" to={`${config.path}/${item.id}/bewerken`}>Bewerken<span className="sr-only">: {item.titel}</span></Link>
                    <button className="button button-danger" onClick={() => confirmDelete(item)} disabled={deleting}>Verwijderen<span className="sr-only">: {item.titel}</span></button></div>
            </article>)}
        </div>
        <dialog ref={dialog} className="confirm-dialog" aria-labelledby="delete-title" aria-describedby="delete-description" onCancel={event => { if (busy.current) event.preventDefault(); else setPending(null); }}>
            <h2 id="delete-title">Verwijderen bevestigen</h2>
            <p id="delete-description">Wil je "{pending?.titel}" definitief verwijderen?</p>
            <div className="beheer-actions"><button className="button button-secondary" autoFocus onClick={cancelDelete} disabled={deleting}>Annuleren</button><button className="button button-danger" onClick={remove} disabled={deleting}>{deleting ? 'Verwijderen...' : 'Definitief verwijderen'}</button></div>
        </dialog>
    </>;
}

export default ContentList
