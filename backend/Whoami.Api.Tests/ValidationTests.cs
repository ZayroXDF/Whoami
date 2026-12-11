using System.Net;
using System.Net.Http.Json;
using System.Text.Json.Nodes;

namespace Whoami.Api.Tests;

public class ValidationTests
{
    public static IEnumerable<object?[]> InvalidContentCases()
    {
        foreach (var resource in new[] { "projects", "blogposts" })
        {
            yield return [resource, "titel", null];
            yield return [resource, "titel", "   "];
            yield return [resource, "titel", new string('x', 201)];
            var content = resource == "projects" ? "beschrijving" : "inhoud";
            yield return [resource, content, ""];
            yield return [resource, content, new string('x', resource == "projects" ? 10001 : 50001)];
            var date = resource == "projects" ? "datum" : "publicatiedatum";
            yield return [resource, date, null];
            yield return [resource, date, "0001-01-01T00:00:00"];
        }

        yield return ["projects", "categorie", "   "];
        yield return ["projects", "categorie", new string('x', 101)];
        yield return ["projects", "gitHubUrl", "javascript:alert(1)"];
        yield return ["projects", "gitHubUrl", "https://github.com.evil.example/test"];
        yield return ["projects", "gitHubUrl", "http://github.com/test"];
        yield return ["projects", "gitHubUrl", "https://github.com/" + new string('x', 2049)];
    }

    [Theory]
    [MemberData(nameof(InvalidContentCases))]
    public async Task InvalidContent_PostAndPut_Return400WithoutSaving(
        string resource, string field, string? value)
    {
        await using var session = new ApiTestSession();
        await session.LoginAsync();
        var payload = ApiTestSession.ValidPayload(resource);
        using var created = await session.CreateAsync(resource, payload);
        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        var original = await created.Content.ReadFromJsonAsync<JsonObject>();
        var path = $"/api/{resource}/{original!["id"]}";

        // Verwijderen simuleert een ontbrekend veld in de JSON-body.
        if (value == null) payload.Remove(field);
        else payload[field] = value;

        using var rejectedCreate = await session.CreateAsync(resource, payload);
        await AssertFieldErrorAsync(rejectedCreate, field);
        using var rejectedUpdate = await session.Client.PutAsJsonAsync(path, payload);
        await AssertFieldErrorAsync(rejectedUpdate, field);

        var unchanged = await session.Client.GetFromJsonAsync<JsonObject>(path);
        Assert.True(JsonNode.DeepEquals(original, unchanged));
    }

    [Theory]
    [InlineData("register", "email", "geen-email")]
    [InlineData("register", "email", "")]
    [InlineData("register", "password", "")]
    [InlineData("login", "email", "geen-email")]
    [InlineData("login", "email", "")]
    [InlineData("login", "password", "")]
    public async Task InvalidAuthentication_ReturnsFieldErrors(
        string endpoint, string field, string value)
    {
        await using var session = new ApiTestSession();
        await CsrfTestHelper.AddCsrfTokenAsync(session.Client);
        var payload = new JsonObject
        {
            ["email"] = session.Email,
            ["password"] = ApiTestSession.Password
        };
        payload[field] = value;

        using var response = await session.Client.PostAsJsonAsync($"/api/auth/{endpoint}", payload);
        await AssertFieldErrorAsync(response, field);
        Assert.False(await session.UserExistsAsync());
    }

    [Fact]
    public async Task Register_WeakPassword_IsRejectedByIdentity()
    {
        await using var session = new ApiTestSession();
        await CsrfTestHelper.AddCsrfTokenAsync(session.Client);
        using var response = await session.Client.PostAsJsonAsync("/api/auth/register",
            new { session.Email, Password = "weak" });
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.False(await session.UserExistsAsync());
    }

    [Fact]
    public async Task Project_WithoutGitHubUrl_IsAccepted()
    {
        await using var session = new ApiTestSession();
        await session.LoginAsync();
        var payload = ApiTestSession.ValidPayload("projects");
        payload["gitHubUrl"] = "";
        using var response = await session.CreateAsync("projects", payload);
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
    }

    [Theory]
    [InlineData("titel")]
    [InlineData("beschrijving")]
    [InlineData("categorie")]
    [InlineData("gitHubUrl")]
    public async Task Project_ExplicitNull_Returns400(string field)
    {
        await using var session = new ApiTestSession();
        await session.LoginAsync();
        var payload = ApiTestSession.ValidPayload("projects");
        payload[field] = null;
        using var response = await session.CreateAsync("projects", payload);
        await AssertFieldErrorAsync(response, field);
    }

    [Theory]
    [InlineData("projects", "datum", "geen-datum")]
    [InlineData("projects", "datum", null)]
    [InlineData("blogposts", "publicatiedatum", "geen-datum")]
    [InlineData("blogposts", "publicatiedatum", null)]
    public async Task InvalidDateJson_Returns400(string resource, string field, string? value)
    {
        await using var session = new ApiTestSession();
        await session.LoginAsync();
        var payload = ApiTestSession.ValidPayload(resource);
        payload[field] = value;
        using var response = await session.CreateAsync(resource, payload);
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Theory]
    [InlineData("register")]
    [InlineData("login")]
    public async Task Authentication_LongEmail_Returns400(string endpoint)
    {
        await using var session = new ApiTestSession();
        await CsrfTestHelper.AddCsrfTokenAsync(session.Client);
        using var response = await session.Client.PostAsJsonAsync($"/api/auth/{endpoint}",
            new { Email = new string('x', 257) + "@test.nl", ApiTestSession.Password });
        await AssertFieldErrorAsync(response, "email");
    }

    private static async Task AssertFieldErrorAsync(HttpResponseMessage response, string field)
    {
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        var problem = await response.Content.ReadFromJsonAsync<JsonObject>();
        Assert.NotNull(problem!["errors"]);
        Assert.Contains(problem["errors"]!.AsObject(), error =>
            error.Key.EndsWith(field, StringComparison.OrdinalIgnoreCase) &&
            error.Value!.AsArray().Count > 0);
    }
}
