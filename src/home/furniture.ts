import type { Facet, Rect, V3 } from './things'
import { box, leaves, pot } from './things'
import type { Thing } from './types'

/**
 * Furniture of the nineties, each piece built from what the family photos
 * showed. x runs to its right, y up, z out of its front.
 */
export type Look = Pick<Facet, 'colour' | 'finish' | 'lit' | 'glow' | 'grain' | 'crop'>
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
export const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
/** A surface that knows which way it faces from the order of its corners (anticlockwise, seen from in front). */
export const face = (points: V3[], look: Look): Facet => { let n: V3 = [0, 0, 0]; points.forEach((a, i) => { n = add(n, cross(a, points[(i + 1) % points.length])) }); return { points, facing: unit(n), ...look } }
export const both = (points: V3[], look: Look, inner: Look = look): Facet[] => [face(points, look), face([...points].reverse(), inner)]
export const block = (r: Rect, z0: number, z1: number, look: Look): Facet[] => box(r, z0, z1, '#fff').map((f) => ({ ...f, colour: undefined, ...look }))

/** Turned wood, or china: rings of different sizes strung along a line from a to b. `rings` are [how far along, radius]. */
export function turned(a: V3, b: V3, rings: [number, number][], look: Look | ((i: number, k: number) => Look), n = 6): Facet[] {
  const d = sub(b, a), up = unit(d), x = unit(Math.abs(up[1]) > 0.9 ? cross(up, [0, 0, 1]) : cross(up, [0, 1, 0])), z = cross(x, up), out: Facet[] = []
  const at = (i: number, k: number): V3 => { const t = ((k + 0.5) / n) * 2 * Math.PI, [s, r] = rings[i]; return add(add(add(a, d, s), x, Math.cos(t) * r), z, Math.sin(t) * r) }
  const mid = (i: number) => add(a, d, rings[i][0])
  for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < n; k++) {
    const p = [at(i, k), at(i, k + 1), at(i + 1, k + 1), at(i + 1, k)], c = p.reduce((m, q) => add(m, q, 0.25), [0, 0, 0] as V3), m = add(mid(i), sub(mid(i + 1), mid(i)), 0.5)
    const l = typeof look === 'function' ? look(i, k) : look; out.push({ points: p.filter((q, j) => { const r = p[(j + 1) % 4]; return Math.hypot(...sub(q, r)) > 1e-4 }), facing: add(unit(sub(c, m)), up, -(rings[i + 1][1] - rings[i][1]) / Math.max(0.004, (rings[i + 1][0] - rings[i][0]) * Math.hypot(...d))), ...l })
  }
  const end = typeof look === 'function' ? look(0, 0) : look
  for (const [i, s] of [[0, -1], [rings.length - 1, 1]] as const) if (rings[i][1] > 0.004) out.push({ points: Array.from({ length: n }, (_, k) => at(i, k)), facing: [up[0] * s, up[1] * s, up[2] * s], ...end })
  return out.filter((f) => f.points.length > 2)
}

/**
 * The three-piece suite: silver-green velvet, shell backs in flowery tapestry,
 * scrolled arms with a strip of mahogany, a ruched front and a fringe.
 * With a `finish` it has a throw over it, and everything's that.
 */
