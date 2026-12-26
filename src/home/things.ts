import * as made from './furniture'
import * as garden from './garden'
import * as later from './period'
import type { Thing } from './types'

export type V3 = [number, number, number]
/** One flat surface of a thing, in its own space: x to its right, y up from what it stands on, z out of its front. */
export interface Facet { points: V3[]; facing: V3; colour?: string; finish?: string; /** For timber and cloth: see Face. */ grain?: { across?: boolean; shift?: number }; /** Use only this much of the picture, across (finishes that `fit`). */ print?: [number, number][]; crop?: [number, number]; /** Shines: see Face. */ glow?: [string, number]; lit?: [string, number]; /** Always in triangles, however flat it is (so a thing that moves is made of the same pieces before and after). */ split?: boolean }

/** A box with a different size front and back, which is most of what a television is. */
export function hull(z0: number, z1: number, a: [number, number, number, number], b: [number, number, number, number], colour: string, ends = true): Facet[] {
  const ring = ([x0, y0, x1, y1]: typeof a, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  const f = ring(a, z0), k = ring(b, z1), out: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
  const sides = out.map((facing, i): Facet => ({ points: [f[i], f[(i + 1) % 4], k[(i + 1) % 4], k[i]], facing, colour }))
  return ends ? [...sides, { points: f, facing: [0, 0, 1], colour }, { points: k, facing: [0, 0, -1], colour }] : sides
}

/** A 21-inch set (or `size` times that) from the middle of the nineties: black plastic, square shoulders, and a great deal of back. Switched off. */
function tv1990s(t: Thing): Facet[] {
  const CASE = '#2f2d2c', TRIM = '#232221', W = 0.265, H = 0.455, S = { x: 0.213, y0: 0.112, y1: 0.432 }
  const deep = -0.014
  const front: Facet[] = [
    // The face, around the screen
    { points: [[-W, 0.012, 0], [W, 0.012, 0], [W, S.y0, 0], [-W, S.y0, 0]], facing: [0, 0, 1], colour: TRIM },
    { points: [[-W, S.y1, 0], [W, S.y1, 0], [W, H, 0], [-W, H, 0]], facing: [0, 0, 1], colour: TRIM },
    { points: [[-W, S.y0, 0], [-S.x, S.y0, 0], [-S.x, S.y1, 0], [-W, S.y1, 0]], facing: [0, 0, 1], colour: TRIM },
    { points: [[S.x, S.y0, 0], [W, S.y0, 0], [W, S.y1, 0], [S.x, S.y1, 0]], facing: [0, 0, 1], colour: TRIM },
    // The slope down to the glass, and the glass
    { points: [[-S.x, S.y0, 0], [S.x, S.y0, 0], [S.x - 0.012, S.y0 + 0.01, deep], [-S.x + 0.012, S.y0 + 0.01, deep]], facing: [0, 1, 1], colour: CASE },
    { points: [[-S.x, S.y1, 0], [S.x, S.y1, 0], [S.x - 0.012, S.y1 - 0.01, deep], [-S.x + 0.012, S.y1 - 0.01, deep]], facing: [0, -1, 1], colour: CASE },
    { points: [[-S.x, S.y0, 0], [-S.x, S.y1, 0], [-S.x + 0.012, S.y1 - 0.01, deep], [-S.x + 0.012, S.y0 + 0.01, deep]], facing: [1, 0, 1], colour: CASE },
    { points: [[S.x, S.y0, 0], [S.x, S.y1, 0], [S.x - 0.012, S.y1 - 0.01, deep], [S.x - 0.012, S.y0 + 0.01, deep]], facing: [-1, 0, 1], colour: CASE },
    { points: [[-S.x + 0.012, S.y0 + 0.01, deep], [S.x - 0.012, S.y0 + 0.01, deep], [S.x - 0.012, S.y1 - 0.01, deep], [-S.x + 0.012, S.y1 - 0.01, deep]], facing: [0, 0, 1], finish: 'crt' },
  ]
  const bump = (x0: number, y0: number, x1: number, y1: number, out: number, colour: string) => hull(out, 0, [x0, y0, x1, y1], [x0, y0, x1, y1], colour).slice(0, 5)
  // Speaker slots either side, a row of buttons, the standby light
  const slots = [-1, 1].flatMap((side) => Array.from({ length: 5 }, (_, i) => bump(side * 0.235 - 0.02, 0.034 + i * 0.013, side * 0.235 + 0.02, 0.039 + i * 0.013, 0.003, '#454240'))).flat()
  const buttons = Array.from({ length: 5 }, (_, i) => bump(0.02 + i * 0.026, 0.052, 0.038 + i * 0.026, 0.06, 0.004, '#56524e')).flat()
  const k = t.size?.[0] ?? 1
  return [
    ...front, ...hull(0, -0.15, [-W, 0.012, W, H], [-W, 0.012, W, H], CASE, false),
    ...hull(-0.15, -0.4, [-W, 0.012, W, H], [-0.17, 0.03, 0.17, 0.36], CASE),
    ...hull(-0.4, -0.45, [-0.11, 0.06, 0.11, 0.26], [-0.09, 0.07, 0.09, 0.24], TRIM),
    ...hull(-0.02, -0.34, [-0.2, 0, 0.2, 0.012], [-0.15, 0, 0.15, 0.012], TRIM),
    ...slots, ...buttons, ...bump(-0.155, 0.05, -0.105, 0.064, 0.005, '#4a4643'), ...bump(-0.085, 0.054, -0.079, 0.06, 0.003, '#8c2f26'),
  ].map((f): Facet => ({ ...f, points: f.points.map(([x, y, z]): V3 => [x * k, y * k, z * k]) }))
}

export type Rect = [number, number, number, number]
export const box = (r: Rect, z0: number, z1: number, colour: string, finish?: string): Facet[] => hull(z1, z0, r, r, colour).map((f) => ({ ...f, finish }))

/** A gas fire of about 1980: a dark canopy, chrome on every edge, three bars. The bottom one's lit. */
function gasFire(): Facet[] {
  const CHROME = '#c3c6c8', BLACK = '#1f1b1a', hot = (r: Rect, z0: number, z1: number, colour: string, glow: number) => box(r, z0, z1, '#5a4038').map((f): Facet => ({ ...f, glow: [colour, glow] }))
  return [
    ...box([-0.35, 0.05, 0.35, 0.72], 0, 0.1, BLACK),
    // The canopy leans back a little; vents and a badge
    ...hull(0.24, 0.1, [-0.32, 0.47, 0.32, 0.66], [-0.33, 0.47, 0.33, 0.71], '#33271f'),
    ...[0.622, 0.636].flatMap((y) => box([-0.17, y, 0.17, y + 0.004], 0.23, 0.244, CHROME)), ...box([-0.055, 0.545, 0.055, 0.562], 0.23, 0.2435, '#b7923f'),
    ...box([-0.335, 0.452, 0.335, 0.472], 0.1, 0.25, CHROME),
    // Behind the bars: pale clay, then the bars themselves
    ...[-0.18, -0.06, 0.06, 0.18].flatMap((x) => box([x - 0.052, 0.2, x + 0.052, 0.445], 0.1, 0.115, '#6b5a50')),
    ...hot([-0.235, 0.216, 0.235, 0.232], 0.14, 0.156, '#ff7a30', 1), ...hot([-0.235, 0.25, 0.235, 0.262], 0.14, 0.152, '#e8501c', 0.7),
    ...[0.31, 0.38].flatMap((y) => box([-0.235, y, 0.235, y + 0.012], 0.14, 0.152, '#8d8078')),
    ...[0.205, 0.275].flatMap((y) => box([-0.29, y, 0.29, y + 0.006], 0.222, 0.228, CHROME)),
    ...[-1, 1].flatMap((f) => [...box([f * 0.298 - 0.012, 0.19, f * 0.298 + 0.012, 0.452], 0.21, 0.234, CHROME), ...box([f * 0.252 - 0.006, 0.19, f * 0.252 + 0.006, 0.452], 0.2, 0.212, CHROME)]),
    ...box([-0.33, 0.045, 0.33, 0.19], 0.1, 0.235, '#241e1b'), ...box([-0.2, 0.09, 0.2, 0.096], 0.235, 0.238, '#4a423c'),
    ...[-1, 1].flatMap((f) => box([f * 0.29 - 0.022, 0, f * 0.29 + 0.022, 0.045], 0.17, 0.225, BLACK)),
  ]
}

const ring = (y: number, r0: number, r1: number, z: number, colour: string, n = 18): Facet[] => Array.from({ length: n }, (_, i) => {
  const at = (k: number, r: number): V3 => [Math.cos((k / n) * 2 * Math.PI) * r, y + Math.sin((k / n) * 2 * Math.PI) * r, z]
  return { points: r0 ? [at(i, r0), at(i, r1), at(i + 1, r1), at(i + 1, r0)] : [[0, y, z], at(i, r1), at(i + 1, r1)], facing: [0, 0, 1], colour }
})
/** Half of a big black stereo, with the tapes and CDs that always end up on top (none if `count` is 0). */
function speaker(t: Thing): Facet[] {
  const H = 0.44, out: Facet[] = [...box([-0.13, 0, 0.13, H], -0.26, 0, '#201f21')]
  for (const [y, r] of [[0.375, 0.027], [0.275, 0.05], [0.125, 0.088]]) out.push(...ring(y, 0, r * 0.82, 0.002, '#141416'), ...ring(y, r * 0.82, r, 0.004, '#4b4b50'))
  if (t.count === 0) return out
  const tape = ['#d8d4c8', '#2c2b2d', '#8d8a84', '#ece8dd', '#3b3a3c', '#a29c90', '#c23a35', '#5b5956', '#dcd6c6', '#77736c'], shake = (i: number) => (((i * 37) % 11) - 5) * 0.0011
  let y = H
  const cds = (n: number) => { for (let i = 0; i < n; i++, y += 0.0104) out.push(...box([-0.112 + shake(i + n), y, 0.03 + shake(i + n), y + 0.0098], -0.2, -0.076, i % 3 ? '#4a494b' : '#8f8d8a')) }
  cds(4)
  for (let i = 0; i < 10; i++, y += 0.0168) for (const k of [0, 1]) out.push(...box([-0.112 + k * 0.071 + shake(i + k * 5), y, -0.043 + k * 0.071 + shake(i + k * 5), y + 0.016], -0.19, -0.08, tape[(i * 3 + k * 7) % tape.length]))
  cds(5)
  return [...out, ...box([-0.1, y, -0.03, y + 0.105], -0.17, -0.166, '#e6e1d2')]
}
/** What didn't fit on top. */
const tapes = (): Facet[] => [...box([-0.16, 0, -0.06, 0.016], -0.03, 0.034, '#e7e2d6'), ...box([-0.146, 0.016, -0.074, 0.0165], -0.018, 0.022, '#c98f7c'), ...box([-0.035, 0, 0.03, 0.014], 0.0, 0.05, '#a8302f'), ...hull(0.0, -0.012, [0.04, 0, 0.17, 0.125], [0.04, 0, 0.17, 0.125], '#eeeade')]

/** The front of a small pine cupboard: a frame, a sunk panel, black hinges. */
function cabinetFront(t: Thing): Facet[] {
  const [w, h] = t.size!, x = w / 2, pine = (r: Rect, z: number, d = 0.012) => box(r, z - d, z, '#fff', 'pine')
  return [
    ...pine([-x, 0, x, h], 0.012), ...pine([-x + 0.045, 0.05, x - 0.03, h - 0.05], 0.03, 0.018),
    ...pine([-x + 0.045, 0.05, -x + 0.105, h - 0.05], 0.036, 0.006), ...pine([x - 0.09, 0.05, x - 0.03, h - 0.05], 0.036, 0.006), ...pine([-x + 0.105, h - 0.12, x - 0.09, h - 0.05], 0.036, 0.006), ...pine([-x + 0.105, 0.05, x - 0.09, 0.13], 0.036, 0.006),
    ...[0.14, h - 0.21].flatMap((y) => box([-x + 0.03, y, -x + 0.046, y + 0.07], 0.012, 0.04, '#241e1a')), ...box([x - 0.07, h / 2, x - 0.05, h / 2 + 0.02], 0.036, 0.055, '#5b3a1e'),
  ]
}

/** A picture frame, a mirror, or a panel of wallpaper: moulding round the edge, `finish` or `colour` inside. */
function framed(t: Thing, moulding: { wide: number; deep: number; gilt?: boolean; colour?: string; finish?: string }, inside: Pick<Facet, 'colour' | 'finish'>): Facet[] {
  const [w, h] = t.size!, x = w / 2, { wide: m, deep: d } = moulding, look = { colour: moulding.colour, finish: moulding.finish }
  const corners = (i: number, z: number): V3[] => [[-x + i, i, z], [x - i, i, z], [x - i, h - i, z], [-x + i, h - i, z]], away: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
  const between = (a: V3[], b: V3[], tilt: number, z: number): Facet[] => away.map((n, i) => ({ points: [a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]], facing: [n[0] * tilt, n[1] * tilt, z], ...look }))
  const gilt = moulding.gilt ? between(corners(m, 0.012), corners(m + 0.02, 0.006), -0.5, 1).map((f): Facet => ({ ...f, finish: undefined, colour: '#b99a5b' })) : []
  return [...gilt, ...between(corners(0, 0), corners(0, d * 0.7), 1, 0), ...between(corners(0, d * 0.7), corners(m * 0.35, d), 0.5, 1), ...between(corners(m * 0.35, d), corners(m, 0.006), -0.4, 1), { points: corners(m, 0.005), facing: [0, 0, 1], ...inside }]
}

