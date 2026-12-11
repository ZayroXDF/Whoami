using System.Net;
using System.Net.Http.Json;
using System.Text.Json.Nodes;

namespace Whoami.Api.Tests;

public class SecurityTests
{
    [Theory]
    [InlineData("register", false)]
    [InlineData("register", true)]
    [InlineData("login", false)]
    [InlineData("login", true)]
    public async Task Authentication_WithoutValidCsrf_Returns400(string endpoint, bool invalid)
    {
        await using var session = new ApiTestSession();
        await CsrfTestHelper.AddCsrfTokenAsync(session.Client);
        SetInvalidToken(session.Client, invalid);

        using var response = await session.Client.PostAsJsonAsync($"/api/auth/{endpoint}",
            new { session.Email, ApiTestSession.Password });

        await AssertCsrfErrorAsync(response);
        Assert.False(await session.UserExistsAsync());
    }

    public static IEnumerable<object[]> InvalidCsrfCases()
    {
        foreach (var resource in new[] { "projects", "blogposts" })
        foreach (var method in new[] { "POST", "PUT", "DELETE" })
        foreach (var invalid in new[] { false, true })
            yield return [resource, method, invalid];
    }

    [Theory]
    [MemberData(nameof(InvalidCsrfCases))]
    public async Task Write_WithoutValidCsrf_DoesNotChangeData(
        string resource, string method, bool invalid)
    {
        await using var session = new ApiTestSession();
        await session.LoginAsync();
        var payload = ApiTestSession.ValidPayload(resource);
        using var created = await session.CreateAsync(resource, payload);
        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        var original = await created.Content.ReadFromJsonAsync<JsonObject>();
        var path = $"/api/{resource}/{original!["id"]}";

        SetInvalidToken(session.Client, invalid);
        payload["titel"] = "Dit mag niet worden opgeslagen";
        using var response = method switch
        {
            "POST" => await session.CreateAsync(resource, payload),
            "PUT" => await session.Client.PutAsJsonAsync(path, payload),
            _ => await session.Client.DeleteAsync(path)
        };

        await AssertCsrfErrorAsync(response);
        var unchanged = await session.Client.GetFromJsonAsync<JsonObject>(path);
        Assert.True(JsonNode.DeepEquals(original, unchanged));
    }

    [Fact]
    public async Task Login_RequiresNewToken_ForAuthenticatedRequests()
    {
        await using var session = new ApiTestSession();
        await session.LoginAsync(refreshToken: false);

        using var rejected = await session.CreateAsync("projects", ApiTestSession.ValidPayload("projects"));
        await AssertCsrfErrorAsync(rejected);

        await CsrfTestHelper.AddCsrfTokenAsync(session.Client);
        using var accepted = await session.CreateAsync("projects", ApiTestSession.ValidPayload("projects"));
        Assert.Equal(HttpStatusCode.Created, accepted.StatusCode);
    }

    [Theory]
    [InlineData("Gast")]
    [InlineData("Editor")]
    [InlineData("Admin")]
    public async Task Me_ReturnsUserAndRole_AndLogoutEndsSession(string role)
    {
        await using var session = new ApiTestSession();
        using var anonymous = await session.Client.GetAsync("/api/auth/me");
        Assert.Equal(HttpStatusCode.Unauthorized, anonymous.StatusCode);

        await session.LoginAsync(role);
        var me = await session.Client.GetFromJsonAsync<JsonObject>("/api/auth/me");
        Assert.Equal(session.Email, me!["email"]!.GetValue<string>());
        Assert.Contains(role, me["roles"]!.AsArray().Select(value => value!.GetValue<string>()));

        using var logout = await session.Client.PostAsync("/api/auth/logout", null);
        Assert.Equal(HttpStatusCode.OK, logout.StatusCode);
        using var afterLogout = await session.Client.GetAsync("/api/auth/me");
        Assert.Equal(HttpStatusCode.Unauthorized, afterLogout.StatusCode);

        // Na uitloggen mag de oude authenticatiecookie geen schrijfrechten geven.
        await CsrfTestHelper.AddCsrfTokenAsync(session.Client);
        using var denied = await session.CreateAsync("projects", ApiTestSession.ValidPayload("projects"));
        Assert.Equal(HttpStatusCode.Unauthorized, denied.StatusCode);
    }

    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public async Task Logout_WithoutValidCsrf_KeepsSession(bool invalid)
    {
        await using var session = new ApiTestSession();
        await session.LoginAsync();
        SetInvalidToken(session.Client, invalid);

        using var logout = await session.Client.PostAsync("/api/auth/logout", null);
        await AssertCsrfErrorAsync(logout);
        using var me = await session.Client.GetAsync("/api/auth/me");
        Assert.Equal(HttpStatusCode.OK, me.StatusCode);
    }

