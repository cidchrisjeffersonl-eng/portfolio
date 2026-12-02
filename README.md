# Chris Jefferson Cid — Portfolio

Personal portfolio built with React, TypeScript, and Vite.

The visual direction is an industrial field atlas: warm grid paper, ink-heavy
type, signal-lime markers, and schematic project diagrams.

## Stack

- **Framework:** React + TypeScript
- **Styling:** Tailwind CSS v4
- **Components:** shadcn/ui-style Button and Card primitives
- **Animations:** Framer Motion
- **Icons:** Lucide

Three.js, GSAP, and Recharts are not included because the current portfolio does
not need 3D scenes, timeline-driven animation, or data charts.

## Development

```sh
npm install
npm run dev
```

## Validation

```sh
npm run lint
npm run build
```

The production build runs TypeScript checks before Vite builds the site.

## Standalone .NET project

The portfolio also includes Pocket Ledger, a local-first C# / ASP.NET Core
budget tracker under `projects/BudgetTracker`.

```sh
dotnet run --project projects/BudgetTracker/BudgetTracker.csproj
```

Budget entries are stored in the user's local application-data folder; the
tracker does not connect to a bank or send entries to a third party. See the
project README for details.
