import { readFileSync } from "node:fs";
import { renderMermaidSVG } from "beautiful-mermaid";

const diagrams = JSON.parse(readFileSync(0, "utf8"));
const figures = {};
for (const [slug, source] of Object.entries(diagrams)) {
  const svg = renderMermaidSVG(source, {
    font: "Arial", bg: "#fffdf7", fg: "#20342e", muted: "#40584c",
    line: "#53685b", accent: "#173c32", surface: "#edf1e5", border: "#738773",
    padding: 18, nodeSpacing: 16, layerSpacing: 32,
  });
  // Use the system font in standalone figures, including offline and print.
  figures[slug] = svg.replace(/^\s*@import url\([^\n]+?\);/gm, "");
}
process.stdout.write(JSON.stringify(figures));
