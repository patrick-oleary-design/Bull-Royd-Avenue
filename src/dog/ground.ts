import type { Face } from '../home/build'
import { walk } from '../player/walk'
import { model } from '../world/model'

/** The light where somebody's standing: which bit of floor is under them, and where its light is kept in the picture. */
const floors = model.faces.filter((f) => f.n[1] > 0.99 && ['floor', 'stairs', 'reveal', 'ground', 'far ground', 'outside'].includes(f.part) && f.layer !== 'moved' && f.layer !== 'rest')
const patches = new Map<string, Face[]>()
const boxes = new Map<Face, [number, number, number, number]>()
for (const f of floors) {
  const x: number[] = [], z: number[] = []; for (const p of f.polys) for (const [s, t] of p) { x.push(f.o[0] + f.u[0] * s + f.v[0] * t); z.push(f.o[2] + f.u[2] * s + f.v[2] * t) }
  const b: [number, number, number, number] = [Math.min(...x), Math.min(...z), Math.max(...x), Math.max(...z)]; boxes.set(f, b)
  for (let i = Math.max(-30, Math.floor(b[0])); i <= Math.min(40, Math.floor(b[2])); i++) for (let j = Math.max(-30, Math.floor(b[1])); j <= Math.min(40, Math.floor(b[3])); j++) { const k = `${i},${j}`; if (!patches.has(k)) patches.set(k, []); patches.get(k)!.push(f) }
}
export interface Under { face: Face; u: number; v: number }
export function under(x: number, y: number, z: number): Under | null {
  let best: Under | null = null, high = -1e9
  for (const f of patches.get(`${Math.floor(x)},${Math.floor(z)}`) ?? []) {
    if (f.era && f.era !== walk.era) continue
    const h = f.o[1]; if (h > y + 0.12 || h <= high || h < y - 0.6) continue
    const s = (x - f.o[0]) * f.u[0] + (z - f.o[2]) * f.u[2], t = (x - f.o[0]) * f.v[0] + (z - f.o[2]) * f.v[2]
    if (!f.polys.some((p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > t !== p[j][1] > t && s < ((p[j][0] - p[i][0]) * (t - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c })) continue
    const [cx, cy, w, hh] = f.chart, [x0, y0, x1, y1] = f.box
    high = h; best = { face: f, u: (cx + ((s - x0) / (x1 - x0)) * w) / model.atlas[0], v: (cy + ((t - y0) / (y1 - y0)) * hh) / model.atlas[1] }
  }
  return best
}
