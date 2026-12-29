# Settable — Brand & Visual Identity System

**Product:** Settable — modern workout log + free barcode & AI meal/macro tracker (built on `Snouzy/workout-cool`, MIT).
**Brand Personality:** Calm, modern, precise, everyday. Feels like a refined personal studio tool rather than a loud neon gym app.

---

## 1. The 60 / 30 / 10 Color System

### Light Mode (Default)
- **60% Dominant (Canvas & Open Space):** Chalk White `#F8F9FA`
- **30% Secondary (Structure, Cards, Borders & Typography):**
  - Surface / Card Fill: Cool Mist `#EDF0F2`
  - Hairline Border: Mist Line `#DCE2E6`
  - Primary Ink: Deep Ink `#161A1D`
  - Secondary Ink: Muted Slate `#5C6670`
- **10% Accent (Primary CTAs, Active States, Brand Signature):**
  - Brand Pine: `#1B7A5E`
  - Brand Pine Hover: `#15634C`
  - Soft Accent Tint (badges, active pills): `#E6F4EF`

### Dark Mode
- **60% Dominant (Canvas):** Obsidian Slate `#111315`
- **30% Secondary (Structure & Typography):**
  - Surface / Card Fill: Elevated Graphite `#1A1E22`
  - Hairline Border: Graphite Line `#282E34`
  - Primary Ink: Soft Alabaster `#F1F3F5`
  - Secondary Ink: Cool Ash `#94A0AB`
- **10% Accent (Primary CTAs & Active States):**
  - Fresh Pine: `#22A07B`
  - Fresh Pine Hover: `#2BB88E`
  - Soft Accent Tint: `#132B24`

### Semantic Macro Colors (Charts & Nutrition Bars Only)
- **Protein:** `#1B7A5E` (Light) / `#22A07B` (Dark)
- **Carbs:** `#2F6FED` (Light) / `#5B92FF` (Dark)
- **Fat:** `#D98A2B` (Light) / `#F0A94E` (Dark)

---

## 2. Typography
- **Primary Typeface:** `Plus Jakarta Sans` (Weights: 500 Medium, 600 SemiBold, 700 Bold)
- **Headlines:** SemiBold / Bold, `-0.025em` tracking, sentence case
- **Body:** Regular / Medium, `1.55` line-height
- **Numbers (Weights, Reps, Macros, Timers):** `font-variant-numeric: tabular-nums` so numbers align cleanly without jitter

---

## 3. Logo Assets (`public/brand/`)
**Selected Direction: Concept A — Interlocking S.** Two balanced geometric halves (training sets + daily meals) interlocked into a crisp monogram "S" with clean negative space.

- `src/components/brand/SettableLogo.tsx` — Theme-aware React SVG component
- `public/brand/settable-mark.svg` — Standalone transparent mark
- `public/brand/settable-icon-light.svg` — Light-mode app icon (White squircle)
- `public/brand/settable-icon-dark.svg` — Dark-mode app icon (Elevated Graphite squircle)
- `public/brand/settable-icon-brand.svg` — Solid Pine Emerald app icon & favicon
- `public/brand/settable-wordmark-light.svg` — Horizontal lockup for light backgrounds
- `public/brand/settable-wordmark-dark.svg` — Horizontal lockup for dark backgrounds
