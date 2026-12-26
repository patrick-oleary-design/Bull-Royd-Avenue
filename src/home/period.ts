import { add, block, both, dim, face, turned, unit, type Look } from './furniture'
import type { Facet, Rect, V3 } from './things'
import { box, hull } from './things'
import type { Thing } from './types'

/**
 * Things that came and went: what was in the house one year and not another,
 * and what Patrick described rather than photographed. x runs to its right,
 * y up, z out of its front.
 */
const TEAK: Look = { finish: 'teak' }
/** Any outline in (x, y), as a slab from z0 to z1. The sides follow it round. */
function slab(o: [number, number][], z0: number, z1: number, look: Look, edge: Look = look): Facet[] {
  let area = 0; o.forEach((p, i) => { const q = o[(i + 1) % o.length]; area += p[0] * q[1] - q[0] * p[1] })
  const p = area > 0 ? o : [...o].reverse()
  return [
    { points: p.map(([x, y]): V3 => [x, y, z1]), facing: [0, 0, 1], ...look }, { points: p.map(([x, y]): V3 => [x, y, z0]), facing: [0, 0, -1], ...look },
    ...p.map((a, i): Facet => { const b = p[(i + 1) % p.length]; return { points: [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], facing: [b[1] - a[1], a[0] - b[0], 0], ...edge } }),
  ]
}
/** The same, lying down: an outline in (x, z), from y0 to y1. */
const board = (o: [number, number][], y0: number, y1: number, look: Look, edge: Look = look): Facet[] =>
  slab(o.map(([x, z]) => [x, -z]), y0, y1, look, edge).map((f) => ({ ...f, points: f.points.map(([x, y, z]): V3 => [x, z, -y]), facing: [f.facing[0], f.facing[2], -f.facing[1]] }))

/**
 * A 22-inch set of about 1980: a teak-effect cabinet with a dark rim, the
 * screen on the left, and everything you'd get up to change on the right.
 */
export function tv1980s(t: Thing): Facet[] {
  const k = t.size?.[0] ?? 1, W = 0.34, H = 0.47, y0 = 0.018, BLACK = '#1b1b1c', RIM = '#4b4c4e', out: Facet[] = []
  // The cabinet, its rim, and the wood inside the rim
  const body = (r: Rect, z0: number, z1: number, look: Look) => block(r, z0, z1, look)
  out.push(...body([-W, y0, W, H], -0.3, -0.018, TEAK).filter((f) => f.facing[2] < 0.5).map((f): Facet => ({ ...f, grain: { across: Math.abs(f.facing[2]) < 0.5 } })))
  out.push(...hull(-0.3, -0.4, [-W + 0.03, 0.03, W - 0.03, H - 0.03], [-0.24, 0.05, 0.2, H - 0.11], '#26231f').slice(0, 4), ...hull(-0.4, -0.45, [-0.24, 0.05, 0.2, H - 0.11], [-0.2, 0.08, 0.14, H - 0.17], '#1f1d1a'))
  const e = 0.012, frame: Rect[] = [[-W - 0.004, y0 - 0.004, W + 0.004, y0 + e], [-W - 0.004, H - e, W + 0.004, H + 0.004], [-W - 0.004, y0 + e, -W + e, H - e], [W - e, y0 + e, W + 0.004, H - e]]
  for (const r of frame) out.push(...box(r, -0.022, 0.006, RIM))
  // The screen sits in a black surround with soft corners
  const sx: [number, number] = [-0.312, 0.142], sy: [number, number] = [0.05, 0.43], soft = (i: number, r: number, z: number): V3[] => {
    const [x0, x1, a, b] = [sx[0] + i, sx[1] - i, sy[0] + i, sy[1] - i], pts: V3[] = []
    for (const [cx, cy, q] of [[x1 - r, a + r, -1], [x1 - r, b - r, 0], [x0 + r, b - r, 1], [x0 + r, a + r, 2]] as const) for (let j = 0; j <= 4; j++) { const g = (q + j / 4) * (Math.PI / 2); pts.push([cx + Math.cos(g) * r, cy + Math.sin(g) * r, z]) }
    return pts
  }
  const a = soft(0, 0.035, -0.003), b = soft(0.006, 0.033, 0.002), c = soft(0.028, 0.036, -0.012)
  // The wood of the front, right up to the surround
  const wood = (points: V3[], shift: number) => out.push({ points, facing: [0, 0, 1], ...TEAK, grain: { across: true, shift } }), Z = -0.004, rect = (x0: number, a: number, x1: number, b: number): V3[] => [[x0, a, Z], [x1, a, Z], [x1, b, Z], [x0, b, Z]]
  wood(rect(-W + e, y0 + e, W - e, sy[0]), 0.3); wood(rect(-W + e, sy[1], W - e, H - e), 0.3); wood(rect(-W + e, sy[0], sx[0], sy[1]), 0.3); wood(rect(sx[1], sy[0], W - e, sy[1]), 0.3)
  ;([[sx[1], sy[0]], [sx[1], sy[1]], [sx[0], sy[1]], [sx[0], sy[0]]] as const).forEach(([x, y], q) => wood([[x, y, Z], ...a.slice(q * 5, q * 5 + 5).map((v): V3 => [v[0], v[1], Z])], 0.3))
  for (let i = 0; i < a.length; i++) { const j = (i + 1) % a.length; out.push(face([a[i], a[j], b[j], b[i]], { colour: BLACK }), face([b[i], b[j], c[j], c[i]], { colour: '#232324' })) }
  out.push({ points: c.map((p) => add(p, [0, 0, 0.001])), facing: [0, 0, 1], finish: 'crt' })
  // Channel buttons, sliders' worth of knobs, the on switch, and the speaker slats
  const px: [number, number] = [0.168, 0.314], pane = (r: Rect, z: number, colour: string, z0 = -0.004) => out.push(...box(r, z0, z, colour).slice(0, 5))
  pane([px[0], 0.262, px[1], 0.436], 0.002, BLACK)
  for (let i = 0; i < 8; i++) { const x = px[0] + 0.012 + i * 0.0158; pane([x, 0.394, x + 0.0115, 0.418], 0.007, '#2f2f31'); pane([x + 0.004, 0.424, x + 0.007, 0.427], 0.0026, '#cfcdc4') }
  pane([px[0] + 0.01, 0.352, px[1] - 0.01, 0.378], 0.0035, '#262628'); pane([px[0] + 0.05, 0.363, px[0] + 0.096, 0.3665], 0.0042, '#a9a79d')
  for (let i = 0; i < 4; i++) { const x = px[0] + 0.024 + i * 0.0328; out.push(...turned([x, 0.319, 0], [x, 0.319, 0.018], [[0, 0.0115], [0.2, 0.0108], [1, 0.0092]], { colour: '#2c2c2e' }, 12)); pane([x - 0.001, 0.32, x + 0.001, 0.329], 0.0192, '#d8d6cd', 0.017) }
  pane([px[0] + 0.052, 0.272, px[0] + 0.094, 0.291], 0.0055, '#303032'); pane([px[0] + 0.071, 0.28, px[0] + 0.075, 0.284], 0.0062, '#e6e4da')
  pane([px[0], 0.052, px[1], 0.254], -0.0005, '#4a2d1b')
  for (let i = 0; i < 20; i++) { const y = 0.056 + i * 0.0099; out.push(...block([px[0] + 0.004, y, px[1] - 0.004, y + 0.0058], -0.0005, 0.004, { ...TEAK, grain: { across: true, shift: i * 0.13 } }).slice(0, 5)) }
  out.push(...box([-W + 0.05, 0, W - 0.05, y0], -0.26, -0.05, '#1c1a18'))
  return out.map((f): Facet => ({ ...f, points: f.points.map(([x, y, z]): V3 => [x * k, y * k, z * k]) }))
}

