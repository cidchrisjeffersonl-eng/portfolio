using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using BudgetTracker.Models;
using BudgetTracker.Services;

namespace BudgetTracker.Pages;

public class IndexModel : PageModel
{
    private readonly IBudgetEntryStore _store;

    public IndexModel(IBudgetEntryStore store)
    {
        _store = store;
    }

    [BindProperty]
    public BudgetEntry NewEntry { get; set; } = new();

    public IReadOnlyList<BudgetEntry> Entries { get; private set; } = [];
    public decimal MonthlyIncome { get; private set; }
    public decimal MonthlyExpenses { get; private set; }
    public decimal TotalBalance { get; private set; }
    public string CurrentMonth { get; private set; } = string.Empty;

    public async Task OnGetAsync(CancellationToken cancellationToken)
    {
        await LoadPageAsync(cancellationToken);
    }

    public async Task<IActionResult> OnPostAddAsync(CancellationToken cancellationToken)
    {
        if (!ModelState.IsValid)
        {
            await LoadPageAsync(cancellationToken);
            return Page();
        }

        await _store.AddAsync(NewEntry, cancellationToken);
        return RedirectToPage();
    }

    public async Task<IActionResult> OnPostDeleteAsync(
        Guid id,
        CancellationToken cancellationToken)
    {
        await _store.DeleteAsync(id, cancellationToken);
        return RedirectToPage();
    }

    private async Task LoadPageAsync(CancellationToken cancellationToken)
    {
        var entries = await _store.GetAllAsync(cancellationToken);
        Entries = entries
            .OrderByDescending(entry => entry.Date)
            .ThenByDescending(entry => entry.Id)
            .ToArray();

        var today = DateOnly.FromDateTime(DateTime.Today);
        var thisMonth = entries.Where(entry =>
            entry.Date.Year == today.Year && entry.Date.Month == today.Month);

        MonthlyIncome = thisMonth
            .Where(entry => entry.Kind == BudgetEntryKind.Income)
            .Sum(entry => entry.Amount);
        MonthlyExpenses = thisMonth
            .Where(entry => entry.Kind == BudgetEntryKind.Expense)
            .Sum(entry => entry.Amount);
        TotalBalance = entries.Sum(entry =>
            entry.Kind == BudgetEntryKind.Income ? entry.Amount : -entry.Amount);
        CurrentMonth = today.ToString("MMMM yyyy");
    }
}
