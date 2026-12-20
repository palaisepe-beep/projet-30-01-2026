export type LatLng = [number, number];

export function parseRoute(route: string): LatLng[] {
  return route
    .split(/\n|;/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => l.split(",").map(Number) as LatLng)
    .filter(([a, b]) => Number.isFinite(a) && Number.isFinite(b));
}

/** Projette un tracé GPS dans une boîte SVG en conservant les proportions. */
export function routeToPath(points: LatLng[], w = 100, h = 100, pad = 8): string {
  if (points.length < 2) return "";
  const k = Math.cos((points[0][0] * Math.PI) / 180);
  const xs = points.map((p) => p[1] * k);
  const ys = points.map((p) => -p[0]);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const s = Math.min((w - pad * 2) / (maxX - minX || 1), (h - pad * 2) / (maxY - minY || 1));
  const ox = (w - (maxX - minX) * s) / 2, oy = (h - (maxY - minY) * s) / 2;
  return points
    .map((_, i) => `${i ? "L" : "M"}${(ox + (xs[i] - minX) * s).toFixed(2)} ${(oy + (ys[i] - minY) * s).toFixed(2)}`)
    .join(" ");
}

/** Distance approximative d'un tracé (km). */
export function routeLength(points: LatLng[]) {
  let d = 0;
  for (let i = 1; i < points.length; i++) {
    const [a1, o1] = points[i - 1].map((v) => (v * Math.PI) / 180);
    const [a2, o2] = points[i].map((v) => (v * Math.PI) / 180);
    const x = (o2 - o1) * Math.cos((a1 + a2) / 2);
    d += Math.sqrt(x * x + (a2 - a1) ** 2) * 6371;
  }
  return d;
}

// ── Courbes topographiques procédurales (déterministes) ───────────────────
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function smoothClosed(pts: [number, number][]) {
  const n = pts.length;
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + "Z";
}

export function topoPaths({ seed = 7, levels = 14, cx = 500, cy = 500, step = 38, points = 18 } = {}) {
  const r = rng(seed);
  const harmonics = Array.from({ length: 4 }, (_, i) => ({ a: 0.08 + r() * 0.12 / (i + 1), f: i + 2, p: r() * Math.PI * 2 }));
  const paths: string[] = [];
  for (let l = 1; l <= levels; l++) {
    const base = l * step;
    const pts: [number, number][] = [];
    for (let i = 0; i < points; i++) {
      const t = (i / points) * Math.PI * 2;
      let m = 1;
      for (const h of harmonics) m += h.a * Math.sin(h.f * t + h.p + l * 0.09);
      m += (r() - 0.5) * 0.04;
      pts.push([cx + Math.cos(t) * base * m * 1.25, cy + Math.sin(t) * base * m]);
    }
    paths.push(smoothClosed(pts));
  }
  return paths;
}