/** A pine trestle table: planks with a board across each end, two shaped legs on feet, and a rail between them held by wedges. It's long front to back. */
export function trestleTable(t: Thing): Facet[] {
  const [w, d] = t.size!, x = w / 2, z = d / 2, P: Look = { finish: 'stained' }, out: Facet[] = [], top = 0.75, cap = 0.13, r = 0.016
  // Rounded all the way round the edge
  const prof: [number, number][] = [[0, top], [r * 0.75, top - r * 0.3], [r, top - r], [r, top - 0.034], [r * 0.6, top - 0.044], [-0.05, top - 0.045]]
  const ring = ([o, y]: [number, number]): V3[] => [[-x - o + r, y, -z - o + r], [x + o - r, y, -z - o + r], [x + o - r, y, z + o - r], [-x - o + r, y, z + o - r]]
  for (let i = 0; i + 1 < prof.length; i++) { const a = ring(prof[i]), b = ring(prof[i + 1]); for (let k = 0; k < 4; k++) { const j = (k + 1) % 4, n: V3 = [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]][k] as V3; out.push({ points: [a[k], a[j], b[j], b[k]], facing: [n[0], i < 2 ? 0.8 - i * 0.4 : i > 2 ? -1 : 0, n[2]], ...P, grain: { across: k % 2 === 0, shift: k * 0.2 } }) } }
  const X = x - r, Z = z - r, flat = (x0: number, z0: number, x1: number, z1: number, grain: Look['grain']) => out.push({ points: [[x0, top, z0], [x1, top, z0], [x1, top, z1], [x0, top, z1]], facing: [0, 1, 0], ...P, grain })
  flat(-X, -Z, X, -Z + cap, { across: true, shift: 0.1 }); flat(-X, Z - cap, X, Z, { across: true, shift: 0.52 })
  const planks = 4; for (let i = 0; i < planks; i++) flat(-X + (i * 2 * X) / planks, -Z + cap, -X + ((i + 1) * 2 * X) / planks, Z - cap, { shift: i * 0.23 })
  out.push({ points: ring(prof[5]).map((p): V3 => [p[0], top - 0.045, p[2]]), facing: [0, -1, 0], ...P })
  // The legs: a waist, a belly and a waist
  const half: [number, number][] = [[0.17, top - 0.045], [0.168, 0.665], [0.13, 0.63], [0.105, 0.585], [0.11, 0.54], [0.14, 0.505], [0.155, 0.45], [0.15, 0.39], [0.125, 0.34], [0.12, 0.3], [0.135, 0.265], [0.125, 0.225], [0.112, 0.18], [0.12, 0.13], [0.15, 0.085]]
  const shape = [...half, ...[...half].reverse().map(([u, y]): [number, number] => [-u, y])], hw = Math.min(0.31, x - 0.04)
  const foot: [number, number][] = [[-hw, 0], [-hw + 0.07, 0], [-hw + 0.1, 0.018], [hw - 0.1, 0.018], [hw - 0.07, 0], [hw, 0], [hw + 0.004, 0.035], [hw - 0.03, 0.058], [hw - 0.1, 0.068], [0.15, 0.088], [-0.15, 0.088], [-hw + 0.1, 0.068], [-hw + 0.03, 0.058], [-hw - 0.004, 0.035]]
  for (const s of [-1, 1]) {
    const c = s * (z - 0.22)
    out.push(...slab(shape, c - 0.02, c + 0.02, P), ...slab(foot, c - 0.036, c + 0.036, { ...P, grain: { across: true } }), ...block([-0.27, top - 0.075, 0.27, top - 0.045], c - 0.03, c + 0.03, { ...P, grain: { across: true } }))
    // The rail comes through, with a wedge in it
    out.push(...block([-0.019, 0.37, 0.019, 0.46], Math.min(c, c + s * 0.075), Math.max(c, c + s * 0.075), P), ...block([-0.009, 0.345, 0.009, 0.5], c + s * 0.036 - 0.013, c + s * 0.036 + 0.013, P))
  }
  out.push(...block([-0.015, 0.36, 0.015, 0.47], -z + 0.24, z - 0.24, P))
  return out
}

