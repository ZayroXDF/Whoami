using System.ComponentModel.DataAnnotations;

namespace Whoami.Api.Validation;

// Een ontbrekende niet-nullable datum krijgt automatisch DateTime.MinValue.
public sealed class NonDefaultDateAttribute : ValidationAttribute
{
    public NonDefaultDateAttribute()
        : base("Vul een geldige datum in.")
    {
    }

    public override bool IsValid(object? value)
    {
        return value is DateTime date && date != default;
    }
}
