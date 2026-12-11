import test from 'node:test'
import assert from 'node:assert/strict'
import { validateContent, fieldErrors, contentPayload, safeReturnPath } from '../src/utils/contentValidation.js'

const project = { titel: 'Portfolio', beschrijving: 'Beschrijving', categorie: 'Software', gitHubUrl: '', datum: '2026-12-11' };
const blog = { titel: 'Blog', inhoud: 'Mijn inhoud', publicatiedatum: '2026-12-11' };

test('geldige projecten en blogs, inclusief optionele link', () => {
    assert.deepEqual(validateContent(project, true), {});
    assert.deepEqual(validateContent(blog, false), {});
});
for (const [field, length] of [['titel', 200], ['beschrijving', 10000], ['categorie', 100]]) {
    test(`projectgrens en witruimte voor ${field}`, () => {
        assert.equal(validateContent({ ...project, [field]: 'x'.repeat(length) }, true)[field], undefined);
        assert.ok(validateContent({ ...project, [field]: 'x'.repeat(length + 1) }, true)[field]);
        assert.ok(validateContent({ ...project, [field]: '   ' }, true)[field]);
    });
}
test('bloginhoud heeft dezelfde grens als backend', () => {
    assert.equal(validateContent({ ...blog, inhoud: 'x'.repeat(50000) }, false).inhoud, undefined);
    assert.ok(validateContent({ ...blog, inhoud: 'x'.repeat(50001) }, false).inhoud);
});
for (const url of ['javascript:alert(1)', 'http://github.com/test', 'https://github.com.evil.test', 'https://user@github.com/test', 'https://github.com:444/test', ' https://github.com/test']) {
    test(`ongeldige repositorylink: ${url}`, () => assert.ok(validateContent({ ...project, gitHubUrl: url }, true).gitHubUrl));
}
for (const date of ['', '0001-01-01', '2026-02-30', 'geen-datum', '2025-02-29']) {
    test(`ongeldige datum: ${date}`, () => assert.ok(validateContent({ ...project, datum: date }, true).datum));
}
test('schrikkeldatum en toekomstige datum zijn toegestaan', () => {
    assert.deepEqual(validateContent({ ...project, datum: '2028-02-29' }, true), {});
});
test('backendveldfouten worden aan de invoervelden gekoppeld', () => {
    assert.deepEqual(fieldErrors({ 'dto.Titel': ['Verplicht'], GitHubUrl: ['Ongeldig'] }), { titel: 'Verplicht', gitHubUrl: 'Ongeldig' });
});
test('ongewijzigde datum behoudt oorspronkelijke tijd en offset', () => {
    assert.equal(contentPayload(project, { datum: '2026-12-11T23:59:30Z' }, true).datum, '2026-12-11T23:59:30Z');
    assert.equal(contentPayload(project, { datum: '2026-12-10T23:59:30Z' }, true).datum, '2026-12-11T00:00:00');
});
for (const path of ['https://evil.test', '//evil.test', null]) {
    test(`externe terugkeerroute wordt geweigerd: ${path}`, () => assert.equal(safeReturnPath(path), '/'));
}
test('interne terugkeerroute blijft behouden', () => assert.equal(safeReturnPath('/beheer/blog/1/bewerken'), '/beheer/blog/1/bewerken'));
