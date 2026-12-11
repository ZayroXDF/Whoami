// Dezelfde grenzen als de Create- en Update-DTO's in de backend.
export const limits = { titel: 200, beschrijving: 10000, categorie: 100, inhoud: 50000, gitHubUrl: 2048 };

export function validateContent(values, project) {
    const errors = {};
    const fields = project ? ['titel', 'beschrijving', 'categorie'] : ['titel', 'inhoud'];
    for (const field of fields) {
        if (!values[field]?.trim()) errors[field] = 'Dit veld is verplicht.';
        else if (values[field].length > limits[field]) errors[field] = `Gebruik maximaal ${limits[field]} tekens.`;
    }
    if (project && values.gitHubUrl) {
        try {
            const url = new URL(values.gitHubUrl);
            if (values.gitHubUrl !== values.gitHubUrl.trim() || values.gitHubUrl.length > limits.gitHubUrl ||
                url.protocol !== 'https:' || url.hostname !== 'github.com' || url.port || url.username || url.password) throw new Error();
        } catch {
            errors.gitHubUrl = 'Gebruik een geldige HTTPS-link naar github.com (maximaal 2048 tekens).';
        }
    }
    const field = project ? 'datum' : 'publicatiedatum';
    const date = values[field];
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '') || date <= '0001-01-01' ||
        !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
        errors[field] = 'Vul een geldige datum in.';
    }
    return errors;
}

export function fieldErrors(errors = {}) {
    return Object.fromEntries(Object.entries(errors).map(([key, messages]) => {
        const field = key.split('.').pop();
        return [field.charAt(0).toLowerCase() + field.slice(1), Array.isArray(messages) ? messages.join(' ') : String(messages)];
    }));
}

export function contentPayload(values, initialValues, project) {
    const field = project ? 'datum' : 'publicatiedatum';
    // Behoud bestaande tijdinformatie zolang de gebruiker de datum niet verandert.
    return { ...values, [field]: initialValues[field]?.slice(0, 10) === values[field]
        ? initialValues[field] : `${values[field]}T00:00:00` };
}

export function safeReturnPath(path) {
    return typeof path === 'string' && path.startsWith('/') && !path.startsWith('//') && !path.includes('\\') ? path : '/';
}