export function settee(t: Thing): Facet[] {
  const seats = t.count ?? 1, over = t.finish, V: Look = { finish: over ?? 'velvet' }, F: Look = { finish: over ?? 'tapestry' }, R: Look = { finish: over ?? 'ruched' }, FR: Look = { finish: over ?? 'fringe' }
  const SW = seats > 1 ? 0.57 : 0.58, inner = (SW * seats) / 2, out: Facet[] = [], front = 0.42, back = -0.4
  // Cushions: a rounded front edge, flowers on top
  for (let i = 0; i < seats; i++) {
    const x0 = -inner + i * SW + 0.004, x1 = x0 + SW - 0.008, prof: [number, number][] = [[0.30, front - 0.03], [0.325, front + 0.005], [0.4, front + 0.012], [0.445, front - 0.02], [0.462, front - 0.1], [0.45, -0.24]]
    prof.slice(1).forEach(([y, z], k) => out.push({ points: [[x0, prof[k][0], prof[k][1]], [x1, prof[k][0], prof[k][1]], [x1, y, z], [x0, y, z]], facing: [0, k < 2 ? 0.1 : 1, k < 3 ? 1 : 0.1], ...(k > 2 ? F : V) }))
    if (i) out.push(...block([x0 - 0.01, 0.3, x0 - 0.002, 0.44], -0.2, front - 0.03, { colour: '#3c3d38' }))
    // Each back is a shell: narrow at the seat, broad and curved at the top, leaning away
    const cx = (x0 + x1) / 2, w0 = SW * (seats > 1 ? 0.39 : 0.45), w1 = SW * (seats > 1 ? 0.52 : 0.73), N = 14, base = 0.43, top = seats > 1 ? 0.98 : 1.02, bow = (v: number) => Math.sign(v) * Math.abs(v) ** 0.78
    const rim = (inset: number, z: number): V3[] => {
      const pts: V3[] = [[cx - w0 + inset, base, z]], lean = (y: number) => z - (y - base) * 0.2
      for (let k = 0; k <= N; k++) { const a = Math.PI - (k / N) * Math.PI, w = w1 - inset, y = base + 0.25 + bow(Math.sin(a)) * (top - base - 0.25 - inset); pts.push([cx + bow(Math.cos(a)) * w, y, lean(y)]) }
      pts.push([cx + w0 - inset, base, z]); return pts
    }
    const a = rim(0.055, -0.2), b = rim(0.022, -0.165), c = rim(0, -0.2), e = rim(0.004, -0.32)
    out.push({ points: [...a].reverse(), facing: [0, 0.2, 1], ...F })
    for (let k = 0; k + 1 < a.length; k++) { const m = (p: V3[], q: V3[], f: V3) => out.push({ points: [p[k], p[k + 1], q[k + 1], q[k]], facing: f, ...V }); const o: V3 = [(a[k][0] + a[k + 1][0]) / 2 - cx, (a[k][1] + a[k + 1][1]) / 2 - 0.68, 0]; m(a, b, add([0, 0, 1], o, -0.6)); m(b, c, add([0, 0, 1], o, 1.5)); m(c, e, o) }
    out.push({ points: e, facing: [0, 0, -1], ...V })
  }
  if (seats > 1) out.push(...block([-inner, 0.4, inner, 0.82], -0.36, -0.29, V))
  // Arms: a profile that scrolls outwards, swept from the back (high) to the front (low)
  const prof: [number, number][] = [[0, 0.42], [-0.004, 0.52], [0.012, 0.585], [0.055, 0.63], [0.115, 0.637], [0.17, 0.605], [0.195, 0.55], [0.18, 0.5], [0.148, 0.47], [0.138, 0.14]], zs = [back, -0.15, 0.12, 0.33, front]
  const lift = [0.13, 0.085, 0.035, 0.005, 0]
  for (const s of [-1, 1]) {
    const at = (k: number, j: number): V3 => { const [u, y] = prof[k]; return [s * (inner + u), y + (y > 0.45 ? lift[j] : 0), zs[j]] }
    for (let j = 0; j + 1 < zs.length; j++) for (let k = 0; k + 1 < prof.length; k++) { const [u0, y0] = prof[k], [u1, y1] = prof[k + 1]; out.push({ points: [at(k, j), at(k + 1, j), at(k + 1, j + 1), at(k, j + 1)], facing: [-(y1 - y0) * s, u1 - u0, 0.0001], ...V }) }
    out.push({ points: prof.map((_, k) => at(k, zs.length - 1)).concat([[s * inner, 0.14, front]]), facing: [0, 0, 1], ...R }, { points: prof.map((_, k) => at(k, 0)).concat([[s * inner, 0.14, back]]), facing: [0, 0, -1], ...V })
    // The mahogany strip down the front of each arm
    if (!over) { const q: [number, number][] = [[0.105, 0.14], [0.142, 0.14], [0.15, 0.46], [0.176, 0.53], [0.15, 0.578], [0.12, 0.54], [0.112, 0.46]]; out.push({ points: q.map(([u, y]): V3 => [s * (inner + u), y, front + 0.012]), facing: [0, 0, 1], colour: '#6b2c1d' }); q.forEach((p, i) => { const r = q[(i + 1) % q.length]; out.push({ points: [[s * (inner + p[0]), p[1], front], [s * (inner + r[0]), r[1], front], [s * (inner + r[0]), r[1], front + 0.012], [s * (inner + p[0]), p[1], front + 0.012]], facing: [(r[1] - p[1]) * s, -(r[0] - p[0]), 0], colour: '#5a2418' }) }) }
  }
  const W = inner + 0.14
  out.push(...block([-inner, 0.14, inner, 0.3], front - 0.06, front - 0.005, R), { points: [[-W, 0.14, back], [W, 0.14, back], [W, 0.52, back], [-W, 0.52, back]], facing: [0, 0, -1], ...V })
  // The fringe hangs all round, just clear of the carpet
  for (const f of block([-W - 0.008, 0.018, W + 0.008, 0.15], back - 0.006, front + 0.016, FR)) if (Math.abs(f.facing[1]) < 0.5) out.push(f)
  // A loose cushion
  if (t.colour) { const [cx, cy, cz] = [inner - 0.21, 0.63, -0.03], S = 0.2, g = [-1, -0.45, 0.45, 1], p = (i: number, j: number, k: number): V3 => { const b = (1 - g[i] ** 4) * (1 - g[j] ** 4) * 0.075 * k, u = g[i] * S * (1 - 0.06 * (1 - Math.abs(g[j]))), v = g[j] * S * (1 - 0.06 * (1 - Math.abs(g[i]))), a = 0.35, r = u * Math.cos(a) - v * Math.sin(a), h = u * Math.sin(a) + v * Math.cos(a); return [cx + r, cy + h * 0.93 - b * 0.3, cz - h * 0.36 + b] }
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (const k of [1, -1]) out.push({ points: [p(i, j, k), p(i + 1, j, k), p(i + 1, j + 1, k), p(i, j + 1, k)], facing: [0, 0.36 * k, k], colour: t.colour }) }
  return out
}

