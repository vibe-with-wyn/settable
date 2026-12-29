# Settable v1 — Design Specification

**Status:** FINALIZED  
**Date:** 2026-12-29  
**Project Root:** `C:\settable`  
**Base Codebase:** `Snouzy/workout-cool` (MIT License)

---

## 1. Intent & Product Vision
Settable is a calm, modern fitness and daily nutrition web/PWA app that combines strength-training logs with free barcode & AI-assisted meal/macro tracking — built to eliminate subscription fatigue (no paywalled barcode scanner, no paywalled data export, no bloat).

## 2. Locked Brand Identity
- **Name:** Settable
- **Logo:** Concept A — Interlocking S (`public/brand/settable-*.svg`, `src/components/brand/SettableLogo.tsx`)
- **60 / 30 / 10 Palette:**
  - Light: 60% Chalk White `#F8F9FA`, 30% Cool Mist `#EDF0F2` + Deep Ink `#161A1D`, 10% Pine Emerald `#1B7A5E`
  - Dark: 60% Obsidian Slate `#111315`, 30% Elevated Graphite `#1A1E22` + Soft Alabaster `#F1F3F5`, 10% Fresh Pine `#22A07B`
- **Typography:** `Plus Jakarta Sans` with `tabular-nums` for weights, reps, timers, and macros.

## 3. \$0 Commercial Tech Stack & Deployment Architecture
- **Hosting:** Cloudflare Workers Free Tier (`@opennextjs/cloudflare`) — \$0/mo, commercial use allowed, 100k req/day.
- **Database:** Cloudflare D1 (SQLite) via Prisma `@prisma/adapter-d1` — \$0/mo, 5 GB storage, 5M reads/day, 0ms cold start.
- **Email:** Brevo HTTP REST API (`POST https://api.brevo.com/v3/smtp/email`) — \$0/mo, 300 emails/day, replaces Node TCP `nodemailer` for Workers compatibility.
- **Nutrition Data (v1 Feature #1):**
  - **Barcode Scanning:** Browser `BarcodeDetector` API + `html5-qrcode` fallback (100% client-side, \$0).
  - **Food Lookup:** Open Food Facts API (free, no key) for packaged barcodes + USDA FoodData Central API (free key) for whole foods.
  - **AI Plain-Text Meal Logging:** Google Gemini Flash API (free tier or optional user BYOK) parsing plain text (e.g., `"2 eggs, 1 slice toast"`) into structured `{ name, calories, protein, carbs, fat }`.
- **Workout CSV Importer (v1 Feature #2):**
  - Uses already-installed `papaparse` to parse **Strong**, **Hevy**, and **FitNotes** CSV exports with automatic format detection and exercise name matching.
- **Exercise Catalog:** Public-domain **Free Exercise DB** (Unlicense, 800+ exercises) replacing the 36 KB `data/sample-exercises.csv`.

## 4. Approaches Considered
- **Vercel Hobby + Neon:** Fastest setup, rejected because Vercel Hobby prohibits commercial monetization.
- **Cloudflare Workers + Neon Postgres:** Keeps existing Postgres schema, rejected in favor of D1 for 10× free storage (5 GB vs 0.5 GB), zero cold starts, and single-dashboard Cloudflare ops.
- **Cloudflare Workers + Cloudflare D1 + Brevo HTTP (Selected):** \$0/mo even when monetizing, all core infra inside Cloudflare + Brevo.

## 5. Goals & Non-Goals (v1)
- **Goals:**
  1. 100% rebrand cleanup (remove all `Workout.cool`, Nutripure, Ko-fi, and original author assets; preserve MIT `LICENSE` and attribution).
  2. Cloudflare Workers + D1 + Brevo HTTP runtime readiness.
  3. **Nutrition tab** with daily calorie/macro summary, free barcode scanner, food search, and AI plain-text meal logging.
  4. **1-Click CSV Importer** for Strong, Hevy, and FitNotes.
  5. Public-domain Free Exercise DB seed script.
- **Non-Goals (v1):** Native iOS/Android App Store binaries (PWA first), social feeds/leaderboards, paid subscription paywalls on core logging.

## 6. Global Constraints
- Keep `C:\settable\LICENSE` intact and include MIT attribution in the app footer/about page.
- Zero paywalls on barcode scanning, food search, or workout/nutrition CSV export.
- All code edits stay local with local verification; no git branches, commits, or pushes until explicitly requested.
