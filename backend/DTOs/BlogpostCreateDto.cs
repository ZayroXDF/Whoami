using System.ComponentModel.DataAnnotations;
using Whoami.Api.Validation;

namespace Whoami.Api.DTOs;

public class BlogpostCreateDto
{
    [Required(ErrorMessage = "Vul een titel in.")]
    [StringLength(200, ErrorMessage = "Gebruik maximaal 200 tekens voor de titel.")]
    public string Titel { get; set; } = "";

    [Required(ErrorMessage = "Vul de inhoud in.")]
    [StringLength(50000, ErrorMessage = "Gebruik maximaal 50000 tekens voor de inhoud.")]
    public string Inhoud { get; set; } = "";

    [NonDefaultDate]
    public DateTime Publicatiedatum { get; set; }
}
