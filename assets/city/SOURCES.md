# Skyline photo

| File | Source | Photographer | Licence |
|---|---|---|---|
| `skyline-b-hero.jpg` | https://www.pexels.com/photo/picturesque-cityscape-of-new-york-under-sundown-sky-7078467/ | Laura Tancredi (https://www.pexels.com/@laura-tancredi) | Pexels License: free for commercial use; attribution not required |

Confirmed on Nov 28, 2026: the Pexels image ID 7078467 matched this file with a perceptual-hash distance of 3/256.
The file is a 1920×1280 progressive JPEG crop, under 250 KB. Credit is appreciated but not required: "Photo: Laura Tancredi / Pexels".

The grade is applied in CSS and is never baked into the file:
- **Website hero (faint):** `saturate(0.5)`, then a night gradient (0.55 → 0.20 → 0.55), then a flat `--color-night` layer at 0.76 opacity. See `css/night.css`.
- **Social cards:** the photo is luminosity-blended into `--color-night` at `saturate(0.8)`, then a navy veil from 0.70 to 0.52 to 0.80. See `social/social.css`. Never crush it to charcoal.
