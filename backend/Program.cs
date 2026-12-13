using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Whoami.Api.Data;
using Whoami.Api.Endpoints;
using Whoami.Api.Services;
using Microsoft.AspNetCore.Antiforgery;

var builder = WebApplication.CreateBuilder(args);

var requireSecureCookies =
    builder.Configuration.GetValue<bool>("Security:RequireSecureCookies");

// Invoer-DTO's valideren voordat een endpoint wordt uitgevoerd.
builder.Services.AddValidation();

// Swagger registreren
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// CORS registreren voor de React-frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

// Database registreren via Dependency Injection
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")
    )
);

// Identity registreren voor gebruikers en rollen
builder.Services.AddIdentity<IdentityUser, IdentityRole>()
    .AddEntityFrameworkStores<AppDbContext>()
    .AddDefaultTokenProviders();


builder.Services.ConfigureApplicationCookie(options =>
{
    options.Cookie.HttpOnly = true;
    options.Cookie.SameSite = SameSiteMode.Strict;

    options.Cookie.SecurePolicy = requireSecureCookies
        ? CookieSecurePolicy.Always
        : CookieSecurePolicy.SameAsRequest;

    options.Events.OnRedirectToLogin = context =>
    {
        context.Response.StatusCode = StatusCodes.Status401Unauthorized;
        return Task.CompletedTask;
    };

    options.Events.OnRedirectToAccessDenied = context =>
    {
        context.Response.StatusCode = StatusCodes.Status403Forbidden;
        return Task.CompletedTask;
    };
});


// Autorisatie registreren
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("EditorOrAdmin", policy =>
        policy.RequireRole("Editor", "Admin"));
});


// Service registreren via Dependency Injection
builder.Services.AddScoped<ProjectService>();
builder.Services.AddScoped<BlogpostService>();

// CSRF-BEVEILIGING REGISTREREN
builder.Services.AddAntiforgery(options =>
{
    options.HeaderName = "X-CSRF-TOKEN";

    options.Cookie.Name = "Whoami.Antiforgery";

    options.Cookie.HttpOnly = true;

    options.Cookie.SameSite = SameSiteMode.Strict;

    options.Cookie.SecurePolicy = requireSecureCookies
        ? CookieSecurePolicy.Always
        : CookieSecurePolicy.SameAsRequest;
});

var app = builder.Build();


 // Rollen aanmaken als ze nog niet bestaan
using (var scope = app.Services.CreateScope())
{
    var roleManager = scope.ServiceProvider
        .GetRequiredService<RoleManager<IdentityRole>>();

    string[] rollen = { "Gast", "Editor", "Admin" };

    foreach (var rol in rollen)
    {
        if (!await roleManager.RoleExistsAsync(rol))
        {
            var resultaat = await roleManager.CreateAsync(
                new IdentityRole(rol)
            );

            if (!resultaat.Succeeded)
            {
                throw new Exception(
                    $"Aanmaken van rol {rol} is mislukt."
                );
            }
        }
    }
}

// CORS inschakelen voor de React-frontend
app.UseCors("ReactFrontend");

// Authenticatie en autorisatie inschakelen
app.UseAuthentication();
app.UseAuthorization();

// CSRF-BEVEILIGING CONTROLEREN
app.Use(async (context, next) =>
{
    var method = context.Request.Method;

    var isApiRequest =
        context.Request.Path.StartsWithSegments("/api");

    var requiresValidation =
        HttpMethods.IsPost(method) ||
        HttpMethods.IsPut(method) ||
        HttpMethods.IsPatch(method) ||
        HttpMethods.IsDelete(method);

    if (isApiRequest && requiresValidation)
    {
        var antiforgery = context.RequestServices
            .GetRequiredService<IAntiforgery>();

        try
        {
            await antiforgery.ValidateRequestAsync(context);
        }
        catch (AntiforgeryValidationException)
        {
            context.Response.StatusCode =
                StatusCodes.Status400BadRequest;

            await context.Response.WriteAsJsonAsync(new
            {
                Message = "Ongeldig of ontbrekend CSRF-token."
            });

            return;
        }
    }

    await next(context);
});

// Swagger inschakelen
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// Endpoints registreren
app.MapProjectEndpoints();
app.MapBlogpostEndpoints();
app.MapAuthEndpoints();

app.Run();

public partial class Program { }