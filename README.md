# Andy's Brand Guidelines

A lightweight design system for Andy Dabinett's personal brand: [andydabinett.com](https://www.andydabinett.com/) plus LinkedIn and X visuals.
It is deliberately small: tokens, self-hosted fonts, one logo set, one skyline, and four social templates. The rules for people and agents are in **[GUIDELINES.md](GUIDELINES.md)**.

![Type specimen](docs/previews/type-specimen.png)

## Use it
```jsonc
// package.json
"dependencies": { "personal-design": "github:andydabinett/personal-design#v0.1.0" }
```
```css
@import "personal-design/brand.css";   /* fonts + tokens + night band */
@import "personal-design/compat.css";  /* only for personal-website's legacy var names */
```
Assets resolve from the package, e.g. `personal-design/assets/logo/ad-ink.svg`.

## What's inside
| Path | |
|---|---|
| `tokens/tokens.json` | Source of truth (W3C DTCG). `npm run build` writes `dist/tokens.{css,js,json}` |
| `dist/` | Built output, committed so consumers need no build: `brand.css`, `tokens.*`, `fonts.css`, `fonts/` |
| `css/compat.css` | Maps personal-website's old variables (`--bg`, `--ink`, `--serif` …) to tokens |
| `css/night.css` | Night-blue band with the faint skyline (`.band--night`) |
| `assets/logo/` | Underline AD set: ink, cream, night tile, avatar, favicons, apple-touch. See its README |
| `assets/city/` | The approved skyline and `SOURCES.md` (credit and grade) |
| `social/` | HTML templates: LinkedIn statement 1200×627, LinkedIn cover 1080×1350, X landscape 1600×900, og-image 1200×630. Render with `npm run render:social` (headless Chrome) → `out/` |
| `docs/previews/` | The approved previews |
| `SPEC.md` | Full spec and the reasoning behind each choice |
| `licenses/` | SIL OFL 1.1 for Instrument Serif, Inter, Courier Prime |

## Palette
| | Paper | Night blue |
|---|---|---|
| Ground | `#f4ede2` | `#0e1c2b` |
| Text | ink `#26221c` | cream `#f4ede2` (14.8:1) |
| Secondary | `#5d564c` | `#c5c0b5` (9.5:1) |
| Labels | `#6f675c` | `#a0acb8` (7.5:1) |
| Emphasis | italic, brand green `#2f5644` | italic, white `#ffffff` (17.2:1) |
| Links | ink underline, green hover | `#8fc0d8` (8.8:1) |

## Licences
- Code and tokens: MIT.
- Fonts: SIL OFL 1.1 (`licenses/`).
- Skyline photo: Pexels License, by Laura Tancredi.
- Logo: © Andy Dabinett. Not for reuse.
