# Pocket Ledger

A personal budget tracker built with C# and ASP.NET Core Razor Pages on .NET 10.
It lets you record income and expenses, review monthly totals, and remove entries.

## Run locally

```powershell
dotnet run --project projects\BudgetTracker\BudgetTracker.csproj
```

Open the local URL printed by ASP.NET Core. No database or external account is
required.

## Data and privacy

Entries are written to `entries.json` in the current user's local application
data directory under `Chris Jefferson Cid\BudgetTracker`. Nothing connects to a
bank or transmits entries to a third party. To use a different data directory,
set the `BudgetTracker__DataDirectory` environment variable before starting the
app.

Amounts are displayed in Philippine pesos. Keep a backup of `entries.json` if
you want to preserve your records.