const hill = (v: number, p = 4) => Math.max(0, 1 - Math.abs(v) ** p) ** 0.5
/** A cushion or pillow: middle, half-sizes, how fat, and which way it leans. */
function pillow(c: V3, w: number, h: number, fat: number, lean: number, turn: number, colour: string): Facet[] {
  const n = 6, out: Facet[] = [], g = Array.from({ length: n + 1 }, (_, i) => Math.sin(((i / n) * 2 - 1) * (Math.PI / 2))), C = Math.cos(lean), S = Math.sin(lean), ct = Math.cos(turn), st = Math.sin(turn)
  const p = (i: number, j: number, k: number): V3 => {
    const u = g[i], v = g[j], pinch = 1 - 0.07 * (1 - Math.abs(u) * Math.abs(v)) * (Math.max(Math.abs(u), Math.abs(v))), b = fat * ((1 - u ** 4) * (1 - v ** 4)) ** 0.5 * k * (1 + 0.06 * Math.sin(u * 5 + v * 3 + c[0] * 9))
    const x = u * w * pinch, y = v * h * pinch, X = x * ct - y * st, Y = x * st + y * ct
    return [c[0] + X, c[1] + Y * C + b * S, c[2] - Y * S + b * C]
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (const k of [1, -1]) { const q = [p(i, j, k), p(i + 1, j, k), p(i + 1, j + 1, k), p(i, j + 1, k)]; out.push(face(k > 0 ? q : q.reverse(), { colour })) }
  return out
}
/** Something spread over a bed `W` either side of the middle and `L` long, with its top at `top`. */
const cover = (W: number, L: number, top = 0.56, plump = 0.05) => (lift: number, from: number, to: number, colour: string | { finish: string; tile: [number, number] }, hang: number): Facet[] => {
  const out: Facet[] = []
  // s and v are distances over the cloth: past the edge of the bed they go down instead of along
  const W0 = W - 0.045, L0 = L - 0.06, drop = [0.03, 0.065, 0.11, hang], across = Array.from({ length: 13 }, (_, i) => -W0 + (i / 12) * 2 * W0), ss = [...[...drop].reverse().map((d) => -W0 - d), ...across, ...drop.map((d) => W0 + d)]
  const n = Math.max(2, Math.round((Math.min(to, L0) - from) / 0.115)), vs = [...Array.from({ length: n + 1 }, (_, i) => from + (i / n) * (Math.min(to, L0) - from)), ...(to > L0 ? drop.map((d) => L0 + d) : [])]
  const fall = (d: number) => (d < 0.07 ? (d * d) / 0.14 : d - 0.035), out_ = (d: number) => 0.066 * (1 - Math.exp(-d / 0.035))
  const at = (s: number, v: number): V3 => {
    const a = Math.max(0, Math.abs(s) - W0), b = Math.max(0, v - L0), d = Math.hypot(a, b) > 0 ? Math.max(a, b) : 0, u = Math.min(1, Math.abs(s) / W0), corner = a > 0 && b > 0 ? 0.74 : 1
    const puff = plump * hill(u, 2.5) + (0.006 * Math.sin(v * 9 + s * 5) + 0.005 * Math.sin(s * 14 - v * 5)) * (1 - u ** 4), wave = 0.007 * Math.sin((a > 0 ? v : s) * 17) * Math.min(1, d / 0.1)
    return [Math.sign(s) * (Math.min(Math.abs(s), W0) + (out_(a) + (a > 0 ? wave : 0) + lift * Math.min(1, a / 0.05)) * corner), top + puff + lift - fall(d), Math.min(v, L0) + (out_(b) + (b > 0 ? wave : 0) + lift * Math.min(1, b / 0.05)) * corner]
  }
  for (let i = 0; i + 1 < ss.length; i++) for (let j = 0; j + 1 < vs.length; j++) {
    const c = [[ss[i], vs[j + 1]], [ss[i + 1], vs[j + 1]], [ss[i + 1], vs[j]], [ss[i], vs[j]]], f = face(c.map(([s, v]) => at(s, v)), typeof colour === 'string' ? { colour } : { finish: colour.finish })
    // A pattern lies on the cloth, the right way up from the foot of the bed, starting top left
    out.push(typeof colour === 'string' ? f : { ...f, print: c.map(([s, v]) => [s / colour.tile[0] + 0.5, (from + 0.02 - v) / colour.tile[1]]) })
  }
  return out.map((f) => ({ ...f, split: true }))
}
/**
 * A double bed with a curved, padded headboard, made up in white and grey.
 * The headboard is against the wall at z = 0 and it comes out from there.
 */
export function doubleBed(t: Thing): Facet[] {
  const W = 0.7, L = 2.02, out: Facet[] = [], CLOTH: Look = { colour: t.colour ?? '#ab9478' }, PIPE: Look = { colour: '#9c866b' }
  // The headboard: shoulders, a dip, and a rise in the middle, with a raised edge
  const line = (s: number) => { const u = Math.abs(s); return u > 0.86 ? 1.02 - ((u - 0.86) / 0.14) ** 2 * 0.09 : 1.03 + 0.17 * Math.max(0, Math.cos((u / 0.8) * (Math.PI / 2))) ** 1.15 }, N = 26, HW = W + 0.03
  const rim = (inset: number, z: number): V3[] => [[-HW + inset, 0.2, z], [HW - inset, 0.2, z], ...Array.from({ length: N + 1 }, (_, i): V3 => { const s = 1 - (2 * i) / N; return [s * (HW - inset), line(s) - inset, z] })]
  const r0 = rim(0, 0.012), r1 = rim(0, 0.075), r2 = rim(0.014, 0.092), r3 = rim(0.034, 0.092), r4 = rim(0.045, 0.078)
  const band = (a: V3[], b: V3[], look: Look) => { for (let i = 1; i < a.length; i++) { const j = (i + 1) % a.length; out.push(face([a[i], a[j], b[j], b[i]], look)) } }
  band(r0, r1, CLOTH); band(r1, r2, PIPE); band(r2, r3, PIPE); band(r3, r4, PIPE)
  out.push({ points: r4, facing: [0, 0, 1], ...CLOTH })
  // The base on its four feet, corners rounded
  const c = 0.06, plan: [number, number][] = [[-W, 0.09], [W, 0.09], [W, L - c], [W - c * 0.3, L - c * 0.3], [W - c, L], [-W + c, L], [-W + c * 0.3, L - c * 0.3], [-W, L - c]]
  out.push(...board(plan, 0.13, 0.37, CLOTH))
  for (const [x, z] of [[-1, 0.16], [1, 0.16], [-1, L - 0.12], [1, L - 0.12]]) out.push(...turned([x * (W - 0.1), 0, z], [x * (W - 0.1), 0.13, z], [[0, 0.014], [0.6, 0.023], [1, 0.026]], { finish: 'pine' }, 8))
  // Mattress, and a white duvet over it that comes down the sides
  out.push(...board([[-W + 0.02, 0.1], [W - 0.02, 0.1], [W - 0.02, L - 0.04], [-W + 0.02, L - 0.04]], 0.37, 0.52, { colour: '#ecebe7' }))
  const quilt = (...how: Parameters<ReturnType<typeof cover>>) => out.push(...cover(W, L)(...how))
  quilt(0, 0.5, L + 0.1, '#e9e9e8', 0.19)
  // Turned back at the top, and a grey blanket across the foot
  quilt(0.026, 0.48, 0.76, '#a4a8ad', 0.17); quilt(0.024, 1.4, 1.84, '#7f848b', 0.24)
  // Two grey pillows, two white ones in front
  for (const s of [-1, 1]) out.push(...pillow([s * 0.35, 0.69, 0.19], 0.34, 0.215, 0.085, 0.42, s * 0.03, '#9da1a7'), ...pillow([s * 0.34, 0.655, 0.35], 0.33, 0.2, 0.08, 0.85, -s * 0.05, '#efefed'))
  return out
}

/** The patchwork's picture is six patches by five, and a patch is this big. */
const PATCH = 0.165, SPREAD = (t: Thing, plain: string) => (t.finish ? { finish: t.finish, tile: [PATCH * 6, PATCH * 5] as [number, number] } : t.colour ?? plain)
/** A single bed: a pine headboard, a plain divan, one pillow and a duvet in `colour`, or a cover made of a `finish`. The headboard's at z = 0. */
export function singleBed(t: Thing): Facet[] {
  const W = (t.size?.[0] ?? 0.86) / 2, L = t.size?.[1] ?? 1.92, P: Look = { finish: 'pine' }, out: Facet[] = [], BASE: Look = { colour: '#d9d4c8' }, c = SPREAD(t, '#3d5a9c')
  for (const s of [-1, 1]) out.push(...block([s > 0 ? W - 0.05 : -W, 0, s > 0 ? W : -W + 0.05, 0.86], 0, 0.045, P))
  const g: Look = { ...P, grain: { across: true } }
  out.push(...block([-W + 0.05, 0.74, W - 0.05, 0.83], 0.008, 0.036, g), ...block([-W + 0.05, 0.36, W - 0.05, 0.45], 0.008, 0.036, g))
  for (let i = 0; i < 6; i++) { const x = -W + 0.05 + ((i + 0.5) / 6) * (2 * W - 0.1); out.push(...block([x - 0.018, 0.45, x + 0.018, 0.74], 0.014, 0.03, P)) }
  out.push(...board([[-W + 0.01, 0.05], [W - 0.01, 0.05], [W - 0.01, L - 0.02], [-W + 0.01, L - 0.02]], 0.06, 0.33, BASE), ...board([[-W + 0.03, 0.05], [W - 0.03, 0.05], [W - 0.03, L - 0.055], [-W + 0.03, L - 0.055]], 0.33, 0.48, { colour: '#ecebe7' }))
  for (const x of [-1, 1]) for (const z of [0.2, L - 0.16]) out.push(...turned([x * (W - 0.08), 0, z], [x * (W - 0.08), 0.06, z], [[0, 0.02], [1, 0.022]], { colour: '#2a2927' }, 8))
  const over = cover(W - 0.012, L - 0.02, 0.515, 0.045)
  // The duvet starts just under the turned-back sheet: any further and its first pieces are half in the dark
  return [...out, ...over(0, 0.645, L + 0.1, c, 0.2), ...over(0.022, 0.44, 0.66, '#eceae4', 0.14), ...pillow([0, 0.6, 0.25], 0.32, 0.2, 0.075, 1.15, 0.02, '#f0eee9')]
}

/**
 * Bunk beds in black metal tube: hoops at each end with bars down them, a rail along the top
 * bunk and a ladder. `colour` is both duvets. Its long back is against the wall at z = 0.
 */
export function bunkBed(t: Thing): Facet[] {
  const [L, D] = t.size ?? [1.98, 0.92], x = L / 2, M: Look = { colour: '#1c1c1f' }, out: Facet[] = [], H = 1.72, r = 0.019, z0 = 0.03, z1 = D - 0.03, c = t.colour ?? '#33488f', LOW = 0.36, HIGH = 1.28
  const tube = (a: V3, b: V3, k = r, n = 7) => out.push(...turned(a, b, [[0, k], [1, k]], M, n))
  for (const s of [-1, 1]) {
    const X = s * (x - r)
    for (const z of [z0, z1]) { tube([X, 0, z], [X, H - 0.09, z]); out.push(...turned([X, 0, z], [X, 0.03, z], [[0, 0.024], [1, 0.024]], M, 7)) }
    // The hoop over the top: round corners
    const bend: V3[] = [[X, H - 0.09, z0], [X, H - 0.03, z0 + 0.025], [X, H, z0 + 0.09], [X, H, z1 - 0.09], [X, H - 0.03, z1 - 0.025], [X, H - 0.09, z1]]; for (let i = 0; i + 1 < bend.length; i++) tube(bend[i], bend[i + 1])
    for (const [a, b] of [[LOW - 0.03, 0.76], [HIGH - 0.03, H]] as const) { tube([X, a, z0], [X, a, z1], 0.014, 6); if (b < H) tube([X, b, z0], [X, b, z1], 0.014, 6); for (let i = 1; i < 6; i++) { const z = z0 + ((z1 - z0) * i) / 6; tube([X, a, z], [X, b, z], 0.008, 5) } }
  }
  for (const y of [LOW, HIGH]) {
    for (const z of [z0, z1]) out.push(...block([-x + r, y - 0.05, x - r, y], z - 0.012, z + 0.012, M))
    for (let i = 1; i < 12; i++) { const u = -x + (L * i) / 12; out.push(...block([u - 0.012, y - 0.022, u + 0.012, y - 0.014], z0, z1, M)) }
  }
  // Rails along the top bunk: all along the wall, and as far as the ladder in front
  const gap = x - 0.5
  tube([-x + r, HIGH + 0.3, z0], [x - r, HIGH + 0.3, z0], 0.012, 6); tube([-x + r, HIGH + 0.3, z1], [gap, HIGH + 0.3, z1], 0.014, 6); tube([gap, HIGH, z1], [gap, HIGH + 0.3, z1], 0.014, 6)
  for (let i = 1; i < 7; i++) { const u = -x + ((gap + x) * i) / 7; tube([u, HIGH, z1], [u, HIGH + 0.3, z1], 0.007, 5) }
  // The ladder hooks over the side
  for (const u of [gap + 0.06, x - 0.09]) { tube([u, 0, z1 + 0.05], [u, HIGH + 0.22, z1 + 0.035], 0.014, 6); tube([u, HIGH + 0.22, z1 + 0.035], [u, HIGH + 0.22, z1 - 0.02], 0.014, 6) }
  for (let i = 0; i < 4; i++) tube([gap + 0.06, 0.28 + i * 0.27, z1 + 0.047], [x - 0.09, 0.28 + i * 0.27, z1 + 0.047], 0.012, 6)
  // Beds, made lengthways: turned a quarter from the way `cover` makes them, pillows away from the ladder
  const W = D / 2 - 0.05, len = L - 0.09, turn = (f: Facet, y: number): Facet => ({ ...f, points: f.points.map(([a, b, d]): V3 => [d - len / 2, b + y, -a + D / 2]), facing: [f.facing[2], f.facing[1], -f.facing[0]] })
  const over = cover(W - 0.008, len, 0.155, 0.04)
  for (const y of [LOW, HIGH]) for (const f of [...board([[-W + 0.025, 0], [W - 0.025, 0], [W - 0.025, len - 0.035], [-W + 0.025, len - 0.035]], 0, 0.125, { colour: '#e6e4de' }), ...over(0, 0.605, len + 0.03, c, 0.125), ...over(0.018, 0.42, 0.62, '#eceae4', 0.12), ...pillow([0, 0.21, 0.23], 0.3, 0.19, 0.065, 1.3, 0.03, '#f0eee9')]) out.push(turn(f, y))
  return out
}

/** A slim white track across the top of a window. It's centred, and hangs `size[1]` out from the wall. */
export function curtainRail(t: Thing): Facet[] {
  const [w, d] = t.size!, c = t.colour ?? '#eceae4'
  return [...box([-w / 2, -0.012, w / 2, 0.016], d - 0.012, d + 0.012, c), ...[-1, -0.33, 0.33, 1].flatMap((k) => box([k * (w / 2 - 0.05) - 0.012, -0.004, k * (w / 2 - 0.05) + 0.012, 0.022], 0, d - 0.012, c))]
}

/** Fitted wardrobes: `count` of them side by side, each with a pair of panelled doors. */
export function wardrobeFronts(t: Thing): Facet[] {
  const [w, h] = t.size!, n = t.count ?? 3, one = w / n, c = t.colour ?? '#ece9e1', edge = t.colour ? dim(c, 0.95) : '#e2dfd6', gapped = t.colour ? dim(c, 0.6) : '#8d8a82', out: Facet[] = []
  out.push(...box([-w / 2, 0, w / 2, 0.07], 0, 0.004, edge), ...box([-w / 2, h - 0.075, w / 2, h], 0, 0.03, edge), ...hull(0.045, 0.03, [-w / 2, h - 0.03, w / 2, h], [-w / 2, h - 0.045, w / 2, h], edge).slice(0, 5))
  for (let i = 0; i < n; i++) {
    const x0 = -w / 2 + i * one
    out.push(...box([x0, 0.07, x0 + 0.028, h - 0.075], 0, 0.016, edge), ...box([x0 + one - 0.028, 0.07, x0 + one, h - 0.075], 0, 0.016, edge))
    const dw = (one - 0.056 - 0.009) / 2
    for (const s of [0, 1]) {
      const a = x0 + 0.031 + s * (dw + 0.003), b = a + dw, y0 = 0.076, y1 = h - 0.081, m = 0.075, split = y0 + (y1 - y0) * 0.36
      out.push(...box([a - 0.002, y0 - 0.002, b + 0.002, y1 + 0.002], 0, 0.002, gapped).slice(4, 5))
      // Stiles and rails, with two sunk panels
      const T = 0.022, bars: Rect[] = [[a, y0, a + m, y1], [b - m, y0, b, y1], [a + m, y0, b - m, y0 + m * 1.2], [a + m, y1 - m, b - m, y1], [a + m, split, b - m, split + m]]
      for (const r of bars) out.push(...box(r, 0.004, T, c).slice(0, 5))
      for (const [p, q] of [[y0 + m * 1.2, split], [split + m, y1 - m]]) {
        const i0: Rect = [a + m, p, b - m, q], i1: Rect = [a + m + 0.012, p + 0.012, b - m - 0.012, q - 0.012], i2: Rect = [a + m + 0.045, p + 0.045, b - m - 0.045, q - 0.045]
        const ring = (r: Rect, z: number): V3[] => [[r[0], r[1], z], [r[2], r[1], z], [r[2], r[3], z], [r[0], r[3], z]], f0 = ring(i0, T), f1 = ring(i1, T - 0.012), f2 = ring(i2, T - 0.003)
        for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; out.push(face([f0[k], f0[j], f1[j], f1[k]], { colour: edge }), face([f1[k], f1[j], f2[j], f2[k]], { colour: c })) }
        out.push(face(f2, { colour: c }))
      }
      const kx = s ? a + 0.036 : b - 0.036, ky = 1.02
      out.push(...turned([kx, ky, T], [kx, ky, T + 0.032], [[0, 0.007], [0.4, 0.006], [0.6, 0.014], [0.85, 0.015], [1, 0.008]], { colour: '#b1914c' }, 10))
    }
  }
  return out
}

