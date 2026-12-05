# Changelog

## Unreleased
- Grouped horizontal-bar chart (`social/linkedin-chart-hbar-*.html`, config in `social/chart-sample-hbar.js`): group labels above each pair of bars, interval whiskers (low/high), bordered value pills, vertical x gridlines with an axis title, ice + night series. Adds an optional `subtitle` to every chart. Landscape uses a two-column layout. Fictional sample, marked "Example data".
- LinkedIn data-chart social template (`social/linkedin-chart-*.html`): warm surface, Inter headline, bar + optional line chart driven by a simple config (`social/chart-sample.js`). Default accent is ice (a deeper `#8fc0d8`-family fill); a night-blue variant is included for comparison. Sample uses fictional figures, marked “Example data” in the source line only (nothing sits above the title). Supporting type is sized to stay readable when a 1080×1350 post is viewed on a phone. The footer uses the `@andydabinett` handle (Inter 600, ink) instead of the AD mark. Layout guidelines (directional) live in `social/README.md`. Render with `npm run render:social`, which warns if labels wrap or overflow.


## v0.2.0 (2026-11-28)
Lessons from Andy's review of the site redesign (personal-website PR #5), after rogo.com:
- **Light background goes white.** `--color-paper` changes from `#f4ede2` to `#ffffff` (Rogo `--marketing-bg`). New tokens: `--color-surface` `#f5f4f2` (Rogo warm-white) and `--color-surface-card` `#f2f0ee` (Rogo stone). Beige survives as `--color-cream`, for night text only. Rules and strokes are retuned to neutral (`#e7e5e4`, `#eeedec`, `#c9c5c0`), and a `--color-hairline` token is added. Muted `#6f675c` re-checked: 5.6:1 on white.
- **Header blend** (`css/header-blend.css`, `js/header-blend.js`): transparent with cream text over `[data-surface="night"]`, white with a hairline over light content, and a translucent night backdrop while still over night after scrolling. Respects reduced motion.
- **Scroll steps component** (`css/scroll-steps.css`, `js/scroll-steps.js`): media in a soft grey card on the left, text on the right, inactive steps fade to `--color-step-inactive`, stacks on mobile.
- `css/night.css` gains `.band--under-header`, so the band can run up behind a blended header.
- New tokens: `--radius-media` 6px, `--color-step-inactive`.
- Previews and social templates re-rendered on white (`npm run render:docs`). GUIDELINES rules 5, 11, 12, and 13 updated.

## v0.1.0 (2026-11-28)
- First release of Andy's Brand Guidelines, as approved by Andy.
- Tokens: paper/ink/brand green plus night blue `#0e1c2b`. Muted darkened to `#6f675c` for AA. Glow retired (no gold on blue).
- Type: Instrument Serif 400 (display only), Inter (text), Courier Prime (labels). All self-hosted and OFL.
- Logo: the underline AD set with a swash-free favicon.
- Skyline: Laura Tancredi / Pexels 7078467, graded in CSS.
- Social templates: statement, cover, X landscape, og-image.
