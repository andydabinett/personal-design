# Andy's Brand Guidelines: spec v2 (approved by Andy, Nov 28, 2026)

A lightweight design system for Andy Dabinett's personal brand: andydabinett.com plus LinkedIn and X visuals.
v2 locks Andy's Nov 28 decisions (revised the same day: no gold on blue; social copy is only what is already on the site). v1 is kept as `SPEC-v1-archive.md`.

**Previews (all in `docs/previews/`):** `site-home-1440.png`, `site-home-390.png`, `site-section2-1440.png` (below-the-fold type in context), `social-linkedin-statement-1200x627.png`, `social-linkedin-cover-1080x1350.png`, `social-x-stat-1600x900.png`, `logo-sheet.png`, `type-specimen.png`.
Implementation lives in this repo; the site adoption is a PR on personal-website.

## 1. Locked decisions

| Area | Decision |
|---|---|
| Display type | **Instrument Serif 400** (+ italic), **display headlines only** |
| Everything else | **Inter** 400 body and 500 sub-headings/UI. Courier Prime only for small uppercase labels, dates, meta |
| Night color | **Night blue `#0e1c2b`**. The green night (`#0e1f19`) is rejected |
| Logo | Concept 1, **underline AD**: the A's curl runs under the D |
| Skyline | Hazy aerial of Lower Manhattan, One WTC centred (Pexels, candidate B). Closest to Rogo's Series D feel |
| Website | **No layout changes.** Design only: tokens, fonts, colors, logo. The first section gets a night-blue background with a faint skyline behind it |
| Night emphasis | **No gold on blue.** Cream `#f4ede2` and white `#ffffff` only. Glow `#e3b565` is retired |

## 2. Principles

1. **Editorial, not SaaS.** One big serif voice, a plain readable sans, cream paper, hairline rules.
2. **One source of truth, tiny surface.** Every value lives in `tokens.json`. Site and social templates read the same generated CSS variables.
3. **Quiet by default, one loud moment.** Paper/ink/green everywhere. Night blue plus skyline is the single dramatic move: the hero and social covers.
4. **Free fonts, own the files.** OFL only, self-hosted in the real repo. (Previews load Google Fonts for convenience.)

## 3. Scope vs. an enterprise DS

The Augeo DS shows what a full system carries: Figma-to-token sync, a core component set, a11y gates in CI, theme tiers, a component package. We take only its shape: tokens, then components, then docs.

| | Enterprise (Augeo reference) | personal-design |
|---|---|---|
| Token tiers | primitive, semantic, component, multi-brand | **2 tiers**: primitive, semantic. One brand. Paper theme plus a `night` surface |
| Source | Figma variables synced to code | `tokens.json` (W3C DTCG shape), no Figma |
| Components | 50+, React, Storybook | **~8 plain-CSS patterns**, no framework |
| Docs | Storybook, Confluence | One static `docs/index.html` (swatches, type specimen) |
| Governance | RFCs, versioning policy | Git tags and a CHANGELOG |
| Out of scope | multi-brand theming, site-wide dark mode, icon library, React, Storybook, visual regression | do not add |

## 4. Color

| Token | Value | Use / contrast |
|---|---|---|
| `--color-paper` | `#ffffff` | page background (v0.2; was `#f4ede2`) |
| `--color-surface` / `--color-surface-card` | `#f5f4f2` / `#f2f0ee` | hover, pills / media cards (v0.2) |
| `--color-cream` | `#f4ede2` | text on night only (v0.2) |
| `--color-ink` | `#26221c` | text, rules. 13.6:1 on paper |
| `--color-accent` | `#2f5644` | brand green: hover, selection, italic emphasis. 7.1:1 |
| `--color-muted` | `#6f675c` | labels. **Changed from `#8c8377`** (3.2:1 fails AA); now 4.8:1 |
| `--color-muted-strong` | `#5d564c` | secondary body |
| `--color-rule-soft` / `-softer` | `#ddd3c2` / `#e4dbc7` | table rows, card borders |
| `--color-night` | `#0e1c2b` | hero, covers, landscape cards |
| `--color-night-text` | `#f4ede2` | 14.8:1 on night |
| `--color-night-text-soft` | `#c5c0b5` | 9.5:1 |
| `--color-night-muted` | `#a0acb8` | labels on night. 7.5:1 |
| `--color-accent-on-night` | `#8fc0d8` | links and hover on night only, not display emphasis. 8.8:1 |
| `--color-night-emphasis` | `#ffffff` | typographic emphasis on night (italic display). 17.2:1 |