/**
 * A board of coat hooks with coats on it. `size[0]` is how long the board is; `count` picks which coats.
 * It's hung with the board at y = 0, and the coats hang down from there.
 */
export function coatHooks(t: Thing): Facet[] {
  const w = t.size![0], n = 5, out: Facet[] = [...block([-w / 2, -0.045, w / 2, 0.045], 0, 0.018, { finish: 'pine', grain: { across: true } })], BRASS: Look = { colour: '#b1914c' }
  const x = (i: number) => -w / 2 + ((i + 0.5) / n) * w
  for (let i = 0; i < n; i++) out.push(...turned([x(i), 0.01, 0.018], [x(i), 0.018, 0.075], [[0, 0.007], [1, 0.005]], BRASS, 6), ...turned([x(i), 0.018, 0.075], [x(i), 0.045, 0.085], [[0, 0.006], [1, 0.009]], BRASS, 6))
  // [which hook, how long, how wide, how thick, colour, hood?]
  const sets: [number, number, number, number, string, boolean][][] = [
    [[0, 1.06, 0.36, 0.17, '#2b3040', false], [1, 0.74, 0.34, 0.2, '#7a2530', true], [3, 1.12, 0.38, 0.16, '#8a7355', false], [4, 0.6, 0.3, 0.19, '#2f5a46', true]],
    [[0, 0.56, 0.3, 0.2, '#c3a02e', true], [1, 1.0, 0.36, 0.16, '#26262a', false], [2, 0.78, 0.35, 0.19, '#35548c', true], [4, 1.08, 0.37, 0.16, '#5b4a3c', false]],
  ]
  for (const [hook, long, wide, deep, colour, hood] of sets[(t.count ?? 0) % 2]) {
    const cx = x(hook), N = 12, dark = dim(colour, 0.82), seed = hook * 1.7 + long * 5
    // Down from the loop: narrow, out to the shoulders, then folds that deepen to the hem
    const rows: [number, number, number][] = [[0.03, 0.1, 0.35], [-0.03, 0.24, 0.6], [-0.1, 0.72, 0.85], [-0.2, 0.9, 1], [-0.45 * long, 0.88, 1], [-0.75 * long, 0.94, 0.95], [-long, 1, 0.9]]
    const at = (i: number, k: number): V3 => { const [y, a, b] = rows[k], q = (i / N) * 2 * Math.PI, fold = 1 + (k > 2 ? 0.13 * (k - 2) * 0.35 : 0) * Math.sin(q * 5 + seed + k * 0.3); return [cx + Math.cos(q) * (wide / 2) * a * fold * 0.82, y + (k === rows.length - 1 ? 0.012 * Math.sin(q * 3 + seed) : 0), 0.024 + (deep / 2) * (1 + Math.sin(q) * b * (Math.sin(q) < 0 ? 0.98 : fold))] }
    for (let k = 0; k + 1 < rows.length; k++) for (let i = 0; i < N; i++) { const p = [at(i, k), at(i + 1, k), at(i + 1, k + 1), at(i, k + 1)], m = p.reduce((q, v) => add(q, v, 0.25), [0, 0, 0] as V3); out.push({ points: p, facing: [m[0] - cx, 0.02, m[2] - 0.024 - deep / 2], colour, split: true }) }
    out.push({ points: Array.from({ length: N }, (_, i) => at(i, rows.length - 1)), facing: [0, -1, 0], colour: dark, split: false })
    // Sleeves, and the hood hanging behind the collar
    for (const s of [-1, 1]) { const a: V3 = [cx + s * wide * 0.33, -0.12, 0.024 + deep * 0.55], b: V3 = [cx + s * wide * 0.41, -0.12 - long * 0.5, 0.024 + deep * 0.72]; out.push(...turned(a, b, [[0, 0.05], [0.12, 0.056], [0.6, 0.05], [0.94, 0.042], [1, 0.044]], { colour: dark }, 8)) }
    if (hood) out.push(...turned([cx, 0.0, 0.03 + deep * 0.75], [cx, -0.2, 0.05 + deep * 0.95], [[0, 0.05], [0.3, 0.085], [0.7, 0.07], [1, 0.02]], { colour: dark }, 9))
    // The zip or the buttons
    out.push(...block([cx - 0.006, -long + 0.03, cx + 0.006, -0.12], 0.024 + deep * 0.96, 0.024 + deep * 1.02, { colour: dim(colour, 0.55) }))
  }
  return out
}

