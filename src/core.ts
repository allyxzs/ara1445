// Habitable-zone core: Kopparapu-style flux limits (Sun-like stars).
export interface HzInput { luminosity_solar: number; distance_au: number; albedo?: number }
export interface HzResult {
  inner_au: number; outer_au: number; optimistic_inner_au: number; optimistic_outer_au: number;
  equilibrium_temp_k: number; insolation_earth: number; verdict: string;
}
const r = (x: number, p = 4): number => Math.round(x * 10 ** p) / 10 ** p;
export function habitableZone(input: HzInput): HzResult {
  const L = input.luminosity_solar, d = input.distance_au, albedo = input.albedo ?? 0.3;
  if (!(L > 0) || L > 1e6) throw new Error("luminosity_solar out of range");
  if (!(d > 0) || d > 1e5) throw new Error("distance_au out of range");
  if (albedo < 0 || albedo >= 1) throw new Error("albedo out of range 0..1");
  // Flux limits (Earth = 1): conservative 1.10 / 0.53, optimistic 1.776 / 0.32.
  const inner = Math.sqrt(L / 1.1), outer = Math.sqrt(L / 0.53);
  const optInner = Math.sqrt(L / 1.776), optOuter = Math.sqrt(L / 0.32);
  const teq = 278.5 * L ** 0.25 / Math.sqrt(d) * (1 - albedo) ** 0.25;
  const verdict = d >= inner && d <= outer ? "inside"
    : d >= optInner && d <= optOuter ? "optimistic" : "outside";
  return {
    inner_au: r(inner), outer_au: r(outer),
    optimistic_inner_au: r(optInner), optimistic_outer_au: r(optOuter),
    equilibrium_temp_k: r(teq, 1), insolation_earth: r(L / (d * d)), verdict,
  };
}
export function demo(): HzResult {
  return habitableZone({ luminosity_solar: 1, distance_au: 1, albedo: 0.3 }); // Sun + Earth
}