    [Theory]
    [InlineData("projects")]
    [InlineData("blogposts")]
    public async Task Admin_CanCreateUpdateAndDelete(string resource)
    {
        await using var session = new ApiTestSession();
        await session.LoginAsync("Admin");
        var payload = ApiTestSession.ValidPayload(resource);
        using var created = await session.CreateAsync(resource, payload);
        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        var data = await created.Content.ReadFromJsonAsync<JsonObject>();
        var path = $"/api/{resource}/{data!["id"]}";
        Assert.Equal(path, created.Headers.Location!.ToString());

        payload["titel"] = "Gewijzigd door Admin";
        using var updated = await session.Client.PutAsJsonAsync(path, payload);
        Assert.Equal(HttpStatusCode.NoContent, updated.StatusCode);
        var saved = await session.Client.GetFromJsonAsync<JsonObject>(path);
        Assert.Equal("Gewijzigd door Admin", saved!["titel"]!.GetValue<string>());

        using var deleted = await session.Client.DeleteAsync(path);
        Assert.Equal(HttpStatusCode.NoContent, deleted.StatusCode);
        using var missing = await session.Client.GetAsync(path);
        Assert.Equal(HttpStatusCode.NotFound, missing.StatusCode);
        using var updateMissing = await session.Client.PutAsJsonAsync(path, payload);
        Assert.Equal(HttpStatusCode.NotFound, updateMissing.StatusCode);
        using var deleteMissing = await session.Client.DeleteAsync(path);
        Assert.Equal(HttpStatusCode.NotFound, deleteMissing.StatusCode);
    }

    [Theory]
    [InlineData("projects", "PUT", false)]
    [InlineData("projects", "DELETE", false)]
    [InlineData("blogposts", "PUT", false)]
    [InlineData("blogposts", "DELETE", false)]
    [InlineData("projects", "PUT", true)]
    [InlineData("projects", "DELETE", true)]
    [InlineData("blogposts", "PUT", true)]
    [InlineData("blogposts", "DELETE", true)]
    public async Task Write_WithoutRequiredRole_DoesNotChangeData(
        string resource, string method, bool guest)
    {
        await using var owner = new ApiTestSession();
        await owner.LoginAsync();
        var payload = ApiTestSession.ValidPayload(resource);
        using var created = await owner.CreateAsync(resource, payload);
        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        var original = await created.Content.ReadFromJsonAsync<JsonObject>();
        var path = $"/api/{resource}/{original!["id"]}";

        await using var visitor = new ApiTestSession();
        if (guest) await visitor.LoginAsync("Gast");
        else await CsrfTestHelper.AddCsrfTokenAsync(visitor.Client);

        payload["titel"] = "Onbevoegde wijziging";
        using var response = method == "PUT"
            ? await visitor.Client.PutAsJsonAsync(path, payload)
            : await visitor.Client.DeleteAsync(path);

        Assert.Equal(guest ? HttpStatusCode.Forbidden : HttpStatusCode.Unauthorized,
            response.StatusCode);
        var unchanged = await owner.Client.GetFromJsonAsync<JsonObject>(path);
        Assert.True(JsonNode.DeepEquals(original, unchanged));
    }

    private static void SetInvalidToken(HttpClient client, bool invalid)
    {
        client.DefaultRequestHeaders.Remove("X-CSRF-TOKEN");
        if (invalid) client.DefaultRequestHeaders.Add("X-CSRF-TOKEN", "ongeldig-token");
    }

    private static async Task AssertCsrfErrorAsync(HttpResponseMessage response)
    {
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        var error = await response.Content.ReadFromJsonAsync<JsonObject>();
        Assert.Equal("Ongeldig of ontbrekend CSRF-token.", error!["message"]!.GetValue<string>());
    }
}
