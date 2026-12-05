# Social templates

HTML templates for LinkedIn, X, and og-images, rendered with `npm run render:social` (headless Chrome) to `out/`.

## LinkedIn graphic layout guidelines

These are directional guidelines for LinkedIn data-chart graphics (`linkedin-chart-*.html`). Prefer them when laying out a new chart so a 1080×1350 post still looks disciplined at phone width (~390px), and so new charts line up the same way. They are not hard requirements — a good layout may bend a token when the data needs it.

### Tokens

Aim to keep spacing on the 8px base grid. The template exposes these as CSS variables on `.chart-card` and prefers them over ad-hoc margins.

| Token | CSS variable | Portrait (1080×1350) | Landscape (1200×627) | Role |
|---|---|---|---|---|
| Base grid | `--chart-grid` | 8px | 8px | Prefer snapping spaces and sizes to this |
| Outer margin | `--chart-margin` | 80px (10×) | 48px (6×) | Identical inset on all four sides |
| Section gap | `--chart-gap` | 40px (5×) | 24px (3×) | The preferred vertical gap between sections |
| Legend row gap | `--chart-legend-row` | 16px (2×) | 8px (1×) | Space between legend rows, still on the grid |
| Legend gutter | `--chart-legend-gutter` | 16px (2×) | 16px (2×) | Horizontal space between swatch, label, and description |
| Swatch | `--chart-swatch` | 16px | 16px | Square color mark |
| Handle size | `--chart-text-handle` | 24px | 18px | `@andydabinett` wordmark in the footer, slightly larger than the source line |

`--chart-legend-col` is not a fixed width. The legend is a three-column grid (swatch \| label \| description). The label column is `max-content`, so every description starts at the same x.

### Sections and the shared left edge

The headline should be the first element. Avoid kickers, eyebrows, or labels above it.

Preferred section order, with `--chart-gap` between each:

1. Headline
2. Legend
3. Chart 1 section label
4. Chart 1 plot
5. Chart 2 section label (if present)
6. Chart 2 plot (if present)
7. Footer

Aim to put leftover vertical space into the plots (they grow), so the footer sits at the bottom without a special last-section margin.

Prefer a shared left edge for the headline, legend, section labels, y-axis labels, and the source line: the content box after `--chart-margin`. Charts should span that same content width. In landscape the two charts sit in equal-width columns, still using `--chart-gap` between columns and between each label and its plot.

### Legend

Prefer two aligned columns, one row per item, with each cell on a single line:

```
■  North Shop      highlighted team in this example
■  Other teams     shown for comparison only
```

The description column should start at the same x on every row. Aim to keep labels and descriptions on one line, without awkward wrapping.

### Footer

Prefer one row, pinned to the bottom of the content box: source line on the shared left edge, `@andydabinett` handle on the right, sharing a typographic baseline. The handle is Inter 600 in ink (`--color-ink`), slightly larger than the source line, and is set by the `handle` config field (default `@andydabinett`). Aim to keep both the source and the handle on one line.

### Type

Inter only — no Courier Prime, no Instrument Serif. Section labels are Inter 600, sentence case, ink, at the same size as legend labels. The source line is Inter 400 in `--color-muted-strong`. The footer handle is Inter 600 in ink.

Minimum artboard sizes, so type stays readable when a 1080×1350 graphic is shown at ~390px:

| Role | Portrait min | Landscape min |
|---|---|---|
| Headline | 64px (fixed) | 34px (fixed) |
| Legend labels, section labels, value labels | 26px | 20px |
| Legend descriptions, axis labels, category labels | 22px | 16px |
| Source line | 20px | 16px |
| Footer handle | 24px | 18px |

Aim to keep category labels on one line and avoid collisions. If a full name does not fit its slot, the template first sizes down, then can fall back to a provided `short` name.

### Accent

Default highlight is ice: a deeper `#8fc0d8`-family fill (`#6fa9c6`) so bars and lines hold on the warm surface. Value labels stay ink. Night blue `#0e1c2b` is the alternate (`linkedin-chart-night-*.html`).

### Grouped horizontal bars (`linkedin-chart-hbar-*.html`)

For "how much does X change Y" comparisons with uncertainty. Each **group** is one comparison (labelled above its bars), each **series** is one population (one bar per group), and optional `low`/`high` draw an interval whisker (e.g. a 95% CI). Config lives in `social/chart-sample-hbar.js`:

```js
window.CHART = {
  title: ["Headline line one", "line two"],
  subtitle: ["Optional muted line under the headline"],
  hbar: {
    axisTitle: "Drop in X (percentage points)",
    decimals: 1, max: 25,
    series: [{ key: "accent", label: "A", note: "…" }, { key: "night", label: "B", note: "…" }],
    groups: [{ name: "Condition vs. baseline", short: "Condition", values: [{ value: 14.6, low: 11.4, high: 17.4 }, { value: 20.3, low: 17.1, high: 23.4 }] }]
  },
  source: "Example data. Not a real statistic."
};
```

- Bars start at the shared left edge; vertical gridlines mark the x ticks, with the axis title centered under them.
- The whisker is ink with a surface-colored halo, so it reads over ice, night, and the background.
- Each value sits in a small bordered pill just past the whisker. The scale shrinks until every pill fits inside the plot.
- Series colors come from `key` (`accent`, `night`, `muted`, `ink`); the legend is built from `series` when no `legend` is given.
- `subtitle` is optional on every chart and sits `2×` grid under the headline.
- Landscape puts headline, subtitle, and legend in a left column and the plot on the right, since 627px is too short to stack them.

### Sample data

Use only figures Andy has approved, or clearly fictional ones with “Example data” in the source line — never in a kicker above the title. Never invent real-looking stats.

### Rendering and the layout check

```bash
npm run render:social
```

`scripts/render-social.sh` screenshots each `social/*-WxH.html` to `out/`. For `linkedin-chart-*.html` it also runs a layout check and **warns** (it does not fail the build) if a legend line, label, or source line wraps, if text overflows the content box, or if category labels collide.
