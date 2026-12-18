import { demo } from "./core.ts";
export function graficoSvg(): string {
  const z = demo();
  const scale = (au: number): number => 90 + au / 2.2 * 720;
  const bar = (y: number, a: number, b: number, color: string, label: string): string =>
    `<rect x="${scale(a).toFixed(1)}" y="${y}" width="${(scale(b) - scale(a)).toFixed(1)}" height="42" rx="10" fill="${color}" opacity="0.75"/><text x="90" y="${y - 10}" font-family="sans-serif" font-size="16" fill="#aab6d3">${label}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="500" viewBox="0 0 900 500"><rect width="900" height="500" fill="#070b14"/>`
    + `<text x="90" y="55" font-family="sans-serif" font-size="26" font-weight="bold" fill="#eef2ff">Habitable zone around the Sun (AU)</text>`
    + bar(150, z.optimistic_inner_au, z.optimistic_outer_au, "#38bdf8", "optimistic")
    + bar(260, z.inner_au, z.outer_au, "#4ade80", "conservative")
    + `<circle cx="${scale(1).toFixed(1)}" cy="281" r="12" fill="#ffffff"/>`
    + `<text x="90" y="400" font-family="sans-serif" font-size="16" fill="#aab6d3">white dot = Earth at 1 AU · ARA 1445 · Kopparapu-style flux limits</text></svg>\n`;
}