const TREACLE: Look = { colour: '#7b4423' }
/** Kitchen chairs, the kind with turned legs and a hole in the back to pick them up by. */
export function spindleChair(): Facet[] {
  const out: Facet[] = [], W = TREACLE, leg: [number, number][] = [[0, 0.012], [0.32, 0.019], [0.42, 0.013], [0.46, 0.021], [0.52, 0.014], [0.76, 0.024], [0.88, 0.015], [1, 0.018]]
  const seat: [number, number][] = [[-0.17, -0.19], [0.17, -0.19], [0.215, -0.08], [0.225, 0.08], [0.19, 0.19], [0, 0.205], [-0.19, 0.19], [-0.225, 0.08], [-0.215, -0.08]]
  out.push({ points: seat.map(([x, z]): V3 => [x, 0.45, z]), facing: [0, 1, 0], ...W }, { points: seat.map(([x, z]): V3 => [x * 0.92, 0.41, z * 0.92]), facing: [0, -1, 0], ...W })
  seat.forEach((p, i) => { const q = seat[(i + 1) % seat.length]; out.push({ points: [[p[0], 0.45, p[1]], [q[0], 0.45, q[1]], [q[0] * 0.92, 0.41, q[1] * 0.92], [p[0] * 0.92, 0.41, p[1] * 0.92]], facing: [p[0] + q[0], -0.1, p[1] + q[1]], ...W }) })
  const foot = (x: number, z: number): [V3, V3] => [[x * 0.215, 0, z * 0.225], [x * 0.145, 0.415, z * 0.14]]
  for (const x of [-1, 1]) { for (const z of [-1, 1]) out.push(...turned(...foot(x, z), leg, W)); out.push(...turned([x * 0.19, 0.15, -0.195], [x * 0.19, 0.15, 0.195], [[0, 0.008], [0.3, 0.013], [0.5, 0.017], [0.7, 0.013], [1, 0.008]], W, 5)) }
  out.push(...turned([-0.19, 0.15, 0], [0.19, 0.15, 0], [[0, 0.008], [0.35, 0.013], [0.5, 0.017], [0.65, 0.013], [1, 0.008]], W, 5))
  const lean = (y: number) => -0.165 - (y - 0.45) * 0.22, curve = (x: number) => -0.035 * (1 - (x / 0.21) ** 2)
  for (const x of [-0.175, -0.088, 0, 0.088, 0.175]) { const stout = Math.abs(x) > 0.1 ? 1.35 : 1; out.push(...turned([x * 0.94, 0.45, lean(0.45) + curve(x) * 0.6], [x * 1.05, 0.79, lean(0.79) + curve(x)], [[0, 0.007], [0.2, 0.011], [0.26, 0.007], [0.55, 0.013], [0.75, 0.008], [0.82, 0.012], [1, 0.007]].map(([s, r]): [number, number] => [s, r * stout]), W, 5)) }
  // The top rail bends round your back, dips at the ends, and has a slot in it
  const xs = [-0.232, -0.2, -0.12, -0.055, 0.055, 0.12, 0.2, 0.232], hi = [0.865, 0.888, 0.892, 0.902, 0.902, 0.892, 0.888, 0.865], lo = [0.81, 0.79, 0.784, 0.784, 0.784, 0.784, 0.79, 0.81], T = 0.02
  const p = (i: number, y: number, k: number): V3 => [xs[i], y, lean(y) + curve(xs[i]) + k * T / 2]
  for (let i = 0; i + 1 < xs.length; i++) for (const k of [1, -1]) {
    const hole = i === 3, bands = hole ? [[lo[i], 0.832], [0.862, hi[i]]] : [[0, 0]]
    if (hole) bands.forEach(([a, b]) => out.push({ points: [p(i, a, k), p(i + 1, a, k), p(i + 1, b, k), p(i, b, k)], facing: [0, 0.2 * k, k], ...W })); else out.push({ points: [p(i, lo[i], k), p(i + 1, lo[i + 1], k), p(i + 1, hi[i + 1], k), p(i, hi[i], k)], facing: [0, 0.2 * k, k], ...W })
    if (k > 0) out.push({ points: [p(i, hi[i], 1), p(i + 1, hi[i + 1], 1), p(i + 1, hi[i + 1], -1), p(i, hi[i], -1)], facing: [0, 1, 0], ...W }, { points: [p(i, lo[i], 1), p(i + 1, lo[i + 1], 1), p(i + 1, lo[i + 1], -1), p(i, lo[i], -1)], facing: [0, -1, 0], ...W })
  }
  for (const [y, f] of [[0.832, 1], [0.862, -1]] as const) out.push({ points: [p(3, y, 1), p(4, y, 1), p(4, y, -1), p(3, y, -1)], facing: [0, f, 0], ...W })
  return out
}

/**
 * Plain navy curtain in deep pleats, hung from rings. It hangs down from where it's put, which is the middle
 * of it when it's open. `draw` is the way it goes when it's drawn; make it wider and it reaches that way, and the
 * pleats open out. `tuck` pushes the lower part back, where there's a chair in the way.
 */