/** Leaves that spring from a pot and arch over. */
export function leaves(n: number, long: number, rise: number, wide: number, colours: string[], seed: number, y0: number): Facet[] {
  let k = seed; const r = () => (k = (k * 16807) % 2147483647) / 2147483647, out: Facet[] = []
  for (let i = 0; i < n; i++) {
    const a = ((i + r() * 0.8) / n) * 2 * Math.PI * 5, l = long * (0.6 + r() * 0.5), up = rise * (0.6 + r() * 0.6), d: [number, number] = [Math.cos(a), Math.sin(a)], S = 4, colour = colours[i % colours.length]
    const at = (s: number, e: number): V3 => { const q = s / S, w = wide * (1 - q * q) * e; return [d[0] * l * q - d[1] * w, Math.max(y0 - 0.12, y0 + up * 4 * q * (1 - q) - l * 0.75 * q * q * q), d[1] * l * q + d[0] * w] }
    for (let s = 0; s < S; s++) for (const f of [1, -1]) out.push({ points: [at(s, -1), at(s, 1), at(s + 1, 1), at(s + 1, -1)], facing: [0, f, 0.001], colour })
  }
  return out
}
export const pot = (r: number, h: number, colour: string, n = 10): Facet[] => {
  const at = (i: number, k: number, y: number): V3 => [Math.cos((i / n) * 2 * Math.PI) * k, y, Math.sin((i / n) * 2 * Math.PI) * k]
  return [...Array.from({ length: n }, (_, i): Facet => ({ points: [at(i, r * 0.75, 0), at(i + 1, r * 0.75, 0), at(i + 1, r, h), at(i, r, h)], facing: [...at(i + 0.5, 1, 0)] as V3, colour })), { points: Array.from({ length: n }, (_, i) => at(i, r, h - 0.004)), facing: [0, 1, 0], colour: '#3a2c22' }]
}

