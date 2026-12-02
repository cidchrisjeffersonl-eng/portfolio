using System.ComponentModel.DataAnnotations;

namespace BudgetTracker.Models;

public enum BudgetEntryKind
{
    Income,
    Expense
}

public sealed record BudgetEntry
{
    public Guid Id { get; init; } = Guid.NewGuid();

    [Required, StringLength(80)]
    public string Description { get; init; } = string.Empty;

    [Required, StringLength(40)]
    public string Category { get; init; } = string.Empty;

    [Range(typeof(decimal), "0.01", "999999999")]
    public decimal Amount { get; init; }

    [EnumDataType(typeof(BudgetEntryKind))]
    public BudgetEntryKind Kind { get; init; }

    [DataType(DataType.Date)]
    public DateOnly Date { get; init; } = DateOnly.FromDateTime(DateTime.Today);
}
