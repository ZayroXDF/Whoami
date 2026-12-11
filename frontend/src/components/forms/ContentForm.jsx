import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { limits, validateContent, fieldErrors, contentPayload } from '../../utils/contentValidation.js'

// Gedeelde formulierafhandeling; de twee formulieren kiezen hun eigen velden.
function ContentForm({ project, initialValues = {}, onSave, onUnauthorized, cancelTo }) {
    const fields = project
        ? [['titel', 'Titel'], ['beschrijving', 'Beschrijving', 'textarea'], ['categorie', 'Categorie'], ['gitHubUrl', 'GitHub-link (optioneel)', 'url'], ['datum', 'Datum', 'date']]
        : [['titel', 'Titel'], ['inhoud', 'Inhoud', 'textarea'], ['publicatiedatum', 'Publicatiedatum', 'date']];
    const [values, setValues] = useState(() => Object.fromEntries(fields.map(([field, , type]) =>
        [field, type === 'date' ? (initialValues[field] || '').slice(0, 10) : initialValues[field] || ''])));
    const [errors, setErrors] = useState({});
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const busy = useRef(false);
    const form = useRef(null);

    function showErrors(nextErrors) {
        setErrors(nextErrors);
        const field = Object.keys(nextErrors)[0];
        form.current?.elements.namedItem(field)?.focus();
    }

    async function handleSubmit(event) {
        event.preventDefault();
        if (busy.current) return;
        setError('');
        const nextErrors = validateContent(values, project);
        showErrors(nextErrors);
        if (Object.keys(nextErrors).length) return;
        busy.current = true;
        setSubmitting(true);
        try {
            await onSave(contentPayload(values, initialValues, project));
        } catch (failure) {
            if (failure.status === 401) onUnauthorized();
            else {
                setError(failure.message || 'Opslaan is mislukt. Je invoer is behouden.');
                showErrors(fieldErrors(failure.errors));
            }
        } finally {
            busy.current = false;
            setSubmitting(false);
        }
    }

    return (
        <form ref={form} onSubmit={handleSubmit} noValidate className="beheer-form" aria-busy={submitting}>
            {error && <p className="feedback feedback-error" role="alert">{error}</p>}
            {fields.map(([field, label, type = 'text']) => {
                const properties = {
                    id: field, name: field, value: values[field], disabled: submitting,
                    required: field !== 'gitHubUrl', maxLength: limits[field],
                    'aria-invalid': Boolean(errors[field]), 'aria-describedby': errors[field] ? `${field}-error` : undefined,
                    onChange: event => setValues(previous => ({ ...previous, [field]: event.target.value }))
                };
                return <div className="form-group" key={field}>
                    <label htmlFor={field}>{label}</label>
                    {type === 'textarea' ? <textarea {...properties} rows={8} /> : <input {...properties} type={type} min={type === 'date' ? '0001-01-02' : undefined} max={type === 'date' ? '9999-12-31' : undefined} />}
                    {errors[field] && <p id={`${field}-error`} className="error-message" role="alert">{errors[field]}</p>}
                </div>;
            })}
            <div className="beheer-actions">
                <button className="button" type="submit" disabled={submitting}>{submitting ? 'Opslaan...' : 'Opslaan'}</button>
                {!submitting && <Link className="button button-secondary" to={cancelTo}>Annuleren</Link>}
            </div>
        </form>
    );
}

export default ContentForm