/** A plain fabric shade on a flex. It hangs down from where it's put. */
function pendant(): Facet[] {
  const n = 14, top = -0.27, low = -0.45, at = (i: number, r: number, y: number): V3 => [Math.cos((i / n) * 2 * Math.PI) * r, y, Math.sin((i / n) * 2 * Math.PI) * r], out: Facet[] = []
  for (let i = 0; i < n; i++) { const m = at(i + 0.5, 1, 0); for (const f of [1, -1]) out.push({ points: [at(i, 0.17, low), at(i + 1, 0.17, low), at(i + 1, 0.1, top), at(i, 0.1, top)], facing: [m[0] * f, 0.2 * f, m[2] * f], colour: '#efe6d2', lit: f > 0 ? ['#ffce8c', 0.82] : ['#ffe3b4', 1] }) }
  const bulb = box([-0.028, -0.4, 0.028, -0.32], -0.028, 0.028, '#f4f0e6').map((f): Facet => ({ ...f, lit: ['#fff0d0', 1.2] }))
  return [...out, ...bulb, ...box([-0.004, -0.32, 0.004, 0], -0.004, 0.004, '#d9d4c8'), ...box([-0.04, -0.025, 0.04, 0], -0.04, 0.04, '#e9e5da')]
}

/** A steel panel radiator with its pipes. */
function radiator(t: Thing): Facet[] {
  const [w, h] = t.size!, c = t.colour ?? '#efeeea', n = Math.round(w / 0.055), g = w / n
  return [
    ...box([-w / 2, 0.12, w / 2, 0.12 + h], 0.03, 0.062, c), ...Array.from({ length: n }, (_, i) => hull(0.074, 0.062, [-w / 2 + (i + 0.28) * g, 0.155, -w / 2 + (i + 0.72) * g, 0.085 + h], [-w / 2 + (i + 0.1) * g, 0.145, -w / 2 + (i + 0.9) * g, 0.095 + h], c).slice(0, 5)).flat(),
    ...[-1, 1].flatMap((f) => [...box([f * (w / 2 + 0.03) - 0.008, 0, f * (w / 2 + 0.03) + 0.008, 0.17], 0.036, 0.052, c), ...box([f * (w / 2 + 0.02) - 0.02, 0.15, f * (w / 2 + 0.02) + 0.02, 0.17], 0.034, 0.054, c)]),
  ]
}