// --- the computer ------------------------------------------------------------------
const BEECH: Look = { finish: 'beech' }, BEIGE = '#d6cfba', SHADE = '#c4bca6', DARK = '#8d8877'
const DESK = { w: 0.94, top: 0.745, part: 0.2 }
/** Follows the front of the desk: bowed, with round corners. */
const bow = (w: number, back: number, deep: number, swell: number, r: number): [number, number][] => {
  const n = 12, x = w / 2, pts: [number, number][] = [[-x, back]], z = (u: number) => deep + swell * Math.cos((u / x) * (Math.PI / 2))
  for (let i = 0; i <= n; i++) { const u = -x + (i / n) * w, e = x - Math.abs(u), k = e < r ? 1 - Math.sqrt(1 - ((r - e) / r) ** 2) : 0; pts.push([u, z(u) - k * r]) }
  pts.push([x, back]); return pts
}
/**
 * The computer desk: bowed and round-cornered, a shelf over the monitor, a slot on the right for the tower.
 * On it, a big boxy monitor with its speakers built in. The keyboard's on its own shelf (`keyboardShelf`).
 */
export function computerDesk(): Facet[] {
  const { w, top, part } = DESK, x = w / 2, out: Facet[] = [], T = 0.018, side = (cx: number, y0: number, y1: number, prof: (y: number) => number, look = BEECH) => {
    const ys = Array.from({ length: 9 }, (_, i) => y0 + ((y1 - y0) * i) / 8), o: [number, number][] = [[0.004, y1], [0.004, y0], ...ys.map((y): [number, number] => [prof(y), y])]
    return slab(o, cx - T / 2, cx + T / 2, look).map((f): Facet => ({ ...f, points: f.points.map(([a, b, c]): V3 => [c, b, a]), facing: [f.facing[2], f.facing[1], f.facing[0]] }))
  }
  out.push(...board(bow(w, 0.004, 0.5, 0.075, 0.09), top - 0.024, top, { ...BEECH, grain: { across: true } }))
  // The sides sweep in towards the floor and out again at the foot
  const leg = (y: number) => 0.44 - 0.11 * Math.sin((y / (top - 0.024)) * Math.PI)
  for (const cx of [-x + 0.02, x - 0.02]) out.push(...side(cx, 0, top - 0.024, leg))
  out.push(...side(part, 0.06, top - 0.024, (y) => leg(y) - 0.02), ...block([-x + 0.03, 0.24, x - 0.03, top - 0.024], 0.004, 0.018, BEECH))
  out.push(...board([[part, 0.01], [x - 0.02, 0.01], [x - 0.02, 0.4], [part, 0.4]], 0.06, 0.078, { ...BEECH, grain: { across: true } }))
  // The shelf above, on two curved uprights
  const up = (y: number) => 0.27 - 0.09 * Math.sin(((y - top) / 0.5) * Math.PI)
  for (const cx of [-x + 0.03, x - 0.03]) out.push(...side(cx, top, top + 0.5, up))
  out.push(...board(bow(w, 0.004, 0.23, 0.05, 0.1), top + 0.5, top + 0.52, { ...BEECH, grain: { across: true } }), ...block([-x + 0.03, top + 0.36, x - 0.03, top + 0.5], 0.004, 0.018, { ...BEECH, grain: { across: true } }))
  // The monitor: a deep back, a chunky face, a speaker down each side
  const my = top + 0.052, mz = 0.4, M = 0.235, MH = 0.385, pane = (r: Rect, z0: number, z1: number, colour: string) => out.push(...box(r, z0, z1, colour).slice(0, 5))
  out.push(...turned([0, top, mz - 0.16], [0, top + 0.03, mz - 0.16], [[0, 0.125], [0.5, 0.122], [1, 0.1]], { colour: SHADE }, 18), ...turned([0, top + 0.03, mz - 0.16], [0, my, mz - 0.16], [[0, 0.06], [1, 0.08]], { colour: DARK }, 12))
  const shell = (z0: number, z1: number, a: Rect, b: Rect, colour: string, ends = false) => out.push(...hull(z0, z1, a, b, colour, ends))
  shell(mz, mz - 0.012, [-M + 0.01, my + 0.01, M - 0.01, my + MH - 0.01], [-M, my, M, my + MH], BEIGE); shell(mz - 0.012, mz - 0.1, [-M, my, M, my + MH], [-M, my, M, my + MH], BEIGE)
  shell(mz - 0.1, mz - 0.33, [-M + 0.02, my + 0.015, M - 0.02, my + MH - 0.012], [-0.15, my + 0.05, 0.15, my + MH - 0.09], SHADE); shell(mz - 0.33, mz - 0.38, [-0.15, my + 0.05, 0.15, my + MH - 0.09], [-0.12, my + 0.08, 0.12, my + MH - 0.13], SHADE, true)
  for (const s of [-1, 1]) out.push(...block([s > 0 ? M - 0.02 : -M, my, s > 0 ? M : -M + 0.02, my + MH], mz - 0.1, mz - 0.099, { colour: SHADE }).slice(5, 6))
  // Its face, with a hole for the glass
  const sx = 0.166, s0 = my + 0.075, s1 = my + MH - 0.032, F = mz, IN = M - 0.01, lo = my + 0.01, hi = my + MH - 0.01, front = (r: Rect) => out.push(face([[r[0], r[1], F], [r[2], r[1], F], [r[2], r[3], F], [r[0], r[3], F]], { colour: BEIGE }))
  front([-IN, lo, IN, s0]); front([-IN, s1, IN, hi]); front([-IN, s0, -sx, s1]); front([sx, s0, IN, s1])
  const o: V3[] = [[-sx, s0, F], [sx, s0, F], [sx, s1, F], [-sx, s1, F]], g: V3[] = [[-sx + 0.014, s0 + 0.013, F - 0.016], [sx - 0.014, s0 + 0.013, F - 0.016], [sx - 0.014, s1 - 0.013, F - 0.016], [-sx + 0.014, s1 - 0.013, F - 0.016]]
  for (let k = 0; k < 4; k++) { const j = (k + 1) % 4; out.push(face([o[k], o[j], g[j], g[k]], { colour: SHADE })) }
  out.push(face(g, { finish: 'desktop' }))
  for (const s of [-1, 1]) for (let i = 0; i < 17; i++) { const y = s0 + 0.012 + i * 0.0145; pane([s * 0.196 - 0.017, y, s * 0.196 + 0.017, y + 0.0062], F, F + 0.0012, DARK) }
  for (let i = 0; i < 4; i++) pane([-0.045 + i * 0.021, my + 0.034, -0.031 + i * 0.021, my + 0.041], F, F + 0.004, SHADE)
  out.push(...turned([0.075, my + 0.038, F], [0.075, my + 0.038, F + 0.008], [[0, 0.011], [1, 0.01]], { colour: SHADE }, 12), ...box([0.101, my + 0.036, 0.107, my + 0.04], F, F + 0.002, '#3f7a3a').slice(0, 5).map((f): Facet => ({ ...f, glow: ['#5dff6a', 0.8] })))
  // The tower, in its slot
  const tx = (part + x - 0.02) / 2 - 0.0, ty = 0.078, tw = 0.092, th = 0.42, tz = 0.4
  out.push(...box([tx - tw, ty, tx + tw, ty + th], 0.03, tz - 0.02, SHADE), ...hull(tz, tz - 0.02, [tx - tw + 0.006, ty + 0.006, tx + tw - 0.006, ty + th - 0.006], [tx - tw, ty, tx + tw, ty + th], BEIGE).slice(0, 5))
  const bay = (y: number, h: number) => pane([tx - tw + 0.014, ty + y, tx + tw - 0.014, ty + y + h], tz, tz + 0.003, SHADE)
  bay(0.355, 0.042); bay(0.307, 0.042); bay(0.268, 0.03); pane([tx - 0.06, ty + 0.383, tx + 0.06, ty + 0.386], tz + 0.003, tz + 0.0036, DARK); pane([tx + 0.045, ty + 0.362, tx + 0.062, ty + 0.368], tz + 0.003, tz + 0.006, DARK)
  pane([tx - 0.045, ty + 0.281, tx + 0.045, ty + 0.2855], tz + 0.003, tz + 0.0036, '#3a3830'); pane([tx + 0.032, ty + 0.271, tx + 0.046, ty + 0.278], tz + 0.003, tz + 0.006, SHADE)
  out.push(...turned([tx, ty + 0.215, tz], [tx, ty + 0.215, tz + 0.007], [[0, 0.015], [1, 0.013]], { colour: SHADE }, 14))
  for (const [k, c1] of [[-1, '#5dff6a'], [1, '#ffb13d']] as const) out.push(...box([tx + k * 0.03 - 0.004, ty + 0.213, tx + k * 0.03 + 0.004, ty + 0.217], tz, tz + 0.002, '#5a6a4a').slice(0, 5).map((f): Facet => ({ ...f, glow: [c1, 0.7] })))
  for (let i = 0; i < 9; i++) pane([tx - 0.055, ty + 0.03 + i * 0.013, tx + 0.055, ty + 0.035 + i * 0.013], tz, tz + 0.0008, DARK)
  return out
}
/** The shelf under the desk that slides out, with the keyboard and mouse on it. */
export function keyboardShelf(): Facet[] {
  const { w, top, part } = DESK, x0 = -w / 2 + 0.034, x1 = part - 0.014, y = top - 0.115, out: Facet[] = [], z1 = 0.4
  out.push(...board([[x0, 0.06], [x1, 0.06], [x1, z1 - 0.02], [x1 - 0.02, z1], [x0 + 0.02, z1], [x0, z1 - 0.02]], y - 0.016, y, { ...BEECH, grain: { across: true } }))
  for (const x of [x0 - 0.006, x1 - 0.002]) out.push(...box([x, y - 0.012, x + 0.008, y + 0.012], 0.06, z1 - 0.03, '#7d8084'))
  // The keyboard: wedge-shaped, in blocks of keys
  const k0 = x0 + 0.03, kw = 0.42, zf = z1 - 0.03, zb = zf - 0.155, h = (z: number) => y + 0.014 + ((zf - z) / 0.155) * 0.016
  const wedge: V3[] = [[k0, h(zf), zf], [k0 + kw, h(zf), zf], [k0 + kw, h(zb), zb], [k0, h(zb), zb]], low = wedge.map(([x, , z]): V3 => [x, y + 0.001, z])
  out.push(face(wedge, { colour: BEIGE })); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; out.push(face([low[i], low[j], wedge[j], wedge[i]], { colour: SHADE })) }
  const keys = (a: number, b: number, za: number, zc: number, across: number, down: number, colour = '#e4dfcf') => { for (let r = 0; r < down; r++) for (let q = 0; q < across; q++) {
    const g = 0.0018, u0 = k0 + a + ((b - a) * q) / across + g, u1 = k0 + a + ((b - a) * (q + 1)) / across - g, v0 = zb + za + ((zc - za) * r) / down + g, v1 = zb + za + ((zc - za) * (r + 1)) / down - g, H = 0.007, c = 0.002
    const t: V3[] = [[u0 + c, h(v1) + H, v1 - c], [u1 - c, h(v1) + H, v1 - c], [u1 - c, h(v0) + H, v0 + c], [u0 + c, h(v0) + H, v0 + c]], b2: V3[] = [[u0, h(v1), v1], [u1, h(v1), v1], [u1, h(v0), v0], [u0, h(v0), v0]]
    out.push(face(t, { colour })); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; out.push(face([b2[i], b2[j], t[j], t[i]], { colour: DARK })) }
  } }
  keys(0.012, 0.27, 0.012, 0.024, 12, 1, '#cfc8b4'); keys(0.012, 0.27, 0.034, 0.106, 14, 4); keys(0.012, 0.07, 0.106, 0.124, 3, 1, '#cfc8b4'); keys(0.07, 0.205, 0.106, 0.124, 1, 1); keys(0.205, 0.27, 0.106, 0.124, 3, 1, '#cfc8b4')
  keys(0.279, 0.325, 0.034, 0.07, 3, 2, '#cfc8b4'); keys(0.279, 0.325, 0.106, 0.124, 3, 1, '#cfc8b4'); keys(0.334, 0.408, 0.034, 0.124, 4, 5)
  // The mouse, on its mat
  const mx = x1 - 0.085, mz = zf - 0.075
  out.push(...box([mx - 0.075, y, mx + 0.07, y + 0.004], mz - 0.085, mz + 0.085, '#2d3552'))
  const n = 10, dome = (i: number, r: number, hh: number): V3 => { const a = (i / n) * 2 * Math.PI; return [mx + Math.cos(a) * 0.03 * r, y + 0.004 + hh, mz + Math.sin(a) * 0.052 * r] }, rings: [number, number][] = [[1, 0], [1, 0.012], [0.78, 0.026], [0.4, 0.033]]
  for (let r = 0; r + 1 < rings.length; r++) for (let i = 0; i < n; i++) out.push(face([dome(i + 1, ...rings[r]), dome(i, ...rings[r]), dome(i, ...rings[r + 1]), dome(i + 1, ...rings[r + 1])], { colour: BEIGE }))
  out.push(face(Array.from({ length: n }, (_, i) => dome(n - i, ...rings[3])), { colour: BEIGE }), ...box([mx - 0.0012, y + 0.02, mx + 0.0012, y + 0.0335], mz - 0.045, mz - 0.012, DARK))
  out.push(...both([[mx - 0.002, y + 0.012, mz - 0.05], [mx + 0.002, y + 0.012, mz - 0.05], [mx + 0.004, y + 0.006, 0.07], [mx, y + 0.006, 0.07]], { colour: SHADE }))
  return out
}

