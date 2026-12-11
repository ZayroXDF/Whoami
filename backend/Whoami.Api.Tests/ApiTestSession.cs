using System.Net;
using System.Net.Http.Json;
using System.Text.Json.Nodes;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Whoami.Api.Data;

namespace Whoami.Api.Tests;

// Elke aanvullende test bezit zijn eigen gebruiker, client en testrecords.
internal sealed class ApiTestSession : IAsyncDisposable
{
    private readonly CustomWebApplicationFactory factory = new();
    private readonly List<(string Resource, int Id)> records = [];
    public HttpClient Client { get; }
    public string Email { get; } = $"aanvullend-{Guid.NewGuid()}@test.nl";
    public const string Password = "Test123!";

    public ApiTestSession()
    {
        Client = factory.CreateClient();
        using var scope = factory.Services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        Assert.Equal("WhoamiTestDb", db.Database.GetDbConnection().Database);
    }

    public async Task LoginAsync(string role = "Editor", bool refreshToken = true)
    {
        await CsrfTestHelper.AddCsrfTokenAsync(Client);
        using var register = await Client.PostAsJsonAsync("/api/auth/register",
            new { Email, Password });
        Assert.Equal(HttpStatusCode.OK, register.StatusCode);

        using var scope = factory.Services.CreateScope();
        var manager = scope.ServiceProvider.GetRequiredService<UserManager<IdentityUser>>();
        var user = await manager.FindByEmailAsync(Email);
        Assert.NotNull(user);

        if (role != "Gast")
        {
            Assert.True((await manager.RemoveFromRoleAsync(user, "Gast")).Succeeded);
            Assert.True((await manager.AddToRoleAsync(user, role)).Succeeded);
        }

        using var login = await Client.PostAsJsonAsync("/api/auth/login",
            new { Email, Password });
        Assert.Equal(HttpStatusCode.OK, login.StatusCode);

        if (refreshToken)
        {
            await CsrfTestHelper.AddCsrfTokenAsync(Client);
        }
    }

    public static JsonObject ValidPayload(string resource)
    {
        return resource == "projects"
            ? new JsonObject
            {
                ["titel"] = "Aanvullende projecttest",
                ["beschrijving"] = "Alleen voor deze integratietest",
                ["categorie"] = "Software",
                ["gitHubUrl"] = "https://github.com/test",
                ["datum"] = "2026-01-15T00:00:00"
            }
            : new JsonObject
            {
                ["titel"] = "Aanvullende blogtest",
                ["inhoud"] = "Alleen voor deze integratietest",
                ["publicatiedatum"] = "2026-01-15T00:00:00"
            };
    }

    public async Task<HttpResponseMessage> CreateAsync(string resource, JsonObject payload)
    {
        var response = await Client.PostAsJsonAsync($"/api/{resource}", payload);

        // Ook een onverwacht geslaagde negatieve test moet zijn record opruimen.
        if (response.StatusCode == HttpStatusCode.Created)
        {
            // Bufferen zodat de test dezelfde response nog kan uitlezen.
            var data = JsonNode.Parse(await response.Content.ReadAsStringAsync());
            records.Add((resource, data!["id"]!.GetValue<int>()));
        }

        return response;
    }

    public async Task<bool> UserExistsAsync()
    {
        using var scope = factory.Services.CreateScope();
        var manager = scope.ServiceProvider.GetRequiredService<UserManager<IdentityUser>>();
        return await manager.FindByEmailAsync(Email) != null;
    }

    public async ValueTask DisposeAsync()
    {
        try
        {
            using var scope = factory.Services.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            Assert.Equal("WhoamiTestDb", db.Database.GetDbConnection().Database);

            foreach (var (resource, id) in records)
            {
                if (resource == "projects")
                {
                    var project = await db.Projects.FindAsync(id);
                    if (project != null) db.Projects.Remove(project);
                }
                else
                {
                    var blogpost = await db.Blogposts.FindAsync(id);
                    if (blogpost != null) db.Blogposts.Remove(blogpost);
                }
            }

            await db.SaveChangesAsync();

            var manager = scope.ServiceProvider.GetRequiredService<UserManager<IdentityUser>>();
            var user = await manager.FindByEmailAsync(Email);
            if (user != null)
            {
                Assert.True((await manager.DeleteAsync(user)).Succeeded);
            }
        }
        finally
        {
            Client.Dispose();
            await factory.DisposeAsync();
        }
    }
}