export const THINGS: Record<Thing['kind'], (t: Thing) => Facet[]> = {
  'tv-1990s': tv1990s, 'gas-fire': gasFire, speaker, tapes, 'cabinet-front': cabinetFront, radiator, pendant,
  settee: made.settee, 'spindle-chair': made.spindleChair, curtain: made.curtain, 'curtain-pole': made.curtainPole, chandelier: made.chandelier, 'corner-shelf': made.cornerShelf, lamp: made.lamp,
  'umbrella-plant': made.umbrellaPlant, 'hanging-plant': made.hangingPlant, 'vase-of-lilies': made.vaseOfLilies, clock: made.clock, 'hi-fi': made.hiFi, 'cd-tower': made.cdTower, videos: made.videos,
  bookshelf: made.bookshelf, candlestick: made.candlestick, 'picket-fence': garden.picketFence, 'picket-gate': garden.picketGate, bush: garden.bush,
  'tv-1980s': later.tv1980s, 'trestle-table': later.trestleTable, 'double-bed': later.doubleBed, 'wardrobe-fronts': later.wardrobeFronts, 'computer-desk': later.computerDesk, 'keyboard-shelf': later.keyboardShelf, 'desk-chair': later.deskChair, 'single-bed': later.singleBed, 'bunk-bed': later.bunkBed, 'curtain-rail': later.curtainRail, 'coat-hooks': later.coatHooks, 'pine-bed': later.pineBed, 'pine-wardrobe': later.pineWardrobe, 'chest-of-drawers': later.chestOfDrawers, letters: later.letters,
  framed: (t) => framed(t, { wide: 0.045, deep: 0.022, colour: t.colour }, { finish: t.finish, colour: t.finish ? undefined : '#e9e2d0' }),
  // The glass is drawn by world/Mirror.tsx. This is what's behind it
  mirror: (t) => framed(t, { wide: MIRROR_FRAME - 0.02, deep: 0.035, gilt: true, finish: t.finish, colour: t.colour }, { colour: '#a9adae' }),
  'spider-plant': () => [...pot(0.075, 0.12, '#6d3f2c'), ...leaves(38, 0.33, 0.17, 0.0075, ['#5f7a45', '#7f9560', '#a9b487', '#4d6a3a'], 7, 0.12)],
  'pot-plant': () => [...pot(0.045, 0.06, '#3b2f2b'), ...leaves(26, 0.075, 0.075, 0.011, ['#3f5433', '#33472b', '#546b41'], 11, 0.06)],
  dish: () => [...pot(0.085, 0.035, '#4c4a4a', 14)],
}
export const MIRROR_FRAME = 0.095