**No gold on blue.** `--color-glow` (`#e3b565`) is retired. Do not use gold, amber, or any warm highlight on night blue. Brand green `#2f5644` stays on paper only.

On night surfaces, emphasis is typographic (italic Instrument Serif, Inter 500) inside a cream/white stack, following Profound Palermo's dark text tokens: use primary and secondary for almost all copy, and white when you need a lift — not a second hue ([Colors](https://palermo.tryprofound.com/docs/colors): dark `text-text-primary` `#ecebe9`, `text-text-secondary` `#aaa8a5`, `text-text-white` `#ffffff`; "Use primary and secondary for almost all copy"). Colored text tokens in Palermo are semantic/status (green, yellow, amber), not typographic emphasis on dark marketing surfaces. Cream `#f4ede2` is our primary (the paper color, analogous to `#ecebe9`); white is the emphasis step.

## 5. Typography

| Role | Face | Spec |
|---|---|---|
| Display | Instrument Serif 400 | `clamp(52px, 11vw, 148px)`, lh 1.0, −0.01em. Hero name, section headings, project titles, pull quotes, social display |
| Sub-heading | Inter 500 | 22–28px, lh 1.2, −0.025em to −0.03em |
| Lead | Inter 400 | 19–24px, lh 1.45, −0.02em |
| Body | Inter 400 | 17px (19px in long prose), lh 1.6, −0.011em, max 65ch |
| Label | Courier Prime 400 | 12–14px, uppercase, +0.14 to +0.2em. Labels, dates, meta only |

**Why Inter.** Profound's article text is Inter with 500 weights and slightly negative tracking, which we match. Rogo's Diatype is licensed, and Inter is its nearest free neighbor in openness and neutrality. Four candidates were rendered side by side (Inter, Instrument Sans, Geist, Hanken Grotesk, an exploration sheet not shipped here): Instrument Sans is too narrow and quirky, Geist reads technical, Hanken is softer. Inter is the most natural.

**Overrides an earlier decision.** The site's body copy was mono and Playfair; body copy is now Inter. Mono stays as the labelled "signature" only. See `previews/type-specimen.png`.

Rules: sentence-case headings, `text-wrap: balance` on display, `pretty` on body, no bold headings (max two weights per family). Licensed fonts not used: ABC Arizona Mix and ABC Diatype.

## 6. Logo: underline AD

`assets/logo/`: `ad-ink.svg/png` (on paper), `ad-cream.svg/png` (on night), `ad-tile-night.svg/png`, `avatar-night.svg` plus 128/512 PNG, `favicon.svg`, `favicon-32.png`, `apple-touch-icon-180.png`, `favicon-plain-ink.svg`. Built from `logo/concept-1.svg` by `assets/logo/build_logo.py`.
Rules: ink on paper, cream on night, minimum 28px tall (the curl disappears below that, so use the plain favicon variant), clear space of half the A's height, never recolor to green or to the retired glow. See `previews/logo-sheet.png`.

## 7. Skyline

Chosen: candidate B, `assets/city/skyline-b-hero.jpg` (1920×1280, 226 KB). Alternate: A (blue hour). See `assets/city/SOURCES.md` and `(exploration, not shipped)`.
Grade (CSS, never baked in):
- **Website hero (faint):** `saturate(0.5)`, a night-blue gradient, then a flat night layer at 0.76. The photo is felt, not read.
- **Social covers:** the photo is blended with `--color-night` in luminosity mode (`saturate(0.8)`), then a navy veil at about 0.52–0.80. That keeps the same blue bias as the hero (sampled b−r ≈ 24 on both) without the earlier charcoal crush, and leaves the skyline visible.

Photo: Laura Tancredi / Pexels (ID 7078467, confirmed). Credit appreciated, not required. See `assets/city/SOURCES.md`.

## 8. Social templates

Rendered with headless Chrome from HTML that uses the same tokens. Each template is a small HTML file in `social/`; `npm run render:social` writes the PNGs to `out/`. An og-image template (1200×630) is included.

| Template | Size | Ground | Contents |
|---|---|---|---|
| Statement | 1200×627 | paper | Andy's positioning line in Instrument Serif; italic phrase in brand green; Inter name/role; ink AD mark |
| Cover | 1080×1350 | night + skyline | "Andy *Dabinett*" (cream / white italic), positioning line in Inter, mono footer, cream mark |
| Landscape (X) | 1600×900 | night + skyline | Same real copy, non-numeric. The site states no campaign-lift figures, so this is a quote card, not a stat card. Filename kept as `social-x-stat-1600x900.png` |

