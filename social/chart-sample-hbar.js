/* Sample config for the grouped horizontal-bar chart (bars + interval whiskers).
 *
 * Use it for "how much does X change Y" comparisons: each group is one
 * comparison, each series is one population, and low/high draw the
 * interval (for example a 95% confidence interval) as a whisker.
 *
 * To make a new chart, copy this object into a <script> as
 * `window.CHART = { ... }` in a social/linkedin-chart-hbar-*.html file.
 * Use only figures Andy has approved, or keep "Example data" in `source`.
 */
window.CHART_SAMPLE_HBAR = {
  title: ["Clear briefs cut rework", "more than anything else"],
  subtitle: ["Drop in rework rate after each change, compared", "with shops that changed nothing"],
  hbar: {
    axisTitle: "Drop in rework rate (percentage points)",
    decimals: 1,
    max: 25,
    series: [
      { key: "accent", label: "North Shop", note: "highlighted shop in this example" },
      { key: "night", label: "Other shops", note: "average of the rest, for comparison" }
    ],
    groups: [
      {
        name: "Clear written briefs vs. no change",
        short: "Written briefs",
        values: [
          { value: 12.4, low: 9.8, high: 15.1 },
          { value: 17.8, low: 14.9, high: 20.6 }
        ]
      },
      {
        name: "Weekly check-ins vs. no change",
        short: "Weekly check-ins",
        values: [
          { value: 8.6, low: 6.7, high: 10.4 },
          { value: 10.2, low: 7.9, high: 12.6 }
        ]
      },
      {
        name: "New tools vs. no change",
        short: "New tools",
        values: [
          { value: 4.1, low: 2.9, high: 5.4 },
          { value: 5.3, low: 3.6, high: 7.1 }
        ]
      }
    ]
  },
  source: "Example data. Not a real statistic.",
  handle: "@andydabinett"
};
