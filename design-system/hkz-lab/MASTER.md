# HK-Z LAB — UI/UX Pro Max Master Design System

> Single source of truth for **HK-Z LAB** (`ANDROID MODIFICATION & REPAIR` · `Modify. Optimize. Restore.`).
> Built using **UI/UX Pro Max** design intelligence (`https://github.com/nextlevelbuilder/ui-ux-pro-max-skill`) with Swiss precision hardware engineering principles.

## 1. Visual Direction — Swiss Clinical Precision Lab
- **Character**: Braun / Leica / Teenage Engineering / Linear Light — tactile, clinical, transparent, trustworthy.
- **Chatbot-First Architecture**: Live embedded local consultation assistant directly above the fold on `#home`, with one-click fullscreen focus mode and seamless modal reuse across secondary pages (state preserved across views).
- **Contact Channel**: **WhatsApp-only** (`https://wa.me/62895377760600`) generated strictly from the consultation summary. Zero external AI APIs, zero Telegram, zero public catalog storefront.
- **Bilingual**: Native **EN / ID** with automatic browser language detection and persistent `localStorage` preference (`hkz_lab_language`).

## 2. Semantic Color Tokens (WCAG AA Verified, 60-30-10)
| Token | Value | Contrast | Role |
|---|---|---|---|
| `--color-canvas` | `#F4F6F9` | — | Dominant cool clinical ceramic canvas (60%) |
| `--color-surface` | `#FFFFFF` | — | Instrument panels, cards, workbench frame (30%) |
| `--color-surface-recessed` | `#EBEEF3` | — | Assistant bubbles, switcher track, composer well |
| `--color-surface-tint` | `#EDF7F6` | — | Selected/hover calibrated surface |
| `--color-border-subtle` | `#E2E7EF` | — | Row separators & subtle dividers |
| `--color-border` | `#D5DCE6` | — | Standard hairline card/input/chip border |
| `--color-border-strong` | `#B8C3D2` | — | Hover border on neutral controls |
| `--color-ink` | `#0B1220` | **18.72:1** on `#FFFFFF` | Headings, primary copy, primary CTA fill |
| `--color-ink-secondary` | `#334155` | **10.35:1** on `#FFFFFF` | Reading prose & answers |
| `--color-ink-muted` | `#475569` | **7.58:1** on `#FFFFFF` | Supporting labels & idle nav |
| `--color-ink-subtle` | `#526072` | **6.41:1** on `#FFFFFF` | Placeholders, footer notes, edit links |
| `--color-cta` / hover | `#0B1220` / `#1F2937` | **18.72:1** / **14.68:1** | Primary buttons & user chat bubbles |
| `--color-accent` / hover | `#0F766E` / `#0D5F59` | **5.47:1** / **7.50:1** | Calibrated teal signal: progress bar, kickers, WhatsApp CTA (10%) |
| `--color-warning-text` on bg | `#92400E` on `#FFFBEB` | **6.84:1** | Mandatory price estimation warning (with icon) |
| `--color-error-text` | `#BE123C` | **6.29:1** on `#FFFFFF` | Validation errors (with icon + `role="alert"`) |

## 3. Typography (2+1 Rule)
- **Display & UI Body**: `Manrope` (`400, 500, 600, 700, 800`)
- **Technical Notation**: `IBM Plex Mono` (`400, 500, 600`) with `tabular-nums`
- Hero `<h1>`: `clamp(2.2rem, 3.6vw, 3.35rem)`, `line-height: 1.05`, `text-wrap: balance`.
- Page `<h1>`: `clamp(1.85rem, 3.2vw, 2.65rem)`, `line-height: 1.1`, `text-wrap: balance`.
- Body: `15px–16px`, `line-height: 1.65`, reading measure `max-w-[65ch]`.

## 4. Spacing, Motion & Accessibility
- 4px base grid; `max-w-7xl` home workbench, `max-w-5xl` info pages, single-level hairline elevation.
- Motion: `cubic-bezier(0.16, 1, 0.3, 1)`, `160–240ms`, compositor-only (`transform`, `opacity`), progress bar via `scaleX(...)`, full `prefers-reduced-motion` support.
- Touch targets ≥ `44px` on mobile; skip-to-content link; `aria-controls` + Escape drawer; ARIA FAQ accordions; dialog focus trap + restore; `role="log" aria-live="polite"`; `role="alert"` inline validation linked with `aria-invalid`/`aria-describedby`.
- Zero legacy dark colors, zero unused images, zero Telegram, zero pill-badge clutter, zero decorative pulsing dots.
- `design-system/` stays strictly at repo root outside `src/` and `dist/`.

## 5. Page Override References
- `pages/home.md` — Chatbot-first asymmetric workbench layout.
- `pages/info-pages.md` — Editorial secondary documentation pages.
- `pages/consultation-chatbot.md` — Embedded & expanded technical assistant studio.
