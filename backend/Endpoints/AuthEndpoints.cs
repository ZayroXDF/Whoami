
using Microsoft.AspNetCore.Identity;
using Whoami.Api.DTOs;
using System.Security.Claims;
using Microsoft.AspNetCore.Antiforgery;

namespace Whoami.Api.Endpoints;

public static class AuthEndpoints
{
    public static void MapAuthEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/auth");

        // REGISTRATIE
        group.MapPost("/register", async (
            RegisterDto dto,
            UserManager<IdentityUser> userManager) =>
        {
            var user = new IdentityUser
            {
                UserName = dto.Email,
                Email = dto.Email
            };

            var result = await userManager.CreateAsync(
                user, dto.Password
            );

            if (!result.Succeeded)
            {
                return Results.BadRequest(result.Errors);
            }

            var roleResult = await userManager.AddToRoleAsync(
                user, "Gast"
            );

            if (!roleResult.Succeeded)
            {
                return Results.Problem(
                    "De Gast-rol kon niet worden toegekend."
                );
            }

            return Results.Ok(new
            {
                Message = "Gebruiker succesvol geregistreerd."
            });
        });

        // LOGIN - NIEUW TOEGEVOEGD
        group.MapPost("/login", async (
            LoginDto dto,
            SignInManager<IdentityUser> signInManager) =>
        {
            var result = await signInManager.PasswordSignInAsync(
                dto.Email,
                dto.Password,
                isPersistent: false,
                lockoutOnFailure: true
            );

            if (!result.Succeeded)
            {
                return Results.Unauthorized();
            }

            return Results.Ok(new
            {
                Message = "Succesvol ingelogd."
            });
        });

        // HUIDIGE GEBRUIKER OPHALEN
        group.MapGet("/me", async (
            ClaimsPrincipal principal,
            UserManager<IdentityUser> userManager) =>
        {
            var user = await userManager.GetUserAsync(principal);

            if (user == null)
            {
                return Results.Unauthorized();
            }

            var roles = await userManager.GetRolesAsync(user);

            return Results.Ok(new
            {
                Id = user.Id,
                Email = user.Email,
                Roles = roles
            });

        }).RequireAuthorization();

        // LOGOUT
        group.MapPost("/logout", async (
            SignInManager<IdentityUser> signInManager) =>
        {
            await signInManager.SignOutAsync();

            return Results.Ok(new
            {
                Message = "Succesvol uitgelogd."
            });

        }).RequireAuthorization();

        // CSRF-TOKEN OPHALEN
        group.MapGet("/csrf", (
            HttpContext context,
            IAntiforgery antiforgery) =>
        {
            var tokens = antiforgery.GetAndStoreTokens(context);

            return Results.Ok(new
            {
                Token = tokens.RequestToken
            });
        });
    }
}
