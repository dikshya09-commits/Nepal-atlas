/* Himalayan terrain maths for the home hero — heights rise toward Nepal's northern border,
   with boosts at the Everest and Annapurna massifs. Pure functions (no three.js). */
const P = new Uint8Array(512);
{ const p = [...Array(256).keys()]; let s = 42; for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
const fade = (t: number) => t * t * (3 - 2 * t), lerp = (a: number, b: number, t: number) => a + (b - a) * t;
function vn(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, X = xi & 255, Y = yi & 255;
  const h = (a: number, b: number) => P[P[a] + b] / 255;
  return lerp(lerp(h(X, Y), h(X + 1, Y), fade(xf)), lerp(h(X, Y + 1), h(X + 1, Y + 1), fade(xf)), fade(yf));
}
function fbm(x: number, y: number, o = 5) { let a = 0.5, f = 1, s = 0; for (let i = 0; i < o; i++) { s += a * vn(x * f, y * f); f *= 2.03; a *= 0.5; } return s; }
function ridged(x: number, y: number) { let a = 0.55, f = 1, s = 0; for (let i = 0; i < 5; i++) { const n = 1 - Math.abs(vn(x * f, y * f) * 2 - 1); s += a * n * n; f *= 2.1; a *= 0.5; } return s; }
export const sm = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const toXZ = (lon: number, lat: number): [number, number] => [(lon - 84.1) * 28, -(lat - 28.4) * 40];
export function heightAt(x: number, z: number) {
  const lon = x / 28 + 84.1, lat = -z / 40 + 28.4;
  const north = lat - (29.6 - (lon - 80.5) * 0.2267);
  const m = sm(-1.05, -0.05, north) * (1 - sm(0.4, 1.4, north) * 0.45);
  let h = ridged(x * 0.03, z * 0.03) * 46 * m + fbm(x * 0.05, z * 0.05) * 6 + m * 10;
  const g = (lx: number, lz: number, r: number, a: number) => { const [cx, cz] = toXZ(lx, lz); return a * Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (r * r)); };
  return h + g(86.93, 27.99, 9, 22) + g(83.82, 28.6, 10, 16) + g(84.6, 28.55, 8, 10);
}
export function colorFor(h: number): [number, number, number] {
  const deep = [0.13, 0.26, 0.21], grass = [0.33, 0.45, 0.3], rock = [0.52, 0.48, 0.42], snow = [0.96, 0.96, 0.97];
  if (h < 6) return deep.map((v, i) => lerp(v, grass[i], h / 6)) as [number, number, number];
  if (h < 22) return grass.map((v, i) => lerp(v, rock[i], (h - 6) / 16)) as [number, number, number];
  if (h < 34) return rock.map((v, i) => lerp(v, snow[i], sm(26, 34, h))) as [number, number, number];
  return snow as [number, number, number];
}