/** A plain typist's chair: a padded seat and back on five wheels. */
export function deskChair(t: Thing): Facet[] {
  const C: Look = { colour: t.colour ?? '#2a3047' }, B: Look = { colour: '#1d1d1f' }, out: Facet[] = [], N = 16
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * 2 * Math.PI + 0.3, d: V3 = [Math.cos(a), 0, Math.sin(a)], end: V3 = [d[0] * 0.26, 0.062, d[2] * 0.26]
    out.push(...turned([d[0] * 0.03, 0.1, d[2] * 0.03], end, [[0, 0.024], [1, 0.014]], B, 5)); const s: V3 = [-d[2], 0, d[0]]
    out.push(...turned(add([end[0], 0.027, end[2]], s, -0.022), add([end[0], 0.027, end[2]], s, 0.022), [[0, 0.02], [0.1, 0.027], [0.9, 0.027], [1, 0.02]], B, 10))
  }
  out.push(...turned([0, 0.08, 0], [0, 0.42, 0], [[0, 0.04], [0.3, 0.036], [0.31, 0.024], [1, 0.022]], B, 10), ...box([-0.1, 0.41, 0.1, 0.432], -0.12, 0.1, '#1d1d1f'))
  // Seat and back: rounded pads
  const pad = (at: (u: number, v: number, k: number) => V3) => { const rings: [number, number][] = [[0.9, 0], [1, 0.3], [1, 0.62], [0.9, 0.9], [0.55, 1]], p = (i: number, [r, k]: [number, number]) => { const a = (i / N) * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), q = r / (Math.abs(c) ** 5 + Math.abs(s) ** 5) ** 0.2; return at(c * q, s * q, k) }
    const mid = at(0, 0, 0.5); const push = (q: V3[]) => { const f = face(q, C), m = q.reduce((a, b) => add(a, b, 1 / q.length), [0, 0, 0] as V3), away = unit(add(m, mid, -1)); out.push(f.facing[0] * away[0] + f.facing[1] * away[1] + f.facing[2] * away[2] > 0 ? f : face([...q].reverse(), C)) }
    for (let r = 0; r + 1 < rings.length; r++) for (let i = 0; i < N; i++) push([p(i, rings[r]), p(i + 1, rings[r]), p(i + 1, rings[r + 1]), p(i, rings[r + 1])])
    push(Array.from({ length: N }, (_, i) => p(i, rings[0]))); push(Array.from({ length: N }, (_, i) => p(i, rings[4]))) }
  pad((u, v, k) => [u * 0.215, 0.43 + k * 0.07 - Math.max(0, v) ** 3 * 0.02, 0.01 + v * 0.205])
  pad((u, v, k) => [u * 0.19, 0.79 + v * 0.13, -0.215 - u * u * -0.03 - v * 0.02 + k * 0.05])
  out.push(...turned([0, 0.42, -0.1], [0, 0.44, -0.235], [[0, 0.014], [1, 0.014]], B, 6), ...turned([0, 0.43, -0.235], [0, 0.8, -0.225], [[0, 0.016], [1, 0.014]], B, 6))
  return out
}

