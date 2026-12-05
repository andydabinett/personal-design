/* Renders a LinkedIn data-chart graphic from window.CHART or window.CHART_SAMPLE. */
(function () {
  const NS = "http://www.w3.org/2000/svg";

  function boot() {
    const data = window.CHART || window.CHART_SAMPLE;
    if (!data) {
      console.error("Set window.CHART or include chart-sample.js");
      return;
    }
    const start = () => {
      try {
        render(document.getElementById("chart"), data);
      } catch (err) {
        const root = document.getElementById("chart");
        if (root) {
          root.dataset.layoutCheck = "fail";
          root.dataset.layoutErrors = "render error: " + (err && err.message ? err.message : String(err));
        }
        console.error(err);
      }
    };
    start();
    if (document.fonts && document.fonts.ready && document.fonts.status !== "loaded") {
      document.fonts.ready.then(start);
    }
  }

  function render(root, data) {
    if (!root) return;
    const accent = root.getAttribute("data-accent") || "ice";
    root.dataset.accent = accent === "night" ? "night" : "ice";
    root.classList.toggle("has-hbar", !!data.hbar);
    root.removeAttribute("data-layout-check");
    root.removeAttribute("data-layout-errors");
    root.innerHTML = "";

    const title = el("h1", "chart-title");
    const lines = Array.isArray(data.title) ? data.title : [String(data.title || "")];
    for (const line of lines) title.appendChild(el("span", null, line));

    let head = title;
    if (data.subtitle) {
      head = el("header", "chart-head");
      const sub = el("p", "chart-subtitle");
      const subLines = Array.isArray(data.subtitle) ? data.subtitle : [String(data.subtitle)];
      for (const line of subLines) sub.appendChild(el("span", null, line));
      head.append(title, sub);
    }

    const legend = el("div", "chart-legend");
    const legendItems = data.legend || (data.hbar && data.hbar.series) || [];
    for (const item of legendItems) {
      const swatch = el("i", "chart-swatch");
      const key = item.key || item.swatch;
      if (key === "accent") swatch.classList.add("is-accent");
      if (key === "night") swatch.classList.add("is-night");
      legend.appendChild(swatch);
      legend.appendChild(el("div", "chart-legend-label", item.label || ""));
      legend.appendChild(el("div", "chart-legend-note", item.note || ""));
    }

    const stage = el("div", "chart-stage");
    const colors = readColors(root);
    const sizes = readSizes(root);
    const compact = root.classList.contains("is-landscape");
    const svgs = [];

    if (data.bar) {
      const block = chartBlock(data.bar.label, "bar");
      const svg = plotSvg();
      block.appendChild(svg);
      stage.appendChild(block);
      svgs.push(() => drawBar(svg, data.bar, colors, sizes, compact));
    }
    if (data.line) {
      const block = chartBlock(data.line.label, "line");
      const svg = plotSvg();
      block.appendChild(svg);
      stage.appendChild(block);
      svgs.push(() => drawLine(svg, data.line, colors, sizes, compact));
    }

    if (data.hbar) {
      const block = chartBlock(data.hbar.label, "hbar");
      const svg = plotSvg();
      block.appendChild(svg);
      stage.appendChild(block);
      svgs.push(() => drawHbar(svg, data.hbar, colors, sizes, compact));
    }

    const foot = el("div", "chart-foot");
    foot.appendChild(el("div", "chart-source", data.source || "Example data. Not a real statistic."));
    foot.appendChild(el("div", "chart-handle", data.handle || "@andydabinett"));

    root.append(head, legend, stage, foot);
    void root.offsetHeight; // flush flex layout so SVG clientWidth/Height are real
    svgs.forEach((fn) => fn());
    checkLayout(root);
  }

  function chartBlock(label, kind) {
    const block = el("div", "chart-block chart-block--" + kind);
    if (label) block.appendChild(el("div", "chart-block-label", label));
    return block;
  }

  function plotSvg() {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "chart-plot");
    svg.setAttribute("role", "img");
    return svg;
  }

  function readColors(root) {
    const cs = getComputedStyle(root);
    return {
      accent: cs.getPropertyValue("--chart-accent").trim() || cs.getPropertyValue("--color-night").trim(),
      ink: cs.getPropertyValue("--color-ink").trim(),
      muted: cs.getPropertyValue("--color-muted-strong").trim() || cs.getPropertyValue("--color-muted").trim(),
      bar: cs.getPropertyValue("--color-stroke").trim(),
      grid: cs.getPropertyValue("--color-rule-soft").trim(),
      night: cs.getPropertyValue("--color-night").trim(),
      surface: cs.getPropertyValue("--color-surface").trim()
    };
  }

  function readSizes(root) {
    const cs = getComputedStyle(root);
    const num = (name, fallback) => {
      const v = parseFloat(cs.getPropertyValue(name));
      return Number.isFinite(v) ? v : fallback;
    };
    const grid = num("--chart-grid", 8);
    return {
      grid,
      value: num("--chart-text-value", 28),
      cat: num("--chart-text-cat", 24),
      axis: num("--chart-text-axis", 22),
      catMin: num("--chart-text-axis", 22),
      group: num("--chart-text-group", 26)
    };
  }

  function snap(n, grid) {
    return Math.ceil(n / grid) * grid;
  }

  function formatValue(value, spec) {
    if (!spec) spec = {};
    if (typeof spec.format === "function") return spec.format(value);
    const n = Number(value);
    const decimals = spec.decimals;
    const body = Number.isFinite(decimals) ? n.toFixed(decimals) : String(n);
    return `${spec.prefix || ""}${body}${spec.suffix || ""}`;
  }

  function niceMax(n) {
    if (!(n > 0)) return 1;
    const exp = Math.pow(10, Math.floor(Math.log10(n)));
    const f = n / exp;
    const steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
    const nf = steps.find((s) => f <= s) || 10;
    return nf * exp;
  }

  function ticks(max, count) {
    const step = max / count;
    const out = [];
    for (let i = 0; i <= count; i++) out.push(i * step);
    return out;
  }

  function niceTicks(max, preferFewer) {
    const counts = preferFewer ? [2, 3, 4] : [3, 2, 4, 5];
    for (const count of counts) {
      if (Number.isInteger(max / count)) return ticks(max, count);
    }
    for (const count of counts) {
      const step = max / count;
      if (Math.round(step * 2) / 2 === step) return ticks(max, count);
    }
    return ticks(max, preferFewer ? 2 : 3);
  }

  function measureText(label, size, weight) {
    const svg = document.createElementNS(NS, "svg");
    svg.style.cssText = "position:absolute;left:-9999px;top:-9999px;width:0;height:0";
    const node = text(0, 0, label, "#000", size, "start");
    if (weight) node.setAttribute("font-weight", weight);
    svg.appendChild(node);
    document.body.appendChild(svg);
    const w = node.getBBox().width;
    svg.remove();
    return w;
  }

  function fitLabel(full, short, slot, startSize, minSize) {
    let size = startSize;
    while (size >= minSize) {
      if (measureText(full, size) <= slot) return { text: full, size };
      size -= 1;
    }
    if (short && short !== full) {
      size = startSize;
      while (size >= minSize) {
        if (measureText(short, size) <= slot) return { text: short, size };
        size -= 1;
      }
      return { text: short, size: minSize };
    }
    return { text: full, size: minSize };
  }

  function axisColumn(tickLabels, sizes) {
    const widest = Math.max(0, ...tickLabels.map((s) => measureText(s, sizes.axis)));
    return snap(widest, sizes.grid) + sizes.grid * 2;
  }

  function sizeSvg(svg) {
    const w = svg.clientWidth || 800;
    const h = svg.clientHeight || 360;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.setAttribute("width", w);
    svg.setAttribute("height", h);
    return { w, h };
  }

  function drawBar(svg, series, colors, sizes, compact) {
    const items = series.items || [];
    const { w, h } = sizeSvg(svg);
    const values = items.map((d) => Number(d.value) || 0);
    const max = series.max || niceMax(Math.max(0, ...values) * 1.12);
    const yTicks = niceTicks(max, true);
    const tickLabels = yTicks.filter((t) => t !== 0).map(formatTick);

    const padL = axisColumn(tickLabels, sizes);
    const padR = sizes.grid;
    const padT = snap(sizes.value + sizes.grid, sizes.grid);
    const padB = snap(sizes.cat + sizes.grid * 2, sizes.grid);
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const n = Math.max(items.length, 1);
    const slot = plotW / n;
    const barW = Math.min(compact ? 48 : 64, Math.max(sizes.grid * 3, slot * 0.36));
    const slotPad = sizes.grid;
    const fits = items.map((item) =>
      fitLabel(item.name, item.short, slot - slotPad, sizes.cat, sizes.catMin)
    );
    const catSize = Math.min(sizes.cat, ...fits.map((f) => f.size));

    for (const t of yTicks) {
      const y = padT + plotH - (t / max) * plotH;
      svg.appendChild(line(padL, y, w - padR, y, colors.grid, 1));
      if (t === 0) continue;
      const label = text(0, y + sizes.axis * 0.35, formatTick(t), colors.muted, sizes.axis, "start");
      label.setAttribute("data-role", "axis");
      svg.appendChild(label);
    }

    const baseline = padT + plotH;
    svg.appendChild(line(padL, baseline, w - padR, baseline, colors.grid, 1));

    items.forEach((item, i) => {
      const v = Number(item.value) || 0;
      const highlighted = item.highlight === true || item.name === series.highlight;
      const bh = (v / max) * plotH;
      const cx = padL + slot * (i + 0.5);
      const x = cx - barW / 2;
      const y = baseline - bh;
      svg.appendChild(
        svgEl("rect", {
          x,
          y,
          width: barW,
          height: Math.max(0, bh),
          fill: highlighted ? colors.accent : colors.bar
        })
      );
      const val = text(cx, y - sizes.grid, formatValue(v, series), colors.ink, sizes.value, "middle");
      val.setAttribute("font-weight", "500");
      val.setAttribute("data-role", "value");
      svg.appendChild(val);
      const cat = text(cx, baseline + snap(catSize + sizes.grid, sizes.grid), fits[i].text, colors.muted, catSize, "middle");
      cat.setAttribute("data-role", "cat");
      svg.appendChild(cat);
    });
  }

  function drawLine(svg, series, colors, sizes, compact) {
    const points = series.points || [];
    const { w, h } = sizeSvg(svg);
    const values = points.map((d) => Number(d.value) || 0);
    const max = series.max || niceMax(Math.max(0, ...values) * 1.18);
    const yTicks = niceTicks(max, true);

    // No y-axis numbers on the line chart: every point already has a value label.
    // Inset the first and last labels so they stay inside the plot.
    const names = points.map((p) => p.name);
    const n = points.length;
    const roughSlot = n > 1 ? (w - sizes.grid * 4) / (n - 1) : w;
    const fits = names.map((name, i) => {
      const short = points[i].short;
      const available = i === 0 || i === n - 1 ? Math.max(sizes.grid * 8, roughSlot * 0.7) : roughSlot - sizes.grid;
      return fitLabel(name, short, available, sizes.cat, sizes.catMin);
    });
    const catSize = Math.min(sizes.cat, ...fits.map((f) => f.size));
    const firstW = n ? measureText(fits[0].text, catSize) : 0;
    const lastW = n ? measureText(fits[n - 1].text, catSize) : 0;
    const padL = snap(Math.max(sizes.grid * 2, firstW / 2 + sizes.grid), sizes.grid);
    const padR = snap(Math.max(sizes.grid * 2, lastW / 2 + sizes.grid), sizes.grid);
    const padT = snap(sizes.value + sizes.grid, sizes.grid);
    const padB = snap(sizes.cat + sizes.grid * 2, sizes.grid);
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const step = n > 1 ? plotW / (n - 1) : 0;

    for (const t of yTicks) {
      const y = padT + plotH - (t / max) * plotH;
      svg.appendChild(line(padL, y, w - padR, y, colors.grid, 1));
    }

    const xy = points.map((p, i) => {
      const x = padL + (n === 1 ? plotW / 2 : i * step);
      const y = padT + plotH - ((Number(p.value) || 0) / max) * plotH;
      return { x, y, p };
    });

    if (xy.length) {
      const d = xy.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");
      svg.appendChild(
        svgEl("path", {
          d,
          fill: "none",
          stroke: colors.accent,
          "stroke-width": compact ? 2 : 2.5,
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        })
      );
    }

    const r = Math.max(3, sizes.grid / 2);
    xy.forEach(({ x, y, p }, i) => {
      svg.appendChild(svgEl("circle", { cx: x, cy: y, r, fill: colors.accent }));
      let anchor = "middle";
      let lx = x;
      if (i === 0) {
        anchor = "start";
        lx = x;
      } else if (i === xy.length - 1) {
        anchor = "end";
        lx = x;
      }
      const val = text(lx, y - sizes.grid * 1.5, formatValue(p.value, series), colors.ink, sizes.value, anchor);
      val.setAttribute("font-weight", "500");
      val.setAttribute("data-role", "value");
      svg.appendChild(val);
      const cat = text(x, padT + plotH + snap(catSize + sizes.grid, sizes.grid), fits[i].text, colors.muted, catSize, "middle");
      cat.setAttribute("data-role", "cat");
      svg.appendChild(cat);
    });
  }

  /* Grouped horizontal bars with optional low/high interval whiskers.
   * spec: { max?, axisTitle?, decimals?, suffix?, series: [{ key, label }],
   *         groups: [{ name, short?, values: [{ value, low?, high? }] }] } */
  function drawHbar(svg, spec, colors, sizes, compact) {
    const groups = spec.groups || [];
    const series = spec.series || [];
    const nG = Math.max(groups.length, 1);
    const nS = Math.max(series.length, ...groups.map((gr) => (gr.values || []).length), 1);
    const { w, h } = sizeSvg(svg);
    const g = sizes.grid;
    const num = (v, fallback) => (Number.isFinite(Number(v)) && v !== null && v !== undefined ? Number(v) : fallback);
    const hiOf = (v) => Math.max(num(v.value, 0), num(v.high, num(v.value, 0)));

    const highest = Math.max(0, ...groups.flatMap((gr) => (gr.values || []).map(hiOf)));
    const max = spec.max || niceMax(highest * 1.05);
    const xTicks = niceTicks(max, false);

    // Value pills sit just past the whisker; shrink the scale until every pill fits.
    const pillPad = g;
    const pillH = snap(sizes.value + g, g);
    const pillGap = g * 2;
    const pillW = (label) => measureText(label, sizes.value, 500) + pillPad * 2;
    let plotW = w;
    for (const gr of groups) {
      for (const v of gr.values || []) {
        const hi = hiOf(v);
        if (hi <= 0) continue;
        const need = pillGap + pillW(formatValue(num(v.value, 0), spec));
        plotW = Math.min(plotW, (w - need) / (hi / max));
      }
    }
    plotW = Math.max(g * 10, Math.floor(plotW));
    const sx = (v) => (v / max) * plotW;

    // Vertical budget: groups on top, tick row and axis title below.
    const tickRow = snap(sizes.axis + g * 2, g);
    const titleRow = spec.axisTitle ? snap(sizes.axis + g * 2, g) : 0;
    const plotH = h - tickRow - titleRow;
    const labelRow = snap(sizes.group * 1.2 + g, g);
    const barGap = g;
    let groupGap = compact ? g * 3 : g * 5;
    const fixed = nG * labelRow + (nG - 1) * groupGap + nG * (nS - 1) * barGap;
    const barH = Math.max(g * 2, Math.min(compact ? 40 : 96, (plotH - fixed) / (nG * nS)));
    const used = fixed + nG * nS * barH;
    const spare = Math.max(0, plotH - used);
    // Leftover height goes into the gaps between groups and below the last one.
    groupGap += spare / nG;

    for (const t of xTicks) {
      const x = sx(t);
      svg.appendChild(line(x, 0, x, plotH, colors.grid, 1));
    }

    const colorFor = (s, i) => {
      const key = s && s.key;
      if (key === "accent") return colors.accent;
      if (key === "night") return colors.night;
      if (key === "ink") return colors.ink;
      if (key === "muted") return colors.bar;
      return i === 0 ? colors.accent : colors.night;
    };

    let y = 0;
    groups.forEach((gr) => {
      const fit = fitLabel(gr.name, gr.short, w, sizes.group, sizes.catMin);
      const label = text(0, y + fit.size, fit.text, colors.ink, fit.size, "start");
      label.setAttribute("font-weight", "500");
      label.setAttribute("data-role", "group");
      svg.appendChild(label);
      y += labelRow;

      (gr.values || []).forEach((v, i) => {
        const value = num(v.value, 0);
        const cy = y + barH / 2;
        svg.appendChild(svgEl("rect", { x: 0, y, width: Math.max(0, sx(value)), height: barH, fill: colorFor(series[i], i) }));

        const low = num(v.low, null);
        const high = num(v.high, null);
        if (low !== null && high !== null) {
          const cap = Math.min(barH * 0.4, g * 3);
          const sw = compact ? 2 : 3;
          const segs = [
            [sx(low), cy, sx(high), cy],
            [sx(low), cy - cap / 2, sx(low), cy + cap / 2],
            [sx(high), cy - cap / 2, sx(high), cy + cap / 2]
          ];
          // A surface-colored halo keeps the ink whisker readable over any bar fill.
          for (const s of segs) svg.appendChild(line(...s, colors.surface, sw + 4));
          for (const s of segs) {
            const l = line(...s, colors.ink, sw);
            l.setAttribute("stroke-linecap", "butt");
            svg.appendChild(l);
          }
        }

        const valueLabel = formatValue(value, spec);
        const px = sx(hiOf(v)) + pillGap;
        const pw = pillW(valueLabel);
        svg.appendChild(svgEl("rect", {
          x: px, y: cy - pillH / 2, width: pw, height: pillH, rx: 6, ry: 6,
          fill: colors.surface, stroke: colors.bar, "stroke-width": 1.5
        }));
        const val = text(px + pillPad, cy + sizes.value * 0.36, valueLabel, colors.ink, sizes.value, "start");
        val.setAttribute("font-weight", "500");
        val.setAttribute("data-role", "value");
        svg.appendChild(val);

        y += barH + barGap;
      });
      y += groupGap - barGap;
    });

    xTicks.forEach((t, i) => {
      const x = sx(t);
      const label = formatTick(t);
      let anchor = "middle";
      if (i === 0) anchor = "start";
      else if (i === xTicks.length - 1 && x + measureText(label, sizes.axis) / 2 > w) anchor = "end";
      const tick = text(x, plotH + snap(sizes.axis + g, g), label, colors.muted, sizes.axis, anchor);
      tick.setAttribute("data-role", "axis");
      svg.appendChild(tick);
    });

    if (spec.axisTitle) {
      const at = text(plotW / 2, plotH + tickRow + snap(sizes.axis + g, g), spec.axisTitle, colors.muted, sizes.axis, "middle");
      at.setAttribute("data-role", "axis-title");
      svg.appendChild(at);
    }
  }

  function checkLayout(root) {
    const errors = [];
    const box = root.getBoundingClientRect();
    const cs = getComputedStyle(root);
    const content = {
      left: box.left + parseFloat(cs.paddingLeft),
      right: box.right - parseFloat(cs.paddingRight),
      top: box.top + parseFloat(cs.paddingTop),
      bottom: box.bottom - parseFloat(cs.paddingBottom)
    };
    const slop = 2;

    root.querySelectorAll(".chart-title span, .chart-subtitle span, .chart-legend-label, .chart-legend-note, .chart-block-label, .chart-source, .chart-handle").forEach((node) => {
      const name = (node.className || node.tagName) + ":" + (node.textContent || "").trim();
      if (node.getClientRects().length > 1) errors.push(name + " wraps");
      if (node.scrollWidth > node.clientWidth + 1) errors.push(name + " overflows");
      const r = node.getBoundingClientRect();
      if (r.width === 0) return;
      if (r.right > content.right + slop) errors.push(name + " overflows content box");
      if (r.left < content.left - slop) errors.push(name + " left of content box");
    });

    root.querySelectorAll(".chart-plot").forEach((svg) => {
      const vw = (svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width) || svg.clientWidth;
      const vh = (svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.height) || svg.clientHeight;
      const cats = [];
      svg.querySelectorAll("text").forEach((node) => {
        const b = node.getBBox();
        const label = "svg:" + (node.getAttribute("data-role") || "text") + ":" + (node.textContent || "").trim();
        if (b.x < -slop || b.y < -slop || b.x + b.width > vw + slop || b.y + b.height > vh + slop) {
          errors.push(label + " overflows plot");
        }
        if (node.getAttribute("data-role") === "cat") cats.push({ node, ...b, x2: b.x + b.width });
      });
      cats.sort((a, b) => a.x - b.x);
      for (let i = 1; i < cats.length; i++) {
        if (cats[i].x < cats[i - 1].x2 + 4) {
          errors.push("category labels collide: " + cats[i - 1].node.textContent + " / " + cats[i].node.textContent);
        }
      }
    });

    const source = root.querySelector(".chart-source");
    const handle = root.querySelector(".chart-handle");
    if (source && handle) {
      const a = source.getBoundingClientRect();
      const b = handle.getBoundingClientRect();
      if (a.right > b.left - slop) errors.push("source overlaps handle");
    }

    root.dataset.layoutCheck = errors.length ? "fail" : "ok";
    if (errors.length) {
      root.dataset.layoutErrors = errors.join(" | ");
      console.error("LAYOUT_CHECK_FAIL", errors);
    } else {
      root.removeAttribute("data-layout-errors");
    }
  }

  function formatTick(t) {
    if (Number.isInteger(t)) return String(t);
    return t.toFixed(2).replace(/\.?0+$/, "");
  }

  function el(tag, className, textContent) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (textContent != null) node.textContent = textContent;
    return node;
  }

  function svgEl(tag, attrs) {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, v);
    return node;
  }

  function line(x1, y1, x2, y2, stroke, sw) {
    return svgEl("line", { x1, y1, x2, y2, stroke, "stroke-width": sw });
  }

  function text(x, y, content, fill, size, anchor) {
    const node = svgEl("text", {
      x,
      y,
      fill,
      "font-size": size,
      "font-family": "Inter Variable, Inter, ui-sans-serif, system-ui, sans-serif",
      "text-anchor": anchor || "start"
    });
    node.textContent = content;
    return node;
  }

  window.renderChart = render;
  window.checkChartLayout = checkLayout;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
