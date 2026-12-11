import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ProjectForm from '../../components/forms/ProjectForm.jsx'
import BlogpostForm from '../../components/forms/BlogpostForm.jsx'
import NotFound from '../NotFound.jsx'
import { contentTypes } from './contentTypes.js'
import { useSessionExpiry } from './useSessionExpiry.js'

// Een routewissel krijgt een nieuw formulier, zodat eerdere invoer niet doorlekt.
export default function ContentEdit({ type }) {
    const { id } = useParams();
    return <Editor key={`${type}-${id || 'nieuw'}`} type={type} id={id} />;
}

function Editor({ type, id }) {
    const config = contentTypes[type];
    const navigate = useNavigate();
    const expire = useSessionExpiry();
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(Boolean(id));
    const validId = !id || /^[1-9]\d*$/.test(id) && Number(id) <= 2147483647;

    useEffect(() => {
        if (!id || !validId) return;
        let active = true;
        config.get(id).then(item => { if (active) setData(item); })
            .catch(failure => { if (active) setError(failure); })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, [config, id, validId]);

    if (!validId || error?.status === 404) return <NotFound />;
    if (loading) return <p role="status">Gegevens worden geladen...</p>;
    if (error) return <p className="feedback feedback-error" role="alert">{error.message}</p>;
    const Form = type === 'projects' ? ProjectForm : BlogpostForm;

    async function save(values) {
        if (id) await config.update(id, values);
        else await config.create(values);
        navigate(config.path, { state: { message: `${config.singular} ${id ? 'gewijzigd' : 'toegevoegd'}.` } });
    }

    return <><h1>{config.singular} {id ? 'bewerken' : 'toevoegen'}</h1>
        <p>Velden zijn verplicht, behalve waar anders aangegeven.</p>
        <Form initialValues={data || {}} onSave={save} onUnauthorized={expire} cancelTo={config.path} />
    </>;
}
