# AGENTS.md

This repo is **Andy's Brand Guidelines**. Before you design, restyle, or write anything visual for Andy Dabinett, read **[GUIDELINES.md](GUIDELINES.md)**. Its rules are binding.

The short version:
- Instrument Serif is for display headlines only. Inter is for everything else. Courier Prime is for labels.
- There are two surfaces: light, which is white `#ffffff` with grey cards `#f2f0ee`, and night blue `#0e1c2b` with the faint skyline. Beige `#f4ede2` is cream, for text on night only.
- The header blends with the surface under it. Story sections use scroll steps (image left, text right).
- **No gold on blue.** On night blue, emphasis is cream or white italic only.
- Copy comes only from Andy's site, verbatim. **Never invent stats.**
- Website restyles are design-only: no layout changes (the one exception is Work Experience as scroll steps), and keep the profile photo.
- Use the logo files in `assets/logo/` (underline AD). Never redraw them.
- LinkedIn data-chart graphics are the exception to the serif display rule: Inter headline, warm surface, ice accent by default (deeper `#8fc0d8` family), or night blue. Footer handle `@andydabinett` (Inter 600, ink), not the AD mark. The headline is always first (nothing above it). Sample data must be fictional and labeled “Example data” only in the source line.

To change a token, edit `tokens/tokens.json`, run `npm run build`, commit `dist/`, and tag a new version.
