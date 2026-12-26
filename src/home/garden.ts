import { add, both, block, cross, face, unit, type Look } from './furniture'
import type { Facet, V3 } from './things'
import type { Thing } from './types'

/** Things that belong outside. x runs to its right, y up from the ground, z out of its front. */
const WOOD: Look = { finish: 'darkwood' }

/** Upright pales with pointed tops, from x0 to x1, and the two rails that hold them. */
function pales(x0: number, x1: number, h: number, top: (x: number) => number = () => h): Facet[] {
  const n = Math.max(2, Math.round((x1 - x0) / 0.115)), step = (x1 - x0) / n, w = 0.036, T = 0.009, out: Facet[] = []
  for (let i = 0; i < n; i++) {
    const x = x0 + (i + 0.5) * step, H = top(x), o: V3[] = [[x - w, 0.05, 0], [x + w, 0.05, 0], [x + w, H - 0.045, 0], [x, H, 0], [x - w, H - 0.045, 0]], g: Look = { ...WOOD, grain: { shift: (i * 0.37) % 1 } }
    const at = (z: number) => o.map((p): V3 => [p[0], p[1], z])
    out.push({ points: at(T), facing: [0, 0, 1], ...g }, { points: at(-T), facing: [0, 0, -1], ...g })
    for (const k of [1, 2, 3, 4]) { const a = o[k], b = o[(k + 1) % 5]; out.push({ points: [[a[0], a[1], -T], [b[0], b[1], -T], [b[0], b[1], T], [a[0], a[1], T]], facing: [b[1] - a[1], a[0] - b[0], 0], ...g }) }
  }
  for (const y of [0.2, h - 0.24]) out.push(...block([x0, y, x1, y + 0.07], -T - 0.034, -T, { ...WOOD, grain: { across: true } }))
  return out
}
const post = (x: number, h: number): Facet[] => block([x - 0.045, 0, x + 0.045, h], -0.075, 0.015, WOOD)

/** A low picket fence, `size` long and high, from its middle. */
export function picketFence(t: Thing): Facet[] {
  const [l, h] = t.size!, n = Math.max(1, Math.round(l / 1.8)), out = pales(-l / 2, l / 2, h)
  for (let i = 0; i <= n; i++) out.push(...post(-l / 2 + (l * i) / n, h + 0.02).map((f) => ({ ...f, points: f.points.map(([x, y, z]): V3 => [x, y, z - 0.045]) })))
  return out
}
/** A gate to match, hung from x = 0. Its top dips in the middle. */
export function picketGate(t: Thing): Facet[] {
  const [w, h] = t.size!, out = pales(0.02, w, h, (x) => h - 0.07 * Math.sin(((x - 0.02) / (w - 0.02)) * Math.PI)), IRON: Look = { colour: '#1d1d1e' }
  // A brace across the back, strap hinges and a latch
  const a: V3 = [0.05, 0.24, -0.026], b: V3 = [w - 0.05, h - 0.2, -0.026], d = unit(add(b, a, -1)), side = cross(d, [0, 0, 1]), k = 0.032, p = (q: V3, s: number, z: number): V3 => add(add(q, side, s * k), [0, 0, z])
  out.push(face([p(b, 1, -0.012), p(a, 1, -0.012), p(a, -1, -0.012), p(b, -1, -0.012)], WOOD), face([p(a, 1, -0.012), p(b, 1, -0.012), p(b, 1, 0.014), p(a, 1, 0.014)], WOOD), face([p(b, -1, -0.012), p(a, -1, -0.012), p(a, -1, 0.014), p(b, -1, 0.014)], WOOD))
  for (const y of [0.235, h - 0.205]) out.push(...block([-0.02, y - 0.014, 0.3, y + 0.014], 0.009, 0.014, IRON))
  out.push(...block([w - 0.1, h * 0.62, w + 0.03, h * 0.62 + 0.025], 0.009, 0.022, IRON))
  return out
}

/** A shrub: a lumpy ball of leaves. `size` is how wide and how high. */
export function bush(t: Thing): Facet[] {
  const [w, h] = t.size!, n = 12, m = 7, out: Facet[] = [], seed = Math.abs(Math.round(t.at[0] * 971 + t.at[1] * 577)) + 3; let s = seed
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647, lump = (a: number, b: number) => 1 + 0.12 * Math.sin(a * 3 + seed) * Math.sin(b * 4 + seed * 0.7) + 0.08 * Math.sin(a * 5 - b * 3 + seed)
  const at = (i: number, j: number, k = 1): V3 => { const a = (i / n) * 2 * Math.PI, b = (j / m) * Math.PI * 0.86, q = lump(a, b) * k; return [Math.sin(b) * Math.cos(a) * (w / 2) * q, h * (0.42 + 0.56 * Math.cos(b) * q), Math.sin(b) * Math.sin(a) * (w / 2) * 0.85 * q] }
  const mid: V3 = [0, h * 0.42, 0], push = (p: V3[]) => { const c = p.reduce((q, v) => add(q, v, 1 / p.length), [0, 0, 0] as V3); out.push({ points: p, facing: add(c, mid, -1), finish: 'hedge' }) }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) push(j ? [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)] : [at(0, 0), at(i, 1), at(i + 1, 1)])
  // Sprigs that break up the outline
  for (let i = 0; i < 90; i++) {
    const p = at(r() * n, 0.3 + r() * (m - 1.2), 0.97), o = unit(add(p, mid, -1)), u = unit(cross(o, [r() - 0.5, r(), r() - 0.5])), l = 0.05 + 0.05 * r(), tip = add(add(p, o, l), [0, 0.02, 0]), c = ['#4d5f2b', '#3e5024', '#5c6e34', '#46582a'][i % 4]
    out.push(...both([add(p, u, -0.02), add(add(p, o, l * 0.55), u, 0.026), tip, add(add(p, o, l * 0.55), u, -0.026)], { colour: c }))
  }
  return out
}
