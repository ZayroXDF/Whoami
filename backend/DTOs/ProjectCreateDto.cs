using System.ComponentModel.DataAnnotations;
using Whoami.Api.Validation;

namespace Whoami.Api.DTOs;

public class ProjectCreateDto
{
    [Required(ErrorMessage = "Vul een titel in.")]
    [StringLength(200, ErrorMessage = "Gebruik maximaal 200 tekens voor de titel.")]
    public string Titel { get; set; } = "";

    [Required(ErrorMessage = "Vul een beschrijving in.")]
    [StringLength(10000, ErrorMessage = "Gebruik maximaal 10000 tekens voor de beschrijving.")]
    public string Beschrijving { get; set; } = "";

    [Required(ErrorMessage = "Vul een categorie in.")]
    [StringLength(100, ErrorMessage = "Gebruik maximaal 100 tekens voor de categorie.")]
    public string Categorie { get; set; } = "";

    [StringLength(2048, ErrorMessage = "Gebruik maximaal 2048 tekens voor de URL.")]
    [GitHubUrl]
    public string GitHubUrl { get; set; } = "";

    [NonDefaultDate]
    public DateTime Datum { get; set; }
}