export function curtain(t: Thing): Facet[] {
  const [w, h] = t.size!, n = 30, dir = t.draw ?? 1, from = -dir * 0.2, out: Facet[] = [], full = w > 0.6 ? 0.6 : 1, [tx, th, td, ty] = t.tuck ?? [0, 1, 0, 1]
  const rows = [0, 0.3, 0.55, 0.8, 1]
  const at = (i: number, r: number): V3 => {
    const x = from + dir * ((i / n) * w + Math.sin(i * 2.3) * 0.05 * (w / n) * 8 * (i > 0 && i < n ? 0.12 : 0)), y = r === 1 ? -h + Math.sin(i * 1.3) * 0.008 : -h * r, low = Math.max(0, -y - ty) / Math.max(0.01, h - ty)
    const pleat = ((i % 2 ? 0.036 : -0.02) + Math.sin(i * 1.7) * 0.01) * full * (0.75 + 0.35 * r), d = (x - tx) / th
    return [x, y, pleat - td * Math.min(1, low * 1.35) * Math.exp(-(d ** 4))]
  }
  for (let i = 0; i < n; i++) for (let k = 0; k + 1 < rows.length; k++) {
    const p = [at(i, rows[k + 1]), at(i + 1, rows[k + 1]), at(i + 1, rows[k]), at(i, rows[k])], q = dir > 0 ? p : [p[1], p[0], p[3], p[2]], c = i % 2 ? '#20233a' : '#272b42'
    out.push(...both(q, { colour: c }).map((f) => ({ ...f, split: true })))
  }
  for (let i = 1; i < n; i += 4) { const x = from + dir * (i / n) * w; for (const f of box([x - 0.003, -0.012, x + 0.003, 0.044], -0.021, 0.021, '#8f7034')) out.push({ ...f, split: true }) }
  return out
}
export function curtainPole(t: Thing): Facet[] {
  const w = t.size![0], BRASS: Look = { colour: '#b08d47' }, out = turned([-w / 2, 0, 0.07], [w / 2, 0, 0.07], [[0, 0.012], [1, 0.012]], BRASS, 7)
  for (const s of [-1, 1]) out.push(...turned([s * (w / 2), 0, 0.07], [s * (w / 2 + 0.06), 0, 0.07], [[0, 0.013], [0.15, 0.02], [0.3, 0.012], [0.6, 0.026], [0.85, 0.02], [1, 0.002]], BRASS, 7), ...box([s * (w / 2 - 0.12) - 0.012, -0.012, s * (w / 2 - 0.12) + 0.012, 0.012], 0, 0.07, '#a07f3e'))
  return out
}

/** Brass, with frosted glass tulips. Hangs down from where it's put. */
export function chandelier(t: Thing): Facet[] {
  const arms = t.count ?? 5, B: Look = { colour: '#b3904a' }, out = [...turned([0, 0, 0], [0, -0.38, 0], [[0, 0.045], [0.05, 0.05], [0.09, 0.012], [0.7, 0.012], [0.74, 0.03], [0.86, 0.04], [0.93, 0.022], [0.97, 0.01], [1, 0.012]], B, 8)]
  for (let i = 0; i < arms; i++) {
    const a = (i / arms) * 2 * Math.PI + 0.3, d: V3 = [Math.cos(a), 0, Math.sin(a)], p = (r: number, y: number): V3 => [d[0] * r, y, d[2] * r], path = [p(0.03, -0.3), p(0.07, -0.2), p(0.13, -0.155), p(0.19, -0.17), p(0.21, -0.215)]
    for (let k = 0; k + 1 < path.length; k++) out.push(...turned(path[k], path[k + 1], [[0, 0.006], [1, 0.006]], B, 4).filter((f) => f.points.length === 4))
    const N = 6, c = p(0.215, -0.21), at = (k: number, r: number, y: number): V3 => [c[0] + Math.cos((k / N) * 2 * Math.PI) * r, c[1] + y, c[2] + Math.sin((k / N) * 2 * Math.PI) * r], G: Look = { colour: '#d9d6cb', lit: ['#ffdda6', 0.95] }, I: Look = { colour: '#e6e2d6', lit: ['#ffeccb', 1.1] }
    for (let k = 0; k < N; k++) { out.push(...both([at(k, 0.02, 0), at(k + 1, 0.02, 0), at(k + 1, 0.062, -0.05), at(k, 0.062, -0.05)], G, I), ...both([at(k, 0.062, -0.05), at(k + 1, 0.062, -0.05), at(k + 0.8, 0.08, -0.11), at(k + 0.5, 0.098, -0.15), at(k + 0.2, 0.08, -0.11)], G, I)) }
  }
  return out
}

/** A quarter-round pine shelf for a corner. The corner's at the origin; it fills the space to the right and in front. */
export function cornerShelf(t: Thing): Facet[] {
  const r = t.size?.[0] ?? 0.36, N = 5, P: Look = { finish: 'pine' }, edge = (y: number): V3[] => Array.from({ length: N + 1 }, (_, i): V3 => { const a = (i / N) * (Math.PI / 2), k = r * (0.86 + 0.14 * Math.abs(Math.cos(2 * a))); return [Math.cos(a) * k, y, Math.sin(a) * k] })
  const top = edge(0.022), low = edge(0)
  return [{ points: [[0, 0.022, 0], ...top], facing: [0, 1, 0], ...P }, { points: [[0, 0, 0], ...low], facing: [0, -1, 0], ...P }, ...top.slice(1).map((b, i): Facet => ({ points: [low[i], low[i + 1], b, top[i]], facing: [low[i][0] + low[i + 1][0], 0, low[i][2] + low[i + 1][2]], ...P }))]
}

