# AGENTS.md - Settable Development Guide for AI Coding Agents

## Settable v1 — Locked Brand, Stack & Active Plan (Source of Truth)

- **Brand & Visual System:** `.agents/brand.md` — **Settable** (Concept A Interlocking S logo, 60/30/10 Pine Emerald `#1B7A5E` / `#22A07B`, `Plus Jakarta Sans`). Keep root `LICENSE` (MIT, Mathias Bradiceanu) and MIT attribution intact.
- **Locked \$0 Commercial Stack:** Cloudflare Workers (`@opennextjs/cloudflare`) + Cloudflare D1 (`@prisma/adapter-d1`) + Brevo HTTP API + Open Food Facts / USDA / Gemini Flash + `papaparse` + Free Exercise DB.
- **Finalized Design Spec:** `docs/superpowers/specs/2026-12-29-settable-v1-design.md`
- **Finalized v1 Plan (Tasks 1–7):** `docs/superpowers/plans/2026-12-29-settable-v1.md`
- **Git Gate:** Keep edits local with local verification (`pnpm test`, `npx tsc --noEmit`, `pnpm build`); do not branch, commit, or push until explicitly requested.

## Build/Test Commands

- `pnpm dev` - Start development server with Turbopack
- `pnpm build` - Build production bundle
- `pnpm test` - Run Vitest unit tests
- `pnpm lint` - Run ESLint
- `npx tsc --noEmit` - Typecheck TypeScript
- `tsx scripts/[script-name].ts` - Run TypeScript scripts directly

## Architecture & Structure

- **Next.js 15** with App Router, **Feature-Sliced Design (FSD)**
- Structure: `features/[feature]/[model|schema|ui|lib]/` for business logic
- `src/components/ui/` for reusable UI, `src/shared/` for cross-cutting concerns
- Use **Server Components** by default, `'use client'` only when needed

## Code Style & Conventions

- **TypeScript** with strict mode, functional programming patterns
- **Named exports only** (no default exports for components)
- **kebab-case** for directories, **camelCase** for variables, **PascalCase** for components
- Use `interface` over `type`, avoid `enum` (use `as const` objects)
- Double quotes (`"`) enforced, 140 char line limit, no trailing commas

## Import Organization (enforced by ESLint)

```typescript
// External libraries (alphabetical desc)
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

// Internal modules
import { useI18n } from "locales/client";
import { Button } from "@/components/ui/button";
import { paths } from "@/shared/constants/paths";
```

## Key Patterns

- **Zod schemas** for validation in `schema/` directories
- **React Hook Form** with zodResolver for forms
- **next-safe-action** for server actions with typed errors
- **@tanstack/react-query** for client state management
- **Shadcn UI + Radix + Tailwind** for styling (mobile-first)
- Abstract external deps in `shared/lib/` (no direct fetch, Date, localStorage)
