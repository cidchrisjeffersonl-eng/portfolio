using System.Text.Json;
using BudgetTracker.Models;

namespace BudgetTracker.Services;

public sealed class JsonBudgetEntryStore : IBudgetEntryStore
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        WriteIndented = true
    };

    private readonly string _filePath;
    private readonly SemaphoreSlim _gate = new(1, 1);

    public JsonBudgetEntryStore(IConfiguration configuration)
    {
        var dataDirectory = configuration["BudgetTracker:DataDirectory"];
        if (string.IsNullOrWhiteSpace(dataDirectory))
        {
            dataDirectory = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "Chris Jefferson Cid",
                "BudgetTracker");
        }

        _filePath = Path.Combine(dataDirectory, "entries.json");
    }

    public async Task<IReadOnlyList<BudgetEntry>> GetAllAsync(
        CancellationToken cancellationToken = default)
    {
        await _gate.WaitAsync(cancellationToken);
        try
        {
            if (!File.Exists(_filePath))
            {
                return [];
            }

            var json = await File.ReadAllTextAsync(_filePath, cancellationToken);
            return JsonSerializer.Deserialize<List<BudgetEntry>>(json, JsonOptions)
                ?? throw new InvalidDataException("The budget data file contains no valid entries.");
        }
        finally
        {
            _gate.Release();
        }
    }

    public async Task AddAsync(
        BudgetEntry entry,
        CancellationToken cancellationToken = default)
    {
        await _gate.WaitAsync(cancellationToken);
        try
        {
            var entries = await ReadEntriesAsync(cancellationToken);
            entries.Add(entry);
            await WriteEntriesAsync(entries, cancellationToken);
        }
        finally
        {
            _gate.Release();
        }
    }

    public async Task<bool> DeleteAsync(
        Guid id,
        CancellationToken cancellationToken = default)
    {
        await _gate.WaitAsync(cancellationToken);
        try
        {
            var entries = await ReadEntriesAsync(cancellationToken);
            var removed = entries.RemoveAll(entry => entry.Id == id) > 0;
            if (removed)
            {
                await WriteEntriesAsync(entries, cancellationToken);
            }

            return removed;
        }
        finally
        {
            _gate.Release();
        }
    }

    private async Task<List<BudgetEntry>> ReadEntriesAsync(CancellationToken cancellationToken)
    {
        if (!File.Exists(_filePath))
        {
            return [];
        }

        var json = await File.ReadAllTextAsync(_filePath, cancellationToken);
        return JsonSerializer.Deserialize<List<BudgetEntry>>(json, JsonOptions)
            ?? throw new InvalidDataException("The budget data file contains no valid entries.");
    }

    private async Task WriteEntriesAsync(
        List<BudgetEntry> entries,
        CancellationToken cancellationToken)
    {
        var directory = Path.GetDirectoryName(_filePath)
            ?? throw new InvalidOperationException("The budget data directory is invalid.");
        Directory.CreateDirectory(directory);

        var temporaryPath = $"{_filePath}.tmp";
        var json = JsonSerializer.Serialize(entries, JsonOptions);
        await File.WriteAllTextAsync(temporaryPath, json, cancellationToken);
        File.Move(temporaryPath, _filePath, overwrite: true);
    }
}