/** A table lamp with a cone shade. `finish: 'figure'` is the pale one like a statuette; otherwise black and brass. */
export function lamp(t: Thing): Facet[] {
  const k = t.size?.[0] ?? 1, pale = t.colour === '#e3d2b0', B: Look = { colour: '#b3904a' }, D: Look = { colour: '#1b1c20' }, C: Look = { colour: '#e3d2b0' }, n = 12, y0 = 0.27 * k, y1 = 0.43 * k
  const at = (i: number, r: number, y: number): V3 => [Math.cos((i / n) * 2 * Math.PI) * r * k, y, Math.sin((i / n) * 2 * Math.PI) * r * k], out: Facet[] = pale
    ? [...turned([0, 0, 0], [0, 0.03 * k, 0], [[0, 0.075], [0.6, 0.07], [1, 0.05]], D, 10), ...turned([0, 0.03 * k, 0], [0, 0.29 * k, 0], [[0, 0.036], [0.15, 0.026], [0.35, 0.03], [0.5, 0.02], [0.68, 0.028], [0.8, 0.014], [0.9, 0.02], [1, 0.008]], C, 7)]
    : [...turned([0, 0, 0], [0, 0.29 * k, 0], [[0, 0.065], [0.06, 0.062], [0.1, 0.035], [0.16, 0.018], [0.5, 0.016]], D, 8), ...turned([0, 0.145 * k, 0], [0, 0.31 * k, 0], [[0, 0.024], [0.08, 0.024], [0.14, 0.012], [0.8, 0.014], [1, 0.01]], B, 8)]
  for (let i = 0; i < n; i++) out.push(...both([at(i, 0.15, y0), at(i + 1, 0.15, y0), at(i + 1, 0.055, y1), at(i, 0.055, y1)], { colour: pale ? '#232a49' : '#1d1c1f', lit: ['#3a2a18', 0.35] }, { colour: '#e9dfc6', lit: ['#ffd89a', 1.1] }))
  return out.map((f) => { const c = f.points.reduce((m, p) => add(m, p, 1 / f.points.length), [0, 0, 0] as V3); return f.lit && f.lit[1] < 1 ? { ...f, facing: [c[0], 0.4 * k * 0.1, c[2]] } : f.lit ? { ...f, facing: [-c[0], -0.01, -c[2]] } : f })
}

