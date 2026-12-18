import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { demo, habitableZone } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";
import { PAGE } from "../src/pagina.ts";
import { createApp } from "../src/servidor.ts";

test("Earth is inside the conservative zone", () => {
  const z = demo();
  assert.equal(z.verdict, "inside");
  assert.ok(z.inner_au < 1 && z.outer_au > 1);
  assert.ok(Math.abs(z.equilibrium_temp_k - 255) < 3);
  assert.equal(z.insolation_earth, 1);
});
test("edges scale with sqrt(luminosity)", () => {
  const z = habitableZone({ luminosity_solar: 4, distance_au: 2 });
  assert.ok(Math.abs(z.inner_au - 2 * demo().inner_au) < 0.001);
  assert.equal(z.verdict, "inside");
});
test("too hot and too cold are outside", () => {
  assert.equal(habitableZone({ luminosity_solar: 1, distance_au: 0.3 }).verdict, "outside");
  assert.equal(habitableZone({ luminosity_solar: 1, distance_au: 5 }).verdict, "outside");
  assert.equal(habitableZone({ luminosity_solar: 1, distance_au: 1.6 }).verdict, "optimistic");
});
test("invalid input throws", () => {
  assert.throws(() => habitableZone({ luminosity_solar: 0, distance_au: 1 }));
  assert.throws(() => habitableZone({ luminosity_solar: 1, distance_au: 1, albedo: 1 }));
});
test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("<svg"));
});
test("trilingual page: same i18n keys EN/PT/ES", () => {
  const m = PAGE.match(/const I18N=(\{.*?\});\nlet lang/s);
  assert.ok(m);
  const d = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(d).sort(), ["en", "es", "pt"]);
  assert.deepEqual(Object.keys(d.pt).sort(), Object.keys(d.en).sort());
  assert.deepEqual(Object.keys(d.es).sort(), Object.keys(d.en).sort());
  for (const s of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1445-lang"])
    assert.ok(PAGE.includes(s), s);
});
test("three READMEs exist and link each other", () => {
  const en = readFileSync(new URL("../README.md", import.meta.url), "utf-8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md"));
  for (const f of ["README.pt-BR.md", "README.es.md"])
    assert.ok(readFileSync(new URL("../" + f, import.meta.url), "utf-8").includes("README.md"));
});
test("HTTP health, demo and hz", async () => {
  const srv = createApp();
  await new Promise<void>((resolve) => srv.listen(0, "127.0.0.1", resolve));
  const port = (srv.address() as { port: number }).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara1445", porta: 14450 });
    const r = await fetch(`http://127.0.0.1:${port}/api/hz`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ luminosity_solar: 1, distance_au: 1, albedo: 0.3 }),
    });
    assert.equal((await r.json()).verdict, "inside");
  } finally { srv.close(); }
});
