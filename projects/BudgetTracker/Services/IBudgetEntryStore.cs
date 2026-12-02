using BudgetTracker.Models;

namespace BudgetTracker.Services;

public interface IBudgetEntryStore
{
    Task<IReadOnlyList<BudgetEntry>> GetAllAsync(CancellationToken cancellationToken = default);
    Task AddAsync(BudgetEntry entry, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default);
}