/** Schefflera: umbrellas of dark leaves on long stems. */
export function umbrellaPlant(t: Thing): Facet[] {
  const h = t.size?.[1] ?? 1.5, out = [...pot(0.15, 0.26, '#7b5a45', 12)], G = ['#26351f', '#1f2c1a', '#30422a']
  let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 15; i++) {
    const a = i * 2.4, q = (i + 1) / 15, top: V3 = [Math.cos(a) * (0.1 + 0.2 * r()) , 0.42 + (h - 0.45) * q, Math.sin(a) * (0.1 + 0.2 * r())], from: V3 = [top[0] * 0.15, 0.25 + (h - 0.6) * q * 0.8, top[2] * 0.15]
    out.push(...turned(from, top, [[0, 0.005], [1, 0.003]], { colour: '#4a4a30' }, 3).filter((f) => f.points.length === 4))
    for (let k = 0; k < 7; k++) { const b = (k / 7) * 2 * Math.PI + r(), l = 0.09 + 0.05 * r(), d: V3 = [Math.cos(b), 0, Math.sin(b)], w: V3 = [-d[2] * 0.024, 0, d[0] * 0.024], m = add(add(top, d, l * 0.5), [0, -0.012, 0]), e = add(add(top, d, l), [0, -0.06 - 0.03 * r(), 0]); out.push(...both([top, add(m, w), e, add(m, w, -1)], { colour: G[k % 3] })) }
  }
  if (h > 1) out.push(...turned([0, 0.2, 0], [0, h - 0.3, 0], [[0, 0.012], [1, 0.007]], { colour: '#4d4030' }, 5))
  return out
}
/** A little trailing thing hung from the ceiling on a blue strap. Hangs down from where it's put. */
export function hangingPlant(t: Thing): Facet[] {
  const drop = t.size![1]
  return [...box([-0.008, -drop, 0.008, 0], -0.002, 0.002, '#2b3f63'), ...pot(0.05, 0.07, '#1f2320', 8).map((f) => ({ ...f, points: f.points.map(([x, y, z]): V3 => [x, y - drop - 0.05, z]) })), ...leaves(30, 0.11, 0.05, 0.014, ['#27331f', '#1f2a1b', '#34442a'], 23, 0.07).map((f) => ({ ...f, points: f.points.map(([x, y, z]): V3 => [x, y - drop - 0.05, z]) }))]
}
/** A tall vase painted with orange flowers, full of silk lilies and ivy. */
export function vaseOfLilies(): Facet[] {
  const out = turned([0, 0, 0], [0, 0.36, 0], [[0, 0.05], [0.12, 0.066], [0.45, 0.085], [0.7, 0.09], [0.86, 0.075], [0.95, 0.05], [1, 0.054]], (i, k) => ({ colour: (i * 5 + k * 3) % 7 === 0 ? '#df9465' : (i * 3 + k * 5) % 8 === 0 ? '#5f6a4e' : '#eee3d2' }), 14)
  let s = 77; const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4, q = i / 11, c: V3 = [Math.cos(a) * (0.05 + 0.13 * r()), 0.42 + 0.22 * q, Math.sin(a) * (0.05 + 0.13 * r())], n = unit([c[0], 0.12, c[2]]), u = unit(cross(n, [0, 1, 0])), v = cross(u, n)
    out.push(...turned([0, 0.35, 0], c, [[0, 0.003], [1, 0.003]], { colour: '#4a5a35' }, 3).filter((f) => f.points.length === 4))
    for (let k = 0; k < 6; k++) { const b = (k / 6) * 2 * Math.PI, d = add([u[0] * Math.cos(b), u[1] * Math.cos(b), u[2] * Math.cos(b)], v, Math.sin(b)), w = cross(n, d), m = add(add(c, d, 0.034), n, 0.018); out.push(...both([c, add(m, w, 0.013), add(add(c, d, 0.07), n, 0.006), add(m, w, -0.013)], { colour: k % 2 ? '#f3efe4' : '#e8e2d2' })) }
  }
  for (let i = 0; i < 5; i++) out.push(...turned([0, 0.35, 0], [Math.cos(i * 1.9) * 0.17, 0.85 + 0.06 * (i % 3), Math.sin(i * 1.9) * 0.12], [[0, 0.002], [1, 0.0015]], { colour: '#a58d5a' }, 3).filter((f) => f.points.length === 4))
  return [...out, ...leaves(36, 0.17, 0.09, 0.02, ['#2c3c25', '#3b4d30', '#23301d'], 41, 0.38)]
}
/** A round wall clock with Roman numerals. It says ten past four, as it did. */
export function clock(): Facet[] {
  const n = 28, at = (i: number, r: number, z: number): V3 => [Math.sin((i / n) * 2 * Math.PI) * r, Math.cos((i / n) * 2 * Math.PI) * r, z], out: Facet[] = []
  for (let i = 0; i < n; i++) { const o = at(i + 0.5, 1, 0); out.push({ points: [at(i, 0.165, 0), at(i + 1, 0.165, 0), at(i + 1, 0.16, 0.03), at(i, 0.16, 0.03)], facing: o, colour: '#3a2115' }, { points: [at(i, 0.16, 0.03), at(i + 1, 0.16, 0.03), at(i + 1, 0.112, 0.018), at(i, 0.112, 0.018)], facing: [0, 0, 1], colour: '#4a2a1a' }) }
  out.push({ points: Array.from({ length: n }, (_, i) => at(i, 0.113, 0.016)), facing: [0, 0, 1], colour: '#e6ddc4' })
  const hand = (turn: number, l: number, w: number, z: number) => { const d = [Math.sin(turn), Math.cos(turn)], e = [d[1] * w, -d[0] * w]; out.push({ points: [[-d[0] * 0.02 + e[0], -d[1] * 0.02 + e[1], z], [d[0] * l + e[0] * 0.4, d[1] * l + e[1] * 0.4, z], [d[0] * l - e[0] * 0.4, d[1] * l - e[1] * 0.4, z], [-d[0] * 0.02 - e[0], -d[1] * 0.02 - e[1], z]], facing: [0, 0, 1], colour: '#1c1a18' }) }
  for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * Math.PI; for (const k of i % 3 ? [-0.5, 0.5] : [-1, 0, 1]) { const b = a + k * 0.06, p = (r: number, s: number): V3 => [Math.sin(b) * r + Math.cos(b) * s, Math.cos(b) * r - Math.sin(b) * s, 0.0175]; out.push({ points: [p(0.078, -0.0022), p(0.078, 0.0022), p(0.1, 0.0022), p(0.1, -0.0022)], facing: [0, 0, 1], colour: '#2a2622' }) } }
  hand((4 / 12 + 10 / 720) * 2 * Math.PI, 0.05, 0.005, 0.02); hand((10 / 60) * 2 * Math.PI, 0.082, 0.0035, 0.022)
  return out
}

