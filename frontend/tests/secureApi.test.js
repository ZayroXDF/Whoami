import test from 'node:test'
import assert from 'node:assert/strict'
import { ApiError, secureApi } from '../src/api/secureApi.js'
import { getProjects, getProjectById, createProject, updateProject, deleteProject } from '../src/api/projectsApi.js'
import { getBlogposts, getBlogpostById, createBlogpost, updateBlogpost, deleteBlogpost } from '../src/api/blogpostsApi.js'
import { register, login, getCurrentUser, logout } from '../src/api/authApi.js'

const baseUrl = "http://localhost:5111/api";

function jsonResponse(data, status = 200) {
    return new Response(JSON.stringify(data), {
        status,
        headers: { "Content-Type": "application/json" }
    });
}

// Fetch vervangen binnen één test; de mock wordt daarna automatisch hersteld.
function mockResponses(t, responses) {
    const calls = [];
    t.mock.method(globalThis, "fetch", async (url, options) => {
        calls.push({ url, options });
        assert.ok(responses.length > 0, "Onverwacht extra HTTP-verzoek");
        const response = responses.shift();
        if (response instanceof Error) throw response;
        return response;
    });
    return calls;
}

for (const [name, call, path] of [
    ["projectenlijst", () => getProjects(), "/projects"],
    ["projectdetail", () => getProjectById(7), "/projects/7"],
    ["bloglijst", () => getBlogposts(), "/blogposts"],
    ["blogdetail", () => getBlogpostById(7), "/blogposts/7"]
]) {
    test(`GET ${name} behoudt data en haalt geen CSRF-token op`, async t => {
        const data = { id: 7, titel: "Test" };
        const calls = mockResponses(t, [jsonResponse(data)]);
        assert.deepEqual(await call(), data);
        assert.equal(calls.length, 1);
        assert.equal(calls[0].url, baseUrl + path);
        assert.equal(calls[0].options.method, "GET");
    });
}

for (const [name, call, method, path] of [
    ["project toevoegen", data => createProject(data), "POST", "/projects"],
    ["project wijzigen", data => updateProject(7, data), "PUT", "/projects/7"],
    ["project verwijderen", () => deleteProject(7), "DELETE", "/projects/7"],
    ["blog toevoegen", data => createBlogpost(data), "POST", "/blogposts"],
    ["blog wijzigen", data => updateBlogpost(7, data), "PUT", "/blogposts/7"],
    ["blog verwijderen", () => deleteBlogpost(7), "DELETE", "/blogposts/7"]
]) {
    test(`${name} gebruikt cookies en CSRF en verwerkt 201/204`, async t => {
        const data = { titel: "Test" };
        const result = { id: 7, ...data };
        const calls = mockResponses(t, [
            jsonResponse({ token: "vers-token" }),
            method === "POST" ? jsonResponse(result, 201) : new Response(null, { status: 204 })
        ]);

        assert.deepEqual(await call(data), method === "POST" ? result : null);
        assert.equal(calls[0].url, baseUrl + "/auth/csrf");
        assert.equal(calls[0].options.cache, "no-store");
        assert.equal(calls[1].url, baseUrl + path);
        assert.equal(calls[1].options.method, method);
        assert.equal(calls[1].options.headers["X-CSRF-TOKEN"], "vers-token");
        assert.ok(calls.every(call => call.options.credentials === "include"));
        if (method === "DELETE") {
            assert.equal(calls[1].options.body, undefined);
        } else {
            assert.deepEqual(JSON.parse(calls[1].options.body), data);
        }
    });
}

test("iedere schrijfactie haalt een nieuw token op, ook na login", async t => {
    const calls = mockResponses(t, [
        jsonResponse({ token: "anoniem" }), jsonResponse({ message: "Ingelogd" }),
        jsonResponse({ token: "ingelogd" }), jsonResponse({ message: "Uitgelogd" })
    ]);
    await login("test@example.com", "Test123!");
    await logout();
    assert.equal(calls[1].options.headers["X-CSRF-TOKEN"], "anoniem");
    assert.equal(calls[3].options.headers["X-CSRF-TOKEN"], "ingelogd");
});

test("400 behoudt veldfouten uit ValidationProblem", async t => {
    const errors = { Titel: ["Vul een titel in."] };
    mockResponses(t, [jsonResponse({ token: "token" }), jsonResponse({ errors }, 400)]);
    await assert.rejects(createProject({}), error => {
        assert.ok(error instanceof ApiError);
        assert.equal(error.status, 400);
        assert.deepEqual(error.errors, errors);
        return true;
    });
});

for (const status of [401, 403, 404, 500]) {
    test(`${status} met lege body behoudt status en geeft een melding`, async t => {
        mockResponses(t, [new Response(null, { status })]);
        await assert.rejects(getProjectById(7), error =>
            error instanceof ApiError && error.status === status && error.message.length > 0);
    });
}

test("Identity-fouten bij registratie blijven zichtbaar", async t => {
    mockResponses(t, [jsonResponse({ token: "token" }), jsonResponse([
        { code: "PasswordTooShort", description: "Wachtwoord is te kort." }
    ], 400)]);
    await assert.rejects(register("test@example.com", "x"), {
        status: 400,
        message: "Wachtwoord is te kort."
    });
});

test("CSRF-fout wordt getoond zonder automatische herhaling", async t => {
    const calls = mockResponses(t, [jsonResponse({ token: "token" }), jsonResponse({
        message: "Ongeldig of ontbrekend CSRF-token."
    }, 400)]);
    await assert.rejects(deleteProject(7), {
        status: 400,
        message: "Ongeldig of ontbrekend CSRF-token."
    });
    assert.equal(calls.length, 2);
});

test("ontbrekend token voorkomt het schrijfverzoek", async t => {
    const calls = mockResponses(t, [jsonResponse({})]);
    await assert.rejects(createProject({}), { message: "Geen geldig CSRF-token ontvangen." });
    assert.equal(calls.length, 1);
});

test("netwerkfout geeft een ApiError met status 0", async t => {
    mockResponses(t, [new TypeError("Failed to fetch")]);
    await assert.rejects(getProjects(), error => error instanceof ApiError && error.status === 0);
});

test("HTML-serverfout verbergt technische inhoud", async t => {
    mockResponses(t, [new Response("<html>Interne fout</html>", { status: 500 })]);
    await assert.rejects(getProjects(), { status: 500, message: "Er is een serverfout opgetreden." });
});

test("me geeft null bij 401 en behoudt andere fouten", async t => {
    mockResponses(t, [new Response(null, { status: 401 }), new Response(null, { status: 500 })]);
    assert.equal(await getCurrentUser(), null);
    await assert.rejects(getCurrentUser(), { status: 500 });
});

test("onjuiste login behoudt de bestaande melding en status", async t => {
    mockResponses(t, [jsonResponse({ token: "token" }), new Response(null, { status: 401 })]);
    await assert.rejects(login("test@example.com", "fout"), {
        status: 401,
        message: "Onjuist e-mailadres of wachtwoord."
    });
});

test("mislukt ophalen van CSRF voorkomt een mutatie", async t => {
    const calls = mockResponses(t, [new Response(null, { status: 403 })]);
    await assert.rejects(secureApi("/projects", { method: "POST", body: {} }), { status: 403 });
    assert.equal(calls.length, 1);
});
