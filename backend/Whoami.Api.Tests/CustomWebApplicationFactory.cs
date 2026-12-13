using Microsoft.Extensions.DependencyInjection.Extensions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Whoami.Api.Data;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.Configuration;
using Microsoft.Data.SqlClient;

namespace Whoami.Api.Tests;

public class CustomWebApplicationFactory
    : WebApplicationFactory<Program>
{
    protected override void ConfigureWebHost(
        IWebHostBuilder builder)
    {
        var connectionString =
        Environment.GetEnvironmentVariable(
            "ConnectionStrings__DefaultConnection")
        ?? "Server=.\\SQLEXPRESS;Database=WhoamiTestDb;" +
        "Trusted_Connection=True;TrustServerCertificate=True;";

        // Ook de configuratie verwijst uitsluitend naar de testdatabase.
        SqlConnectionStringBuilder connectionBuilder =
            new SqlConnectionStringBuilder(connectionString);
        if (connectionBuilder.InitialCatalog != "WhoamiTestDb")
        {
            throw new InvalidOperationException("Tests mogen alleen WhoamiTestDb gebruiken.");
        }

        builder.UseSetting("ConnectionStrings:DefaultConnection", connectionString);

        builder.ConfigureTestServices(services =>
        {
            // Bestaande databaseconfiguratie verwijderen
            services.RemoveAll<DbContextOptions<AppDbContext>>();
            services.RemoveAll<IDbContextOptionsConfiguration<AppDbContext>>();

            // Aparte testdatabase gebruiken
            services.AddDbContext<AppDbContext>((provider, options) =>
            {
                var configuredConnection = provider.GetRequiredService<IConfiguration>()
                    .GetConnectionString("DefaultConnection");

                var connection = new Microsoft.Data.SqlClient.SqlConnectionStringBuilder(
                    configuredConnection);

                // Stop vóór databasegebruik wanneer de database onverwacht afwijkt.
                if (connection.InitialCatalog != "WhoamiTestDb")
                {
                    throw new InvalidOperationException("Tests mogen alleen WhoamiTestDb gebruiken.");
                }

                options.UseSqlServer(configuredConnection);
            });
        });
    }
}
