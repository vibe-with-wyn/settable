# Settable

**Modern workout tracking and daily nutrition logging in one calm workspace.**

Built with Next.js 16, React 19, Tailwind CSS, Prisma (Cloudflare D1 / SQLite), Better Auth, and Cloudflare Workers (`@opennextjs/cloudflare`).

## Core Features (v1)
- **Strength & Workout Builder:** Plan routines, log sets/reps/weights, track progressive overload, and view muscle stats.
- **Nutrition & Macro Tracker:** Daily calorie and protein/carb/fat tracking with free Open Food Facts + USDA barcode & food search and optional Gemini Flash plain-text meal logging.
- **1-Click Workout Import:** Import existing workout history from Strong, Hevy, or FitNotes CSV exports.
- **60 / 30 / 10 Pine Emerald Theme:** Clean light and dark modes designed for daily focus (see `.agents/brand.md`).

## Tech Stack ($0 Commercial Tier)
- **Hosting:** Cloudflare Workers (`@opennextjs/cloudflare`)
- **Database:** Cloudflare D1 (SQLite via `@prisma/adapter-d1`)
- **Email:** Brevo HTTP REST API
- **Exercise Data:** Public-domain Free Exercise DB

## Local Development

```bash
cp .env.example .env
pnpm install
pnpm exec prisma generate
pnpm dev
```

## Verification

```bash
pnpm exec tsc --noEmit
pnpm test
pnpm build
```

## License & Attribution
MIT License. Core workout builder foundation originally derived from `Snouzy/workout-cool` (Copyright (c) 2023 Mathias Bradiceanu — see [LICENSE](./LICENSE)).