/** Stacked separates: turntable, tuner, amplifier with its sliders, twin cassette, CD. */
export function hiFi(): Facet[] {
  const S = '#7e8187', D = '#1d1e21', w = 0.18, out = [...box([-w - 0.012, 0, w + 0.012, 0.5], -0.34, -0.008, '#17181a')]
  const bits: [y: number, h: number][] = [[0.02, 0.078], [0.105, 0.03], [0.142, 0.1], [0.25, 0.03], [0.286, 0.074], [0.367, 0.05], [0.424, 0.036]]
  for (const [y, h] of bits) out.push(...box([-w, y, w, y + h], -0.01, 0.002, S).slice(0, 5))
  const pane = (x0: number, y0: number, x1: number, y1: number, c = D, z = 0.004) => out.push(...box([x0, y0, x1, y1], 0, z, c).slice(0, 5))
  pane(-0.165, 0.035, -0.05, 0.075); pane(-0.035, 0.035, 0.07, 0.08); for (let i = 0; i < 3; i++) pane(0.09, 0.034 + i * 0.018, 0.165, 0.045 + i * 0.018, '#4c4f55')
  pane(-0.165, 0.165, -0.06, 0.212); pane(-0.045, 0.165, 0.07, 0.212); pane(-0.125, 0.183, -0.1, 0.192, '#d8d8d2', 0.006); pane(0.0, 0.183, 0.025, 0.192, '#d8d8d2', 0.006); pane(0.09, 0.19, 0.165, 0.23, '#2b2d31')
  for (let i = 0; i < 10; i++) { pane(-0.14 + i * 0.014, 0.3, -0.138 + i * 0.014, 0.345, '#33353a'); pane(-0.143 + i * 0.014, 0.318 + ((i * 5) % 4) * 0.005, -0.135 + i * 0.014, 0.324 + ((i * 5) % 4) * 0.005, '#c9ccd0', 0.008) }
  out.push(...turned([0.045, 0.325, 0], [0.045, 0.325, 0.022], [[0, 0.027], [0.9, 0.025], [1, 0.022]], { colour: '#2c2e32' }, 14)); for (const x of [-0.12, -0.08, -0.04]) out.push(...turned([x, 0.265, 0], [x, 0.265, 0.012], [[0, 0.007], [1, 0.006]], { colour: '#3a3c41' }, 7))
  pane(0.095, 0.3, 0.165, 0.345, '#a9adb3'); pane(-0.12, 0.378, 0.02, 0.408); for (let i = 0; i < 8; i++) pane(0.095 + (i % 4) * 0.018, 0.382 + Math.floor(i / 4) * 0.014, 0.107 + (i % 4) * 0.018, 0.391 + Math.floor(i / 4) * 0.014, '#d3d6da', 0.006); pane(-0.12, 0.434, 0.03, 0.45)
  pane(-0.166, 0.342, -0.161, 0.347, '#b2352c', 0.005)
  return [...out, ...box([-w - 0.016, 0.47, w + 0.016, 0.53], -0.345, -0.004, '#26272b')]
}
/** A pine tower of CDs, with the ones that didn't fit piled on top. */
export function cdTower(): Facet[] {
  const P: Look = { finish: 'pine' }, w = 0.082, h = 0.84, d = 0.145, cd = (y0: number, y1: number, x: number, z: number): Facet[] => block([x - 0.071, y0, x + 0.071, y1], z - 0.12, z, { colour: '#3a3a3d' }).map((f) => (f.facing[2] > 0.5 ? { ...f, colour: undefined, finish: 'cds' } : f))
  return [...block([-w, 0, -w + 0.012, h], -d, 0, P), ...block([w - 0.012, 0, w, h], -d, 0, P), ...block([-w, h - 0.012, w, h], -d, 0, P), ...cd(0.01, h - 0.014, 0, -0.006), ...cd(h, h + 0.16, 0.006, -0.01), ...cd(h + 0.16, h + 0.27, -0.006, -0.014), ...cd(h + 0.27, h + 0.36, 0.004, -0.008)]
}
/** Two rows of video cassettes, one stack lying down. */
export const videos = (): Facet[] => {
  const row = (r: Rect, z: number, crop: [number, number]) => block(r, z - 0.1, z, { colour: '#1c1c1e' }).map((f): Facet => (f.facing[2] > 0.5 ? { ...f, colour: undefined, finish: 'videos', crop } : f))
  return [...row([-0.14, 0, 0.06, 0.19], 0, [0, 0.55]), ...[0, 1, 2].flatMap((i) => box([-0.13 + i * 0.006, 0.19 + i * 0.0262, 0.058 + i * 0.006, 0.215 + i * 0.0262], -0.1, -0.004, ['#c9a13b', '#2f4d78', '#6b2f4c', '#a8a294'][i])), ...row([0.075, 0, 0.14, 0.19], -0.01, [0.6, 0.8])]
}

/** Pine shelves on a wall, full of books. `count` shelves between y = 0 and the height. */
export function bookshelf(t: Thing): Facet[] {
  const [w, h] = t.size!, n = t.count ?? 5, x = w / 2, D = 0.23, out: Facet[] = [], P: Look = { finish: 'pine', grain: { across: true } }, gap = h / (n - 0.35)
  let s = 19; const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < n; i++) {
    const y = i * gap; out.push(...block([-x, y, x, y + 0.022], 0, D, { ...P, grain: { across: true, shift: i * 0.17 } }), ...block([-x, y - 0.03, x, y + 0.004], D - 0.02, D + 0.004, { ...P, grain: { across: true, shift: i * 0.31 } }))
    // Runs of books, some gaps, a few lying flat
    for (let u = -x + 0.02; u < x - 0.08;) {
      const flat = r() < 0.2, run = Math.min(x - 0.015 - u, flat ? 0.17 + r() * 0.05 : 0.16 + r() * 0.24), tall = flat ? 0.05 + r() * 0.06 : Math.min(gap - 0.06, 0.2 + r() * 0.05), z = D - 0.03 - r() * 0.03, c = r() * (1 - run / 0.75), top: Look = { colour: '#d9d0b8' }
      if (flat) for (let k = 0, v = y + 0.022; k < 3 && v < y + tall; k++) { const e = 0.018 + r() * 0.018; out.push(...box([u + r() * 0.01, v, u + run - r() * 0.015, v + e], z - 0.15, z, ['#7a2f2a', '#e3dcc8', '#2b3f6b', '#c39a3e', '#3a5142'][Math.floor(r() * 5)])); v += e } else out.push(...block([u, y + 0.022, u + run, y + 0.022 + tall], z - 0.15, z, top).map((f): Facet => (f.facing[2] > 0.5 ? { ...f, colour: undefined, finish: 'books', crop: [c, c + run / 0.75] } : Math.abs(f.facing[0]) > 0.5 ? { ...f, colour: '#4a3a33' } : f)))
      u += run + (r() < 0.25 ? 0.05 : 0.004)
    }
  }
  return out
}