const PINE: Look = { finish: 'pine' }, LONG: Look = { finish: 'pine', grain: { across: true } }
/** A length of pine, with the grain along it whichever way it lies. */
const plank = (r: Rect, z0: number, z1: number, shift = 0): Facet[] => {
  const w = r[2] - r[0], h = r[3] - r[1], d = Math.abs(z1 - z0)
  return box(r, Math.min(z0, z1), Math.max(z0, z1), '#fff').map((f) => {
    const n = f.facing, [u, v] = Math.abs(n[2]) > 0.5 ? [w, h] : Math.abs(n[1]) > 0.5 ? [w, d] : [d, h] // how far it runs across and up each face
    return { ...f, colour: undefined, finish: 'pine', grain: { across: u > v, shift: shift + r[0] * 0.7 + r[1] * 1.3 } }
  })
}

/** A single bed in a pine frame: posts, rails and slats at each end. White bedding, unless it says. The headboard's at z = 0. */
export function pineBed(t: Thing): Facet[] {
  const W = (t.size?.[0] ?? 0.96) / 2, L = t.size?.[1] ?? 1.98, P = 0.055, out: Facet[] = [], c = SPREAD(t, '#f3f2ee')
  for (const [z, high] of [[0, 0.92], [L - P, 0.56]] as const) {
    for (const s of [-1, 1]) out.push(...plank([s > 0 ? W - P : -W, 0, s > 0 ? W : -W + P, high], z, z + P, s * 0.2), ...turned([s * (W - P / 2), high, z + P / 2], [s * (W - P / 2), high + 0.05, z + P / 2], [[0, 0.02], [0.3, 0.018], [0.55, 0.03], [0.85, 0.026], [1, 0.004]], PINE, 10))
    out.push(...plank([-W + P, high - 0.12, W - P, high - 0.03], z + 0.012, z + 0.042), ...plank([-W + P, 0.3, W - P, 0.39], z + 0.012, z + 0.042, 0.4))
    for (let i = 0; i < 7; i++) { const x = -W + P + ((i + 0.5) / 7) * 2 * (W - P); out.push(...plank([x - 0.017, 0.39, x + 0.017, high - 0.12], z + 0.018, z + 0.036)) }
  }
  for (const s of [-1, 1]) out.push(...plank([s > 0 ? W - 0.03 : -W, 0.2, s > 0 ? W : -W + 0.03, 0.34], P, L - P, s * 0.3))
  out.push(...board([[-W + 0.03, P], [W - 0.03, P], [W - 0.03, L - P], [-W + 0.03, L - P]], 0.27, 0.3, PINE), ...board([[-W + 0.05, 0.07], [W - 0.05, 0.07], [W - 0.05, L - 0.13], [-W + 0.05, L - 0.13]], 0.3, 0.46, { colour: '#ecebe7' }))
  const over = cover(W - 0.032, L - 0.095, 0.495, 0.045)
  return [...out, ...over(0, 0.645, L + 0.02, c, 0.13), ...over(0.022, 0.44, 0.66, '#f4f3ef', 0.115), ...pillow([0, 0.585, 0.26], 0.32, 0.2, 0.075, 1.15, 0.02, '#f5f4f0')]
}

