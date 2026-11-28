# Changelog

## v0.3.0 (2026-11-28)
Lessons from Andy's round 3 on the site (personal-website `design/spacing-personal`), after rogo.com:
- **Section spacing tokens.** `--space-section` `clamp(80px,12vh,144px)`, `--space-head` `clamp(40px,6vh,64px)`, `--space-item` `clamp(20px,3vh,32px)`, `--space-step` `clamp(520px,88svh,880px)`. Measured from Rogo's CSS: sections are `py-20`/`py-24` (80/96px), heading gaps `gap-16` (64px), hero `100px`; their feature list is a fixed 350px per step beside one sticky card. We run a bit looser because each of our steps carries its own screenshot.
- **Scroll steps get room.** `css/scroll-steps.css`: desktop steps are `min-height: var(--space-step)` with centered content, and the step out of focus sits 14px low and settles on focus (transform transition, off for reduced motion). Mobile steps stay content-height.
- **Personal mosaic** (`css/personal-mosaic.css`, export `./personal-mosaic.css`, in `brand.css`): shelf card with book spines + stack of night/grey/white cards, stacks below 900px. GUIDELINES rules 14 and 15.
- Direction B (horizontal strip of cards) kept as `docs/specimens/personal-direction-b-strip.html` plus a preview.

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
