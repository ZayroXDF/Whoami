namespace Whoami.Api.Models;

// Structuur van een blogpost
public class Blogpost
{
    public int Id { get; set; }
    public string Titel { get; set; } = "";
    public string Inhoud { get; set; } = "";
    public DateTime Publicatiedatum { get; set; }
}