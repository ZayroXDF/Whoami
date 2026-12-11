using System.ComponentModel.DataAnnotations;

namespace Whoami.Api.DTOs;

public class RegisterDto
{
    [Required(ErrorMessage = "Vul een e-mailadres in.")]
    [EmailAddress(ErrorMessage = "Vul een geldig e-mailadres in.")]
    [StringLength(256, ErrorMessage = "Gebruik maximaal 256 tekens voor het e-mailadres.")]
    public string Email { get; set; } = "";

    // Identity controleert bij registratie ook de bestaande wachtwoordregels.
    [Required(ErrorMessage = "Vul een wachtwoord in.")]
    public string Password { get; set; } = "";
}
