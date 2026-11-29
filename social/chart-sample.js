/* Sample chart config for the LinkedIn data-graphic template.
 *
 * To make a new chart:
 *   1. Copy this object into a <script> as `window.CHART = { ... }`
 *      in a social/linkedin-chart-*.html file (or edit this sample),
 *      using only real figures Andy has approved — or clearly fictional
 *      ones with an "Example data" source line, as this file does.
 *   2. Run `npm run render:social` and take the matching PNG from out/.
 *
 * Never invent real-looking stats. If the numbers are not Andy's, keep
 * "Example data" in `source` so the graphic cannot be mistaken for fact.
 */
window.CHART_SAMPLE = {
  title: ["Workshop output last quarter:", "North Shop vs. other teams"],
  legend: [
    {
      key: "accent",
      label: "North Shop",
      note: "highlighted team in this example"
    },
    {
      key: "muted",
      label: "Other teams",
      note: "shown for comparison only"
    }
  ],
  bar: {
    label: "Units shipped, last quarter",
    highlight: "North Shop",
    items: [
      { name: "North Shop", short: "North", value: 42 },
      { name: "East Shop", short: "East", value: 28 },
      { name: "West Shop", short: "West", value: 21 },
      { name: "South Shop", short: "South", value: 15 },
      { name: "Harbor Shop", short: "Harbor", value: 11 }
    ]
  },
  line: {
    label: "North Shop, last six weeks",
    points: [
      { name: "Week 1", value: 5 },
      { name: "Week 2", value: 6 },
      { name: "Week 3", value: 7 },
      { name: "Week 4", value: 8 },
      { name: "Week 5", value: 7 },
      { name: "Week 6", value: 9 }
    ]
  },
  source: "Example data. Not a real statistic.",
  handle: "@andydabinett"
};
