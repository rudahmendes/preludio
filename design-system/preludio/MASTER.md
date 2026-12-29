# Prelúdio Design System — Concert Hall Dark Studio (v2.0)

Generated with **UI/UX Pro Max** design intelligence for the Prelúdio open-source piano practice studio.

## 1. Visual Direction & Style Stack

- **Primary Style:** Dark Mode (OLED) + Minimalism & Swiss Style
- **Secondary Structure:** Bento Box Grid telemetry + Tactile Hardware Instrument Stage
- **Theme Support:** Dark Studio (default) + Warm Ivory Conservatory (`[data-theme="light"]`), persisted in `localStorage`
- **Typography Pairing:** **Classic Elegant** (`Playfair Display` headings & brand wordmark + `Inter` UI & controls, with offline Georgia / Segoe UI system fallbacks)

## 2. Semantic Color Tokens

| Token | Dark Studio (Default) | Ivory Conservatory (`light`) | Role |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#090B10` | `#F6F3EC` | Page background |
| `--bg-surface` | `#11141D` | `#FFFFFF` | Primary instrument deck & dialogs |
| `--bg-surface-2` | `#171C28` | `#EFECE3` | Secondary panels, cards, segmented tracks |
| `--bg-surface-3` | `#1F2636` | `#E4DFD2` | Hover / active control fills |
| `--text-primary` | `#F5F4F0` | `#161922` | Headings, body, primary values (≥ 15:1) |
| `--text-secondary` | `#B4BCD0` | `#474E61` | Labels, helper text, metadata (≥ 7.5:1) |
| `--text-muted` | `#8E97AD` | `#5B6378` | Captions, footer credits (≥ 5.4:1) |
| `--accent-primary` | `#5CE6C4` | `#0B8A6E` | Right hand, primary CTA, active progress |
| `--accent-on-primary` | `#06201A` | `#FFFFFF` | Text/icon on primary CTA |
| `--accent-left` | `#C4A5FF` | `#6D42C7` | Left hand notes, hand selector, bass highlights |
| `--accent-gold` | `#F2C97D` | `#A66A00` | Sharp (`♯`), pedal warnings, editorial accents |
| `--accent-rose` | `#FF9EC7` | `#B82E6B` | Flat (`♭`) indicators |
| `--accent-danger` | `#FF7A8A` | `#D9384D` | Wrong note feedback |
| `--ring-focus` | `#5CE6C4` | `#0B8A6E` | Keyboard `:focus-visible` outline |

## 3. Typography & Rhythm

- **Display / Brand:** `'Playfair Display', Georgia, 'Times New Roman', serif` (`text-wrap: balance`)
- **Interface / Controls:** `'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif`
- **Tabular Numerals:** `font-variant-numeric: tabular-nums` on session timer, BPM/percent readout, accuracy, streak, and measure counters.
- **Spacing Scale:** 4px / 8px base rhythm (`--space-1: 4px` through `--space-6: 24px`), consistent border radii (`8px`, `12px`, `16px`, `20px`).

## 4. Accessibility & Interaction Rules

- **Contrast:** ≥ 4.5:1 for normal text and ≥ 3:1 for non-text UI boundaries in both Dark and Light modes.
- **Keyboard Navigation:** Visible `2px solid var(--ring-focus)` (`outline-offset: 2px`) on every interactive control, piano key, and modal button.
- **Color Independence:** Hand assignment, pedal cues, accidentals, and error states always pair color with text, arrows, or SVG icons.
- **Motion Sensitivity:** `@media (prefers-reduced-motion: reduce)` disables CSS transitions/transforms and halts ambient starlight/wave/particle animation on the canvas.
- **Offline First:** All core features, VexFlow notation, Salamander piano samples, and fallback system fonts work offline without external network access.

## 5. Anti-Patterns Avoided

- No emojis as structural UI icons (vector SVG icons with `aria-hidden="true"` instead).
- No layout-shifting hover transforms on dense controls.
- No hardcoded raw hex values scattered across components; all surfaces and text resolve through semantic CSS custom properties.
- No disabling viewport zoom or clipping essential text on narrow viewports (`375px`).
