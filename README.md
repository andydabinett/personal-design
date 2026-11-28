# Andy's Brand Guidelines

A lightweight design system for Andy Dabinett's personal brand: [andydabinett.com](https://www.andydabinett.com/) plus LinkedIn and X visuals.
It is deliberately small: tokens, self-hosted fonts, one logo set, one skyline, and four social templates. The rules for people and agents are in **[GUIDELINES.md](GUIDELINES.md)**.

![Type specimen](docs/previews/type-specimen.png)

## Private repo and access
This repo is **private**. Anything that installs it needs GitHub credentials that can read it.

- **personal-website on Vercel** installs it with a fine-grained GitHub token stored in the Vercel project `personal-website` (team `andys-projects-96697abd`) as the sensitive env var `GH_PERSONAL_DESIGN_TOKEN`, set for Production and Preview.
  - Token name: `Vercel personal-website personal-design`, owner `andydabinett`.
  - Access: only this repo (`andydabinett/personal-design`), Contents read and write, Metadata read-only.
  - Expiration: none.
  - personal-website's `vercel.json` `installCommand` rewrites `https://github.com/` to use that token (`git config url.insteadOf`) and then runs `npm ci`. The token is never committed.
- **Locally**, any GitHub login with access to this repo works (for example `gh auth setup-git`).
- **Rotating the token**: regenerate it at [GitHub fine-grained tokens](https://github.com/settings/personal-access-tokens), update both Vercel entries of `GH_PERSONAL_DESIGN_TOKEN`, then redeploy.

## Use it
```jsonc
// package.json
"dependencies": { "personal-design": "git+https://github.com/andydabinett/personal-design.git#v0.2.0" }
```
```css
@import "personal-design/brand.css";   /* fonts + tokens + night band + header blend + scroll steps */
@import "personal-design/compat.css";  /* only for personal-website's legacy var names */
```
```js
import { headerBlend } from 'personal-design/header-blend.js';
import { scrollSteps } from 'personal-design/scroll-steps.js';
headerBlend(document.querySelector('.header-blend'));
scrollSteps(document.querySelector('.scroll-steps'));
```
Assets resolve from the package, e.g. `personal-design/assets/logo/ad-ink.svg`.

## What's inside
| Path | |
|---|---|
| `tokens/tokens.json` | Source of truth (W3C DTCG). `npm run build` writes `dist/tokens.{css,js,json}` |
| `dist/` | Built output, committed so consumers need no build: `brand.css`, `tokens.*`, `fonts.css`, `fonts/` |
| `css/compat.css` | Maps personal-website's old variables (`--bg`, `--ink`, `--serif` …) to tokens |
| `css/night.css` | Night-blue band with the faint skyline (`.band--night`) |
| `css/header-blend.css`, `js/header-blend.js` | Sticky header that takes on the surface under it (night → white) |
| `css/scroll-steps.css`, `js/scroll-steps.js` | Image-left / text-right story sections with focus fade |
| `assets/logo/` | Underline AD set: ink, cream, night tile, avatar, favicons, apple-touch. See its README |
| `assets/city/` | The approved skyline and `SOURCES.md` (credit and grade) |
| `social/` | HTML templates: LinkedIn statement 1200×627, LinkedIn cover 1080×1350, X landscape 1600×900, og-image 1200×630. Render with `npm run render:social` (headless Chrome) → `out/`; `npm run render:docs` refreshes `docs/previews/` |
| `docs/previews/` | The approved previews |
| `SPEC.md` | Full spec and the reasoning behind each choice |
| `licenses/` | SIL OFL 1.1 for Instrument Serif, Inter, Courier Prime |

## Palette
| | Light | Night blue |
|---|---|---|
| Ground | `#ffffff` (cards `#f2f0ee`, hover `#f5f4f2`) | `#0e1c2b` |
| Text | ink `#26221c` | cream `#f4ede2` (14.8:1) |
| Secondary | `#5d564c` (7.2:1) | `#c5c0b5` (9.5:1) |
| Labels | `#6f675c` (5.6:1) | `#a0acb8` (7.5:1) |
| Emphasis | italic, brand green `#2f5644` | italic, white `#ffffff` (17.2:1) |
| Links | ink underline, green hover | `#8fc0d8` (8.8:1) |

## Licences
- Code and tokens: MIT.
- Fonts: SIL OFL 1.1 (`licenses/`).
- Skyline photo: Pexels License, by Laura Tancredi.
- Logo: © Andy Dabinett. Not for reuse.
