using System.ComponentModel.DataAnnotations;

namespace Whoami.Api.Validation;

public sealed class GitHubUrlAttribute : ValidationAttribute
{
    public GitHubUrlAttribute()
        : base("Gebruik een geldige HTTPS-link naar github.com.")
    {
    }

    public override bool IsValid(object? value)
    {
        // Een project hoeft geen openbare repository te hebben.
        if (value is string { Length: 0 })
        {
            return true;
        }

        return value is string url &&
            url == url.Trim() &&
            Uri.TryCreate(url, UriKind.Absolute, out var uri) &&
            uri.Scheme == Uri.UriSchemeHttps &&
            uri.Host.Equals("github.com", StringComparison.OrdinalIgnoreCase) &&
            uri.IsDefaultPort &&
            string.IsNullOrEmpty(uri.UserInfo);
    }
}