/** A twist of black iron with a cup for a candle. */
export function candlestick(): Facet[] {
  const D: Look = { colour: '#24262a' }, out = turned([0, 0, 0], [0, 0.03, 0], [[0, 0.045], [0.4, 0.042], [1, 0.012]], D, 10), at = (i: number): V3 => { const q = i / 14, r = 0.02 * Math.sin(q * Math.PI); return [Math.cos(q * 7.5) * r, 0.03 + q * 0.2, Math.sin(q * 7.5) * r] }
  for (let i = 0; i < 14; i++) out.push(...turned(at(i), at(i + 1), [[0, 0.007], [1, 0.007]], D, 5).filter((f) => f.points.length === 4))
  return [...out, ...turned([0, 0.23, 0], [0, 0.255, 0], [[0, 0.008], [0.6, 0.026], [1, 0.024]], D, 10)]
}

const PLASTIC: Look = { colour: '#e9eae6' }
export const gardenTable = (): Facet[] => [...turned([0, 0.69, 0], [0, 0.72, 0], [[0, 0.44], [0.3, 0.455], [1, 0.45]], PLASTIC, 20), ...[0, 1, 2, 3].flatMap((i) => { const a = i * 1.571 + 0.78; return turned([Math.cos(a) * 0.36, 0, Math.sin(a) * 0.36], [Math.cos(a) * 0.3, 0.7, Math.sin(a) * 0.3], [[0, 0.026], [1, 0.036]], PLASTIC, 6) }), ...turned([0, 0, 0], [0, 0.09, 0], [[0, 0.2], [0.5, 0.19], [1, 0.05]], PLASTIC, 14), ...turned([0, 0.09, 0], [0, 1.95, 0], [[0, 0.018], [1, 0.018]], PLASTIC, 7), ...parasol()]
function parasol(): Facet[] {
  const n = 8, at = (i: number, r: number, y: number): V3 => [Math.cos((i / n) * 2 * Math.PI) * r, y, Math.sin((i / n) * 2 * Math.PI) * r], out: Facet[] = []
  for (let i = 0; i < n; i++) { const c = i % 2 ? '#e8e2d0' : '#3f6b4a'; out.push(...both([at(i, 1.02, 1.72), at(i + 1, 1.02, 1.72), [0, 2.08, 0]], { colour: c }), ...both([at(i, 1.02, 1.72), at(i + 1, 1.02, 1.72), at(i + 1, 1.03, 1.6), at(i, 1.03, 1.6)], { colour: c })) }
  return out
}
/** The white plastic one everybody had. */
export function gardenChair(): Facet[] {
  const out: Facet[] = [], W = PLASTIC, seat: V3[] = [[-0.23, 0.42, 0.23], [0.23, 0.42, 0.23], [0.2, 0.4, -0.19], [-0.2, 0.4, -0.19]]; out.push(...both(seat, W))
  for (const x of [-1, 1]) {
    out.push(...turned([x * 0.27, 0, 0.27], [x * 0.25, 0.64, 0.2], [[0, 0.02], [1, 0.026]], W, 5), ...turned([x * 0.24, 0, -0.3], [x * 0.2, 0.42, -0.18], [[0, 0.02], [1, 0.026]], W, 5))
    const arm: V3[] = [[x * 0.25, 0.64, 0.22], [x * 0.285, 0.655, 0.05], [x * 0.26, 0.68, -0.14], [x * 0.21, 0.76, -0.24]]; for (let i = 0; i < 3; i++) out.push(...turned(arm[i], arm[i + 1], [[0, 0.024], [1, 0.024]], W, 5))
  }
  const back = (x: number, y: number): V3 => [x, y, -0.19 - (y - 0.4) * 0.24 - 0.05 * (1 - (x / 0.23) ** 2)]
  for (let i = 0; i < 7; i++) { const x = -0.18 + i * 0.06; out.push(...both([back(x - 0.018, 0.42), back(x + 0.018, 0.42), back(x + 0.02, 0.8), back(x - 0.02, 0.8)], W)) }
  const N = 8; for (let i = 0; i < N; i++) { const a = (k: number) => -0.23 + (k / N) * 0.46, y = (k: number) => 0.84 + 0.06 * Math.sin((k / N) * Math.PI); out.push(...both([back(a(i), 0.79), back(a(i + 1), 0.79), back(a(i + 1), y(i + 1)), back(a(i), y(i))], W)) }
  return out
}
