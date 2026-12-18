import { readFileSync, writeFileSync } from "node:fs";
import { demo, habitableZone, type HzResult } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
const LABELS: Record<string, string[]> = {
  en: ["conservative zone (AU)", "equilibrium temperature (K)", "verdict"],
  pt: ["zona conservadora (UA)", "temperatura de equilíbrio (K)", "veredito"],
  es: ["zona conservadora (UA)", "temperatura de equilibrio (K)", "veredicto"],
};
function show(r: HzResult, lang: string): void {
  const l = LABELS[lang] ?? LABELS.en;
  console.log(`${l[0]}: ${r.inner_au} – ${r.outer_au}`);
  console.log(`${l[1]}: ${r.equilibrium_temp_k}`);
  console.log(`${l[2]}: ${r.verdict}`);
  console.log(JSON.stringify(r));
}
const args = process.argv.slice(2);
let lang = "en";
const li = args.indexOf("--lang");
if (li >= 0) { lang = args[li + 1] ?? "en"; args.splice(li, 2); }
const cmd = args[0];
if (cmd === "--version") console.log("ara1445 1.0.0");
else if (cmd === "demo") show(demo(), lang);
else if (cmd === "hz") show(habitableZone(JSON.parse(readFileSync(args[1], "utf-8"))), lang);
else if (cmd === "grafico") {
  if (args[1]) { writeFileSync(args[1], graficoSvg()); console.log("wrote " + args[1]); }
  else process.stdout.write(graficoSvg());
}
else if (cmd === "serve") serve();
else console.log("usage: ara1445 demo|hz <file.json>|grafico [path]|serve|--version [--lang en|pt|es]");
