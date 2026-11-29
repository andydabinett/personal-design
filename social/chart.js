/* Renders a LinkedIn data-chart graphic from window.CHART or window.CHART_SAMPLE. */
(function () {
  const NS = "http://www.w3.org/2000/svg";

  function boot() {
    const data = window.CHART || window.CHART_SAMPLE;
    if (!data) {
      console.error("Set window.CHART or include chart-sample.js");
      return;
    }
    const start = () => render(document.getElementById("chart"), data);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(start);
    else start();
  }

  function render(root, data) {
    if (!root) return;
    const accent = root.getAttribute("data-accent") || "night";
    root.dataset.accent = accent === "ice" ? "ice" : "night";
    root.innerHTML = "";

    const title = el("h1", "chart-title");
    const lines = Array.isArray(data.title) ? data.title : [String(data.title || "")];
    for (const line of lines) title.appendChild(el("span", null, line));

    const legend = el("div", "chart-legend");
    for (const item of data.legend || []) {
      const row = el("div", "chart-legend-item");
      const swatch = el("i", "chart-swatch");
      if ((item.key || item.swatch) === "accent") swatch.classList.add("is-accent");
      const copy = el("div", "chart-legend-copy");
      copy.appendChild(el("div", "chart-legend-label", item.label || ""));
      if (item.note) copy.appendChild(el("div", "chart-legend-note", item.note));
      row.append(swatch, copy);
      legend.appendChild(row);
    }

    const stage = el("div", "chart-stage");
    const colors = readColors(root);

    if (data.bar) {
      const block = chartBlock(data.bar.label, "bar");
      const svg = plotSvg();
      block.appendChild(svg);
      stage.appendChild(block);
      requestAnimationFrame(() => drawBar(svg, data.bar, colors, root.classList.contains("is-landscape")));
    }
    if (data.line) {
      const block = chartBlock(data.line.label, "line");
      const svg = plotSvg();
      block.appendChild(svg);
      stage.appendChild(block);
      requestAnimationFrame(() => drawLine(svg, data.line, colors, root.classList.contains("is-landscape")));
    }

    const foot = el("div", "chart-foot");
    foot.appendChild(el("div", "chart-source", data.source || "Example data. Not a real statistic."));
    const logo = document.createElement("img");
    logo.className = "chart-mark";
    logo.src = data.logo || "../assets/logo/ad-ink.svg";
    logo.alt = "AD monogram";
    foot.appendChild(logo);

    root.append(title, legend, stage, foot);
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
      font: cs.getPropertyValue("--font-text").trim(),
      mono: cs.getPropertyValue("--font-mono").trim()
    };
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

  function drawBar(svg, series, colors, compact) {
    const items = series.items || [];
    const w = svg.clientWidth || 800;
    const h = svg.clientHeight || 360;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.setAttribute("width", w);
    svg.setAttribute("height", h);

    const values = items.map((d) => Number(d.value) || 0);
    const max = series.max || niceMax(Math.max(0, ...values) * 1.12);
    const yTicks = niceTicks(max, true);

    const padL = compact ? 52 : 72;
    const padR = compact ? 8 : 12;
    const padT = compact ? 36 : 48;
    const padB = compact ? 44 : 64;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const n = Math.max(items.length, 1);
    const gap = plotW / n;
    const barW = Math.min(compact ? 52 : 68, Math.max(22, gap * 0.4));
    const axisSize = compact ? 16 : 22;
    const valueSize = compact ? 20 : 28;
    const catSize = compact ? 16 : 26;

    for (const t of yTicks) {
      const y = padT + plotH - (t / max) * plotH;
      svg.appendChild(line(padL, y, w - padR, y, colors.grid, 1));
      if (t === 0) continue;
      const label = text(padL - 12, y + 7, formatTick(t), colors.muted, axisSize, "end");
      svg.appendChild(label);
    }

    const baseline = padT + plotH;
    svg.appendChild(line(padL, baseline, w - padR, baseline, colors.grid, 1));

    items.forEach((item, i) => {
      const v = Number(item.value) || 0;
      const highlighted = item.highlight === true || item.name === series.highlight;
      const bh = (v / max) * plotH;
      const x = padL + gap * (i + 0.5) - barW / 2;
      const y = baseline - bh;
      const r = svgEl("rect", {
        x: x,
        y: y,
        width: barW,
        height: Math.max(0, bh),
        fill: highlighted ? colors.accent : colors.bar
      });
      svg.appendChild(r);
      const val = text(
        x + barW / 2,
        y - (compact ? 10 : 14),
        formatValue(v, series),
        colors.ink,
        valueSize,
        "middle"
      );
      val.setAttribute("font-weight", "500");
      svg.appendChild(val);
      svg.appendChild(
        text(x + barW / 2, baseline + (compact ? 24 : 34), item.name, colors.muted, catSize, "middle")
      );
    });
  }

  function drawLine(svg, series, colors, compact) {
    const points = series.points || [];
    const w = svg.clientWidth || 800;
    const h = svg.clientHeight || 240;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.setAttribute("width", w);
    svg.setAttribute("height", h);

    const values = points.map((d) => Number(d.value) || 0);
    const max = series.max || niceMax(Math.max(0, ...values) * 1.18);
    const yTicks = niceTicks(max, true);
    const valueSize = compact ? 20 : 28;
    const catSize = compact ? 16 : 26;

    // No y-axis numbers on the line chart: every point already has a value label.
    const padL = compact ? 22 : 28;
    const padR = compact ? 22 : 28;
    const padT = compact ? 32 : 44;
    const padB = compact ? 40 : 58;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const n = points.length;
    const step = n > 1 ? plotW / (n - 1) : 0;

    const xy = points.map((p, i) => {
      const x = padL + (n === 1 ? plotW / 2 : i * step);
      const y = padT + plotH - ((Number(p.value) || 0) / max) * plotH;
      return { x, y, p };
    });

    for (const t of yTicks) {
      const y = padT + plotH - (t / max) * plotH;
      svg.appendChild(line(padL, y, w - padR, y, colors.grid, 1));
    }

    if (xy.length) {
      const d = xy.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ");
      const path = svgEl("path", {
        d,
        fill: "none",
        stroke: colors.accent,
        "stroke-width": compact ? 2 : 2.5,
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      });
      svg.appendChild(path);
    }

    const r = compact ? 4 : 5;
    xy.forEach(({ x, y, p }, i) => {
      svg.appendChild(svgEl("circle", { cx: x, cy: y, r, fill: colors.accent }));
      let anchor = "middle";
      let lx = x;
      if (compact && i === 0) { anchor = "start"; lx = x + 6; }
      else if (compact && i === xy.length - 1) { anchor = "end"; lx = x - 2; }
      const val = text(lx, y - (compact ? 14 : 18), formatValue(p.value, series), colors.ink, valueSize, anchor);
      val.setAttribute("font-weight", "500");
      svg.appendChild(val);
      svg.appendChild(text(x, padT + plotH + (compact ? 26 : 36), p.name, colors.muted, catSize, "middle"));
    });
  }

  function formatTick(t) {
    if (Number.isInteger(t)) return String(t);
    const s = t.toFixed(2).replace(/\.?0+$/, "");
    return s;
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
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
