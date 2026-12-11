using System.Net.Http.Json;

namespace Whoami.Api.Tests;

public static class CsrfTestHelper
{
    public static async Task AddCsrfTokenAsync(HttpClient client)
    {
        using var response = await client.GetAsync("/api/auth/csrf");

        response.EnsureSuccessStatusCode();

        var data = await response.Content
            .ReadFromJsonAsync<CsrfTokenResponse>();

        if (string.IsNullOrWhiteSpace(data?.Token))
        {
            throw new InvalidOperationException(
                "Geen geldig CSRF-token ontvangen.");
        }

        client.DefaultRequestHeaders.Remove("X-CSRF-TOKEN");

        client.DefaultRequestHeaders.Add(
            "X-CSRF-TOKEN", data.Token);
    }

    private sealed class CsrfTokenResponse
    {
        public string Token { get; set; } = "";
    }
}