const knob = (x: number, y: number, z: number): Facet[] => turned([x, y, z], [x, y, z + 0.034], [[0, 0.009], [0.35, 0.008], [0.6, 0.018], [0.85, 0.017], [1, 0.007]], PINE, 10)
/** A pine wardrobe with two panelled doors, a moulding round the top and a plinth. `size` is how wide and how high. */
export function pineWardrobe(t: Thing): Facet[] {
  const [w, h] = t.size!, x = w / 2, D = 0.54, out: Facet[] = [...plank([-x + 0.01, 0, x - 0.01, 0.09], 0.01, D - 0.012), ...plank([-x, 0.09, x, h - 0.06], 0.005, D - 0.02)]
  out.push(...hull(D + 0.012, 0, [-x - 0.012, h - 0.065, x + 0.012, h - 0.03], [-x - 0.012, h - 0.065, x + 0.012, h - 0.03], '#fff').map((f) => ({ ...f, colour: undefined, ...LONG })), ...hull(D + 0.03, 0, [-x - 0.03, h - 0.03, x + 0.03, h], [-x - 0.03, h - 0.03, x + 0.03, h], '#fff').map((f) => ({ ...f, colour: undefined, ...LONG })))
  for (const s of [-1, 1]) {
    const a = s < 0 ? -x + 0.02 : 0.002, b = s < 0 ? -0.002 : x - 0.02, y0 = 0.11, y1 = h - 0.08, m = 0.075, mid = y0 + (y1 - y0) * 0.34, z = D - 0.02
    out.push(...plank([a, y0, a + m, y1], z, D), ...plank([b - m, y0, b, y1], z, D, 0.3), ...plank([a + m, y0, b - m, y0 + m], z, D), ...plank([a + m, y1 - m, b - m, y1], z, D), ...plank([a + m, mid, b - m, mid + m], z, D))
    for (const [p, q] of [[y0 + m, mid], [mid + m, y1 - m]]) { const r: Rect = [a + m + 0.03, p + 0.03, b - m - 0.03, q - 0.03]; out.push(...plank([a + m, p, b - m, q], z - 0.001, z + 0.003, 0.6), ...hull(z + 0.013, z + 0.003, r, [r[0] - 0.02, r[1] - 0.02, r[2] + 0.02, r[3] + 0.02], '#fff').map((f) => ({ ...f, colour: undefined, ...PINE, grain: { shift: 0.6 + p } }))) }
    out.push(...knob(s < 0 ? b - 0.035 : a + 0.035, mid + 0.14, D))
  }
  return out
}
/** A wide pine chest with `count` long drawers, two knobs on each. */
export function chestOfDrawers(t: Thing): Facet[] {
  const [w, h] = t.size!, x = w / 2, D = 0.42, n = t.count ?? 3, out: Facet[] = [...plank([-x, 0.07, x, h - 0.025], 0.005, D - 0.016), ...plank([-x - 0.018, h - 0.025, x + 0.018, h], 0, D + 0.018)]
  // A plinth with a shallow arch cut out of it, so it stands on four feet
  for (const s of [-1, 1]) out.push(...plank([s < 0 ? -x : x - 0.11, 0, s < 0 ? -x + 0.11 : x, 0.07], 0.01, D - 0.004, s * 0.2))
  out.push(...plank([-x + 0.11, 0.04, x - 0.11, 0.07], D - 0.02, D - 0.004))
  const y0 = 0.085, high = (h - 0.04 - y0) / n
  for (let i = 0; i < n; i++) { const a = y0 + i * high, r: Rect = [-x + 0.028, a + 0.008, x - 0.028, a + high - 0.008]; out.push(...hull(D + 0.002, D - 0.016, [r[0] + 0.008, r[1] + 0.008, r[2] - 0.008, r[3] - 0.008], r, '#fff').map((f) => ({ ...f, colour: undefined, ...LONG, grain: { across: true, shift: i * 0.37 } }))); for (const s of [-1, 1]) out.push(...knob(s * x * 0.56, a + high / 2, D + 0.002)) }
  return out
}

/** The cards on the sheet: seven across, four down, A first. */
const SHEET = [7, 4]
/** Picture cards of the alphabet side by side on a wall: the letters in `text`, each one `size`. The bottom edge is at y = 0. */
export function letters(t: Thing): Facet[] {
  const [w, h] = t.size!, all = [...t.text!]
  return all.flatMap((l, i): Facet[] => {
    const k = l.charCodeAt(0) - 65, c = k % SHEET[0], r = Math.floor(k / SHEET[0]), x = (i - all.length / 2) * w
    const u = [c / SHEET[0], (c + 1) / SHEET[0]], v = [1 - (r + 1) / SHEET[1], 1 - r / SHEET[1]]
    return [{ points: [[x, 0, 0.002], [x + w, 0, 0.002], [x + w, h, 0.002], [x, h, 0.002]], facing: [0, 0, 1], finish: t.finish, print: [[u[0], v[0]], [u[1], v[0]], [u[1], v[1]], [u[0], v[1]]] }]
  })
}
