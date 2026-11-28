# Andy's Brand Guidelines: rules for agents and collaborators

These are the rules for anything visual made for Andy Dabinett: andydabinett.com, LinkedIn and X posts, og-images, decks, and avatars.
Andy approved them on Nov 28, 2026. If a request conflicts with a rule, follow the rule and flag the conflict to Andy.

## Do
1. **Use the tokens.** Import `personal-design/brand.css`, or read `dist/tokens.json`. Never hard-code a hex value that isn't in the tokens.
2. **Instrument Serif 400 is for display headlines only.** That covers the hero name, section headings, project titles, pull quotes, and big social headlines. Italic is allowed.
3. **Everything else is Inter.** Body is 400. Sub-headings and UI are 500, with tracking from −0.011em to −0.03em.
4. **Courier Prime is only for small uppercase labels, dates, and meta.** Never use it for paragraphs.
5. **Use one of two surfaces.** Light (`--color-paper`, now Rogo-style white `#ffffff`, ink text) is the default for every non-hero surface. Use `--color-surface` `#f5f4f2` for hover and pills, and `--color-surface-card` `#f2f0ee` for soft grey media cards. Night blue (`#0e1c2b`, cream text) is the single dramatic move, for the homepage hero and social covers, with the faint skyline behind it. Beige `#f4ede2` is now **cream**: text and marks on night only, never a page background.
6. **On night blue, emphasis is typographic only.**
   - Cream `#f4ede2` is primary (14.8:1).
   - `#c5c0b5` is secondary (9.5:1).
   - White `#ffffff` italic Instrument Serif is the emphasis step (17.2:1).
   - Pale blue `#8fc0d8` is for links and hover only.
   - Source: Profound Palermo colors (https://palermo.tryprofound.com/docs/colors), which says "Use primary and secondary for almost all copy."
7. **On light surfaces, emphasis is an italic phrase in brand green `#2f5644`.**
8. **Copy comes only from Andy's real site** (`github.com/andydabinett/personal-website`): his name, title, the positioning line, and the experience and project text. Quote it verbatim.
9. **Use the approved logo files** in `assets/logo/` (underline AD). Use the swash-free favicon below 28px.
10. **Use the approved skyline** (`assets/city/skyline-b-hero.jpg`, graded in CSS per `assets/city/SOURCES.md`). Credit it as "Photo: Laura Tancredi / Pexels" where credits fit.
11. **Check contrast.** Body text must be ≥ 4.5:1. Labels on light surfaces must use `--color-muted` `#6f675c` or darker: 5.6:1 on white, 4.9:1 on the card grey.
12. **The header blends with what is under it** (`css/header-blend.css` + `js/header-blend.js`, after rogo.com). Over a night surface (`data-surface="night"`) it is transparent with cream text, logo, and controls. Once it is over light content it turns solid white with ink text and a 1px hairline. If it is still over night after scrolling, it gets a translucent night backdrop. Colors transition over 350ms; reduced motion turns this off. Pages with no night surface always use the light header. Never change the header's size or layout to do this.
13. **Sequential stories use scroll steps** (`css/scroll-steps.css` + `js/scroll-steps.js`, after rogo.com's feature sections). Media sits on the left in a soft grey `--color-surface-card` card with 6px radius, and text sits on the right. The step in focus is full contrast; the others fade to `--color-step-inactive`. On mobile the media stacks above the text. Without JS, everything stays full contrast. The site uses this for Work Experience, with real screenshots and the role copy verbatim. (v0.3) On desktop each step is about a viewport tall (`--space-step`, 520–880px) with its content centered, so the next role is discovered by scrolling; on mobile the steps are only as tall as their content.
14. **Sections breathe** (v0.3, after rogo.com's `py-20`/`py-24` sections and `gap-16` heading gaps). A section has `--space-section` padding top and bottom (80–144px), `--space-head` between its heading and content (40–64px), and `--space-item` between items (20–32px). Only Work Experience uses scroll steps; every other section (Writing, Personal, Projects) gets the same white space and no scroll reveal.
15. **Personal is a mosaic, not a list** (`css/personal-mosaic.css`). One tall shelf card holds the books as spines (ink, green, night, stone, paper; favorites in green, tagged), beside a stack of short cards: a night-blue lead card with a display-serif line (one white italic word at most), grey and white cards for the rest. Labels are mono caps taken from words already in the copy. Every word is the owner's own, links stay links, and no photo or stat is invented. Below 900px it stacks and spines become rows. Direction B (a horizontal strip of cards) is rendered in `docs/specimens/personal-direction-b-strip.html` for reference and was not chosen.

## Don't
- **No gold, amber, or any warm accent on night blue.** The old glow `#e3b565` is retired.
- No brand green on night blue, and no second hue for emphasis on night blue.
- Never invent stats, metrics, quotes, testimonials, or headlines. If a layout needs a number and the site doesn't state one, use a non-numeric layout and say so.
- Don't use Instrument Serif for body copy, sub-headings, nav, or buttons.
- Don't bring back Playfair Display, Newsreader, or any other face.
- Don't change the website's layout, grid, nav structure, section order, or copy when restyling. Changes must be design-only. The approved exceptions are Work Experience as scroll steps (v0.2) and the Personal mosaic (v0.3); section spacing follows rule 14.
- Don't replace or restyle Andy's profile photo on the site. It stays exactly as it is.
- Don't recolor, redraw, or distort the AD mark.
- Don't use gradients except the night-blue photo veil. The only shadow is the soft one on screenshots inside scroll-step cards. No bold (700) headings.
- Don't use beige `#f4ede2` as a background anymore. Light surfaces are white or the warm greys.
- Don't swap the skyline for touristy, daytime, or warm-sunset stock photos.

## Quick reference
| Need | Use |
|---|---|
| Page background | `--color-paper` (#ffffff) |
| Hover, pills / media cards | `--color-surface` (#f5f4f2) / `--color-surface-card` (#f2f0ee) |
| Text on paper | `--color-ink`, `--color-muted-strong`, labels `--color-muted` |
| Night surface | `--color-night` plus `css/night.css` (`.band--night`) |
| Text on night | `--color-night-text`, `--color-night-text-soft`, labels `--color-night-muted` |
| Emphasis on night | italic + `--color-night-emphasis` (white) |
| Links on night | `--color-accent-on-night` |
| Display | `--font-display` at `--text-display` / `--text-h1` |
| Sub-heading | `--font-text` 500 at `--text-h2` |
| Body | `--font-text` 400 at `--text-body` (17px), line-height 1.6, max 65ch |
| Sticky header | `.header-blend` + `headerBlend(headerEl)` |
| Image-left story sections | `.scroll-steps > .scroll-step > .scroll-step-media + .scroll-step-copy` + `scrollSteps(el)` |
| Social cards | `social/*.html`, rendered with `npm run render:social` |