Copy is taken only from the personal-website repo: the name, "Technical Product Manager", "New York City", and the positioning line "Product Manager who uses a data science background to design experiments that prove agent deployments lead to enterprise revenue." A "300+" figure exists in a past-role (Zenon) paragraph; it is not used here because it is not an experiment result. Satori was considered and rejected: Chrome gives true font rendering and photo filters.

## 9. What changes on the site (design only, no layout)

| # | Change | Visible? |
|---|---|---|
| 1 | Fonts: Playfair Display removed; Inter added; Instrument Serif and Courier Prime kept | yes, subtly |
| 2 | **Hero/first section: night-blue band with faint skyline**, cream text, accent-on-night links (the band is a full-width pseudo-element, so the grid is untouched) | yes |
| 3 | Body copy, descriptions, nav, and sub-headings: mono and Playfair → Inter | yes |
| 4 | Header logo: text "AD" → underline AD mark | yes |
| 5 | Favicon and apple-touch icon → new mark | yes |
| 6 | Muted text `#8c8377` → `#6f675c` (AA contrast) | barely |
| 7 | Old variable names (`--bg`, `--ink`, `--serif`, …) become aliases of the new tokens | no |

**Not changing:** layout, grid, spacing, nav structure, copy, section order, rules, radii, motion.
**Honest caveat:** swapping mono 12–13px copy for Inter 15–17px changes text heights a little (line breaks can shift). The grid and sections do not move. The 390px preview matches the current site's nav wrap.

## 10. Repo and distribution

```
personal-design/
  tokens/tokens.json          # DTCG source of truth
  scripts/build-tokens.mjs    # ~80 lines, no deps → dist/
  dist/tokens.css|js|json     # committed, so consumers need no build
  dist/fonts/                 # self-hosted woff2 (Instrument Serif, Inter, Courier Prime)
  css/compat.css, css/night.css
  assets/logo/ , assets/city/
  social/*.html + scripts/render-social.sh  # headless Chrome → PNG
  docs/index.html             # optional
  CHANGELOG.md
```

- **Public GitHub repo, consumed as a git-tag dependency** (`"personal-design": "github:andydabinett/personal-design#v0.1.0"`). It is public because the system has nothing secret and a public repo is a portfolio piece. **Approved; this is that repo.**
- Components (~8 plain-CSS patterns): header/nav, hero, band--night, section head, list row, card, label/tag, link.
- Maintenance: change tokens, `npm run build`, commit `dist`, tag, bump the tag in personal-website.

## 11. Phases

- **P0 (≈½ day, after approval):** create repo, `tokens.json` + build, fonts, compat, ship-sized skyline, `v0.1.0`.
- **P1 (≈½ day):** site adopts (section 9), screenshot-diff home/projects/resume to confirm only the intended drift, preview deploy.
- **P2 (≈1 day):** components extraction, social render script, three launch posts per size, new og-image.
- **P3 (optional):** docs page, Tailwind preset, npm publish.

## 11b. v0.2 changes (Andy's PR #5 review)

- **Light surfaces go white like Rogo's.** Page `#ffffff`, cards `#f2f0ee`, hover/pills `#f5f4f2`. Beige `#f4ede2` is now cream, used only on night.
- **The header blends with what is under it** (see GUIDELINES rule 12).
- **Work Experience is restyled as scroll steps** (see GUIDELINES rule 13). This is the one approved layout change.

## 12. Status

Approved Nov 28, 2026, with Skyline B and a public repo. The profile photo on the site stays exactly as it is.

## Sources

- Personal site: `github.com/andydabinett/personal-website` (clone at `/workspace/refs/personal-website`); live https://www.andydabinett.com/
- Profound: palermo.tryprofound.com/docs/typography and /docs/colors; Profound blog/article CSS (Inter, h w500, paragraph 16/24 −0.2px). Third-party typography reading: unfairly.ai/brand-guidelines/profound/
- Rogo: rogo.com (display ABC Arizona Mix, body ABC Diatype; body 20/160% −0.02em, headings 24/120% w500 −0.03em); Series D imagery was described to me, not viewed directly
- Augeo DS (structure only; no values copied): Drive "theo-devtools-prd-design-system-v2" and Confluence "AI + Design Systems"
- Inter, Instrument Serif, Courier Prime: SIL OFL (Google Fonts)
- Skyline photo: Pexels (see `assets/city/SOURCES.md`)
