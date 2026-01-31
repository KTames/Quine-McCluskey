# Quine–McCluskey Simplifier

A Next.js app that visualizes and simplifies Boolean expressions with the Quine–McCluskey tabular method. It renders the step-by-step tables, prime implicants, and the final simplified expression, with optional binary breakdowns.

## Features

- Step-by-step tables for grouping and combination
- Prime implicant chart and essential/non-essential selection
- Final simplification output
- Optional binary tables per combination step
- Built-in localization (ES/EN) with a language toggle

## Getting started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Structure

- `app/page.tsx`: page orchestration and layout
- `app/lib/quine.ts`: core algorithm utilities
- `app/lib/i18n.tsx`: localization dictionary and provider
- `app/components/`: reusable UI building blocks

## Credits

- Step-by-step procedure text is adapted from Tutorialspoint https://www.tutorialspoint.com/digital-electronics/quine-mccluskey-tabular-method.htm.

