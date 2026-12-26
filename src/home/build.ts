import { ShapeUtils, Vector2 } from 'three'
import { THINGS } from './things'
import type { Block, Home, Leaf, Level, Opening, P2, Pane as Part, Room, Sure, Thing, Tone } from './types'

/**
 * Home file in, surfaces out.
 *
 * A room is its own inside faces, not a box with holes, so every bit of wall
 * belongs to a room. That's what will let one room change decor without
 * touching the next. Each flat surface also gets its own patch of the light
 * picture (the atlas), which tools/bake fills in.
 */
export type V3 = [number, number, number]
export type Layer = 'ground' | 'groundTop' | 'first' | 'firstTop' | 'roof' | 'out' | 'shut' | 'open' | 'rest' | 'moved'

export interface Face {
  layer: Layer
  room?: string
  part: string
  tone: Tone
  sure: Sure
  /** What it's made of, if it isn't bare plaster; or just a colour. */
  finish?: string
  colour?: string
  /** For timber: whether the grain runs across, and which part of the plank this is. */
  grain?: { across?: boolean; shift?: number }
  crop?: [number, number]
  /** Where the picture goes, when it has to follow cloth or be one card out of a sheet: across = a·s + b·t + c, up = d·s + e·t + f. */
  print?: number[]
  /** Shines by itself, whatever falls on it: colour and strength. `glow` always, `lit` when the lamps are on. */
  glow?: [string, number]
  lit?: [string, number]
  /** Only there in this era; or there in every era, but looking different `in` some. */
  era?: string
  in?: Record<string, { colour?: string; finish?: string }>
  o: V3; u: V3; v: V3; n: V3
  /** Flat outlines in the surface's own (u, v), anticlockwise. */
  polys: [number, number][][]
  /** Indoors gets a longer exposure, as an eye (or an estate agent) would. */
  inside: boolean
  box: [number, number, number, number]
  /** Its patch in the atlas: x, y, width, height in texels, without the border. */
  chart: [number, number, number, number]
}

/** A door leaf, twice over: every surface as it is shut, and the same surface standing open, each with its own light. */
export interface DoorLeaf {
  id: string; name: string; level: Level['id']
  shut: [from: number, to: number]; open: [from: number, to: number]
  /** The hinge, the way the shut leaf runs from it, and the way it doesn't open. */
  hinge: P2; along: P2; out: P2
  width: number; y: [number, number]
  /** Radians, fully open. */
  swing: number
  startsShut: boolean; outside: boolean
}

/** Something that can be moved, twice over, like a door: as it is, and as it'd be moved. Corner for corner the same. */
export interface Mover {
  id: string; name: string; use?: [string, string]; night: boolean;
  /** What it swings on, and how far round, if it's something like a gate. */
  hinge?: P2; swing: number; seconds: number; era?: string; layer: Block['layer']
  rest: [from: number, to: number]; moved: [from: number, to: number]
}

/** A pane of glass: four corners, anticlockwise from outside, and which way is out. */
export interface Pane { points: V3[]; out: V3; frosted: boolean; layer: Layer }

const EPS = 1e-4
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const area2 = (p: [number, number][]) => { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1] } return a / 2 }
/** Seen from above, with +z down: true if walking round it keeps the inside on the side `wall()` faces. */
const inward = (p: P2[]) => (area2(p) > 0 ? p : [...p].reverse())
const outward = (p: P2[]) => (area2(p) > 0 ? [...p].reverse() : p)

/** Keep the part of an outline where f ≥ 0 (f is linear). */
function clip(p: P2[], f: (q: P2) => number): P2[] {
  const out: P2[] = []
  p.forEach((a, i) => {
    const b = p[(i + 1) % p.length], fa = f(a), fb = f(b)
    if (fa >= 0) out.push(a)
    if ((fa > 0 && fb < 0) || (fa < 0 && fb > 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) }
  })
  return out.filter((q, i) => { const r = out[(i + 1) % out.length]; return Math.hypot(q[0] - r[0], q[1] - r[1]) > EPS })
}

/** A four-cornered piece that isn't quite flat (cloth, cushions), as two triangles that are. */
function planar(p: V3[]): V3[][] {
  if (p.length !== 4) return [p]
  const n = unit(cross(sub(p[1], p[0]), sub(p[2], p[0])))
  return Math.abs(dot(sub(p[3], p[0]), n)) < 2e-4 ? [p] : [[p[0], p[1], p[2]], [p[0], p[2], p[3]]]
}

const SLOPE_LINE = 2.3 // where the roof meets the wall upstairs, above the carpet
const SLOPE_PITCH = 0.72

export function buildHome(home: Home) {
  const faces: Face[] = []
  const doors: DoorLeaf[] = []
  const panes: Pane[] = []
  const movers: Mover[] = []
  const level = (id: Level['id']) => home.levels.find((l) => l.id === id)!

  /** Any flat outline in space, facing roughly `towards`. */
  function flat(pts: V3[], towards: V3, about: Omit<Face, 'o' | 'u' | 'v' | 'n' | 'polys' | 'box' | 'chart'>, exact = false) {
    let n: V3 = [0, 0, 0]
    pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])] })
    if (Math.hypot(...n) < 1e-7) return
    n = unit(n)
    if (dot(n, towards) < 0) { n = [-n[0], -n[1], -n[2]]; pts = [...pts].reverse() }
    // Along the ground where possible, so patches stay square to the building
    let u: V3 = Math.abs(n[1]) > 0.999 ? [1, 0, 0] : unit([n[2], 0, -n[0]])
    // Cloth is never quite level, and the smallest tilt would open a crack between one piece and the next
    if (exact && Math.abs(n[1]) > 0.999) u = unit([1 - n[0] * n[0], -n[0] * n[1], -n[0] * n[2]])
    const v = cross(n, u)
    push(pts[0], u, v, n, [pts.map((p) => { const d = sub(p, pts[0]); return [dot(d, u), dot(d, v)] })], about)
  }
  function push(o: V3, u: V3, v: V3, n: V3, polys: [number, number][][], about: Omit<Face, 'o' | 'u' | 'v' | 'n' | 'polys' | 'box' | 'chart'>) {
    polys = polys.filter((p) => Math.abs(area2(p)) > 1e-6)
    if (!polys.length) return
    const s = polys.flat()
    const box: Face['box'] = [Math.min(...s.map((p) => p[0])), Math.min(...s.map((p) => p[1])), Math.max(...s.map((p) => p[0])), Math.max(...s.map((p) => p[1]))]
    faces.push({ ...about, o, u, v, n, polys, box, chart: [0, 0, 0, 0] })
  }
  const level3 = (p: P2[], y: number): V3[] => p.map(([x, z]) => [x, y, z])

  /** A solid with an outline and two heights. `skip` leaves out sides nobody can see. */
  function prism(outline: P2[], y0: number, y1: number, about: Parameters<typeof flat>[2], skip: { top?: boolean; bottom?: boolean; sides?: number[] } = {}) {
    if (!skip.top) flat(level3(outline, y1), [0, 1, 0], about)
    if (!skip.bottom) flat(level3(outline, y0), [0, -1, 0], about)
    const away = area2(outline) > 0 ? 1 : -1
    outline.forEach((a, i) => {
      if (skip.sides?.includes(i)) return
      const b = outline[(i + 1) % outline.length]
      flat([[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], [(b[1] - a[1]) * away, 0, -(b[0] - a[0]) * away], about)
    })
  }
  /** A length of timber between two points. */
  function beam(a: V3, b: V3, w: number, h: number, about: Parameters<typeof flat>[2], ends = false) {
    const d = unit(sub(b, a))
    const side = Math.abs(d[1]) > 0.99 ? ([1, 0, 0] as V3) : unit(cross(d, [0, 1, 0]))
    const up = cross(side, d)
    const at = (p: V3, s: number, t: number): V3 => [p[0] + side[0] * s * w / 2 + up[0] * t * h / 2, p[1] + side[1] * s * w / 2 + up[1] * t * h / 2, p[2] + side[2] * s * w / 2 + up[2] * t * h / 2]
    const ring: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
    ring.forEach(([s, t], i) => {
      const [s2, t2] = ring[(i + 1) % 4]
      const ms = (s + s2) / 2, mt = (t + t2) / 2
      flat([at(a, s, t), at(b, s, t), at(b, s2, t2), at(a, s2, t2)], [side[0] * ms + up[0] * mt, side[1] * ms + up[1] * mt, side[2] * ms + up[2] * mt], about)
    })
    if (ends) { flat(ring.map(([s, t]) => at(a, s, t)), [-d[0], -d[1], -d[2]], about); flat(ring.map(([s, t]) => at(b, s, t)), d, about) }
  }

  // --- walls ---------------------------------------------------------------
  /** The openings along a stretch of wall, as distances from `a`. */
  function holes(a: P2, b: P2, y0: number, y1: number) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), d: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
    const found: { o: Opening; s0: number; s1: number }[] = []
    for (const o of home.openings) if (o.y[0] < y1 && o.y[1] > y0) for (const line of [o.near, o.far]) {
      const s = line.map((p) => { const w: P2 = [p[0] - a[0], p[1] - a[1]]; return [w[0] * d[0] + w[1] * d[1], Math.abs(w[0] * d[1] - w[1] * d[0])] })
      if (s[0][1] > 0.004 || s[1][1] > 0.004) continue
      const s0 = Math.max(0, Math.min(s[0][0], s[1][0])), s1 = Math.min(l, Math.max(s[0][0], s[1][0]))
      if (s1 - s0 > 0.005 && !found.some((f) => f.o === o)) found.push({ o, s0, s1 })
    }
    return { l, d, found: found.sort((p, q) => p.s0 - q.s0) }
  }
  /** One stretch of wall. It faces the left hand of someone at `a` looking at `b`, on a plan with +z down. */
  function wall(a: P2, b: P2, y0: number, y1: number | ((p: P2) => number), breaks: number[], about: Parameters<typeof flat>[2]) {
    const mid: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const { l, d, found } = holes(a, b, y0, typeof y1 === 'number' ? y1 : y1(mid))
    const topAt = (s: number) => (typeof y1 === 'number' ? y1 : y1([a[0] + d[0] * s, a[1] + d[1] * s]))
    const cuts = [0, l, ...breaks.filter((s) => s > EPS && s < l - EPS), ...found.flatMap((f) => [f.s0, f.s1])].sort((p, q) => p - q).filter((s, i, all) => !i || s - all[i - 1] > EPS)
    const polys: [number, number][][] = []
    for (let i = 0; i + 1 < cuts.length; i++) {
      const s0 = cuts[i], s1 = cuts[i + 1], m = (s0 + s1) / 2
      let spans: [number, number][] = [[y0, Infinity]]
      for (const { o } of found.filter((f) => f.s0 < m && f.s1 > m)) spans = spans.flatMap(([p, q]): [number, number][] => [[p, Math.min(q, o.y[0])], [Math.max(p, o.y[1]), q]]).filter(([p, q]) => q - p > 0.001)
      for (const [p, q] of spans) {
        const t0 = Math.min(q, topAt(s0 + EPS / 2)), t1 = Math.min(q, topAt(s1 - EPS / 2))
        if (t0 <= p + 0.001 && t1 <= p + 0.001) continue
        polys.push([[s0, p], [s1, p], [s1, Math.max(p, t1)], [s0, Math.max(p, t0)]])
      }
    }
    push([a[0], 0, a[1]], [d[0], 0, d[1]], [0, 1, 0], [-d[1], 0, d[0]], polys, about)
    return found
  }

  /** Runs of wall that carry straight on from one another, as one. */
  function joined(runs: { from: P2; to: P2; y0: number; y1: number; plain?: boolean }[]) {
    const out: typeof runs = []
    for (const r of runs) {
      const p = out[out.length - 1]
      const on = p && p.y0 === r.y0 && p.plain === r.plain && Math.hypot(p.to[0] - r.from[0], p.to[1] - r.from[1]) < EPS && Math.abs((p.to[0] - p.from[0]) * (r.to[1] - r.from[1]) - (p.to[1] - p.from[1]) * (r.to[0] - r.from[0])) < EPS
      if (on) out[out.length - 1] = { ...p, to: r.to, y1: Math.max(p.y1, r.y1) }
      else out.push({ ...r })
    }
    return out
  }

  // --- rooms -----------------------------------------------------------------
  /** The woodwork's paint in every era: like the walls', only one part of it. */
  const woodwork = (p: Room['paint'], part: 'trim' | 'rail') => ({ colour: p?.[part], in: p?.in && Object.values(p.in).some((q) => q[part] !== p[part]) ? Object.fromEntries(Object.entries(p.in).map(([e, q]) => [e, { colour: q[part] }])) : undefined })
  const depth = (s: NonNullable<Room['slopes']>[number]) => (p: P2) => (s.side === 'left' ? p[0] - s.line : s.side === 'back' ? p[1] - s.line : s.line - p[1])
  for (const room of home.rooms) {
    const L = level(room.level), top = room.ceiling ?? L.ceiling
    const sure = room.sure ?? 'plan'
    const about = { layer: L.id as Layer, room: room.id, sure, inside: true }
    const lid = { ...about, layer: `${L.id}Top` as Layer, sure: 'photo' as Sure, part: 'ceiling', tone: 'ceiling' as Tone }
    const outline = inward(room.outline)
    flat(level3(inward(room.floorOutline ?? outline), L.floor), [0, 1, 0], { ...about, part: 'floor', tone: 'floor', finish: room.carpet, sure: room.carpet ? 'photo' : about.sure })

    // The ceiling: flat in the middle, following the roof at the edges
    const slopes = room.slopes ?? []
    const run = (top - L.floor - SLOPE_LINE) / SLOPE_PITCH
    const height = (p: P2) => Math.min(top, ...slopes.map((s) => L.floor + SLOPE_LINE + depth(s)(p) * SLOPE_PITCH))
    let middle = inward(room.ceilingOutline ?? outline)
    slopes.forEach((s, i) => {
      const f = depth(s)
      let strip = clip(inward(room.ceilingOutline ?? outline), (p) => run - f(p))
      slopes.forEach((q, j) => { if (j !== i) strip = clip(strip, (p) => depth(q)(p) - f(p)) })
      if (strip.length > 2) flat(strip.map((p): V3 => [p[0], L.floor + SLOPE_LINE + f(p) * SLOPE_PITCH, p[1]]), [0, -1, 0], lid)
      middle = clip(middle, (p) => f(p) - run)
    })
    if (middle.length > 2) flat(level3(middle, top), [0, -1, 0], lid)

    const runs: NonNullable<Room['walls']> = room.walls ?? outline.map((a, i) => ({ from: a, to: outline[(i + 1) % outline.length], y0: L.floor, y1: top }))
    for (const w of runs) {
      const l = Math.hypot(w.to[0] - w.from[0], w.to[1] - w.from[1])
      const breaks = slopes.flatMap((s) => { const f = depth(s), f0 = f(w.from), f1 = f(w.to); return Math.abs(f1 - f0) < EPS ? [] : [((run - f0) / (f1 - f0)) * l] })
      const top = slopes.length ? (p: P2) => Math.min(w.y1, height(p)) : w.y1, near = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.01
      const own = room.coats?.find((c) => (near(c.from, w.from) && near(c.to, w.to)) || (near(c.from, w.to) && near(c.to, w.from))), coat = own ?? room.paint
      const how = { ...about, part: 'wall', tone: 'wall' as Tone, finish: coat?.finish, colour: coat?.colour, in: coat?.in, sure: coat?.sure === 'guess' ? 'guess' as Sure : sure }
      const rail = room.pictureRail && room.paint?.above && !own ? L.floor + room.pictureRail : 0
      if (rail && rail > w.y0 && rail < w.y1) {
        wall(w.from, w.to, w.y0, typeof top === 'number' ? rail : (p) => Math.min(rail, top(p)), breaks, how)
        wall(w.from, w.to, rail, top, breaks, { ...how, finish: undefined, colour: undefined, ...room.paint!.above })
      } else wall(w.from, w.to, w.y0, top, breaks, how)

    }

    // Trim goes on whole lengths of wall, even where the wall itself is in pieces
    for (const w of joined(runs)) {
      const l = Math.hypot(w.to[0] - w.from[0], w.to[1] - w.from[1]), d: P2 = [(w.to[0] - w.from[0]) / l, (w.to[1] - w.from[1]) / l]
      const { found } = holes(w.from, w.to, w.y0, w.y1)

      // Skirting and picture rail: thin strips proud of the wall, stopping at doors
      const n: P2 = [-d[1], d[0]]
      const strip = (y0: number, y1: number, out: number, under: boolean) => {
        if (w.y0 > y0 + 0.02 || w.y1 < y1) return
        let spans: [number, number][] = [[-out, l + out]]
        const cut = (p: number, q: number) => { spans = spans.flatMap(([a, b]): [number, number][] => [[a, Math.min(b, p)], [Math.max(a, q), b]]).filter(([a, b]) => b - a > 0.03) }
        for (const f of found) if (f.o.y[0] < y1 && f.o.y[1] + 0.07 > y0) cut(f.s0 - 0.07, f.s1 + 0.07)
        if (room.void) {
          const v = room.void, on = (s: number) => { const x = w.from[0] + d[0] * s, z = w.from[1] + d[1] * s; return x > v.x[0] - EPS && x < v.x[1] + EPS && z > v.z[0] - EPS && z < v.z[1] + EPS }
          if (!under) for (let i = 0; i < 40; i++) if (on((l * i) / 40) && on((l * (i + 1)) / 40)) cut((l * i) / 40 - 0.03, (l * (i + 1)) / 40)
        }
        for (const [s0, s1] of spans) {
          const at = (s: number, o: number): P2 => [w.from[0] + d[0] * s + n[0] * o, w.from[1] + d[1] * s + n[1] * o]
          const [a, b, c, e] = [at(s0, 0), at(s1, 0), at(s1, out), at(s0, out)]
          const t = { ...about, part: under ? 'picture rail' : 'skirting', tone: 'trim' as Tone, ...woodwork(room.paint, under ? 'rail' : 'trim') }
          flat([[e[0], y0, e[1]], [c[0], y0, c[1]], [c[0], y1, c[1]], [e[0], y1, e[1]]], [n[0], 0, n[1]], t)
          flat(level3([a, b, c, e], y1), [0, 1, 0], t)
          if (under) flat(level3([a, b, c, e], y0), [0, -1, 0], t)
        }
      }
      if (room.skirting) strip(L.floor, L.floor + 0.14, 0.018, false)
      if (room.pictureRail && !w.plain) strip(L.floor + room.pictureRail, L.floor + room.pictureRail + 0.045, 0.022, true)

      // Coving: one slope, mitred into its neighbours
      if (room.coving && w.y1 > top - 0.01) {
        const turn = (q: P2, first: boolean) => { const o = joined(runs).find((r) => r !== w && Math.hypot((first ? r.to : r.from)[0] - q[0], (first ? r.to : r.from)[1] - q[1]) < 0.01); if (!o) return 0; const e: P2 = first ? [q[0] - o.from[0], q[1] - o.from[1]] : [o.to[0] - q[0], o.to[1] - q[1]]; const k = Math.hypot(...e) || 1; return Math.sign((e[0] / k) * n[0] + (e[1] / k) * n[1]) * (first ? -1 : 1) }
        const c = room.coving, out = c * 0.9, a0 = turn(w.from, true) * out, a1 = turn(w.to, false) * out, at = (s: number, o: number): P2 => [w.from[0] + d[0] * s + n[0] * o, w.from[1] + d[1] * s + n[1] * o]
        const ring: [number, number][] = [[0, top - c], [out * 0.18, top - c * 0.96], [out * 0.42, top - c * 0.45], [out, top - c * 0.1], [out, top]]
        for (let i = 0; i + 1 < ring.length; i++) { const [[o, y], [o2, y2]] = [ring[i], ring[i + 1]], p = (s: number, q: number, h: number): V3 => { const g = at(s, q); return [g[0], h, g[1]] }, m = (q: number) => q / out
          flat([p(a0 * m(o), o, y), p(l - a1 * m(o), o, y), p(l - a1 * m(o2), o2, y2), p(a0 * m(o2), o2, y2)], [n[0], -0.8, n[1]], { ...about, part: 'coving', tone: 'ceiling' }) }
      }

      // Frames round doors and windows, on the room's side
      for (const { o, s0, s1 } of found) {
        if (o.id === 'bay' || room.id === 'bay') continue
        const W = 0.07, D = 0.02, t = { ...about, sure: o.sure, part: 'frame', tone: 'trim' as Tone, ...woodwork(room.paint, 'trim') }
        const at = (s: number, out: number): P2 => [w.from[0] + d[0] * s + n[0] * out, w.from[1] + d[1] * s + n[1] * out]
        const bar = (p: number, q: number, y0: number, y1: number, out = D) => {
          p = Math.max(p, 0.002); q = Math.min(q, l - 0.002)
          if (q - p > 0.004) prism([at(p, 0.001), at(q, 0.001), at(q, out), at(p, out)], y0, y1, t, { sides: [0], bottom: o.kind !== 'window' && y0 <= L.floor + 0.01 })
        }
        bar(s0 - W, s0, o.y[0], o.y[1]); bar(s1, s1 + W, o.y[0], o.y[1]); bar(s0 - W, s1 + W, o.y[1], o.y[1] + W)
        if (o.kind === 'window') bar(s0 - W - 0.03, s1 + W + 0.03, o.y[0] - 0.035, o.y[0], 0.05)
      }
    }
  }

  // --- the thickness of the walls at each opening, window frames, doors ------------
  for (const o of home.openings) {
    const L = level(o.level)
    const [p, q] = o.near, [p2, q2] = o.far
    const c: P2 = [(p[0] + q[0] + p2[0] + q2[0]) / 4, (p[1] + q[1] + p2[1] + q2[1]) / 4]
    const [y0, y1] = o.y
    const about = { layer: L.id as Layer, part: 'reveal', tone: 'trim' as Tone, sure: o.sure, inside: true, room: o.id }
    if (Math.hypot(p[0] - p2[0], p[1] - p2[1]) > 0.01) {
      for (const [a, b] of [[p, p2], [q, q2]]) flat([[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], [c[0] - a[0], 0, c[1] - a[1]], { ...about, ...o.lining })
      flat(level3([p, q, q2, p2], y1), [0, -1, 0], { ...about, ...o.lining })
      flat(level3([p, q, q2, p2], y0), [0, 1, 0], { ...about, tone: o.kind === 'window' || y0 > L.floor + 0.3 ? 'trim' : 'floor', finish: o.carpet, colour: o.carpet ? undefined : o.lining?.colour, in: o.carpet ? undefined : o.lining?.in })
    }
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), d: P2 = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]
    const out = unit([p2[0] + q2[0] - p[0] - q[0], 0, p2[1] + q2[1] - p[1] - q[1]])
    if (o.kind === 'window') {
      const T = 0.05, thick = Math.hypot(...[c[0] - (p[0] + q[0]) / 2, c[1] - (p[1] + q[1]) / 2]) * 2
      const at = (s: number, y: number, deep = 0): V3 => [p[0] + d[0] * s + out[0] * (thick * 0.7 + deep), y, p[1] + d[1] * s + out[2] * (thick * 0.7 + deep)]
      const f = { ...about, part: 'window', finish: undefined, colour: '#f3f4f3' }
      const post = (s: number, a: number, b: number, w = T, deep = 0) => beam2(at(s, a, deep), at(s, b, deep), d, out, w, 0.06, f)
      const rail = (y: number, a: number, b: number, w = T, deep = 0) => beam2(at(a, y, deep), at(b, y, deep), [0, 0], out, w, 0.06, f)
      post(T / 2, y0, y1); post(l - T / 2, y0, y1); rail(y0 + T / 2, 0, l); rail(y1 - T / 2, 0, l)
      const xs = [0, ...(o.uprights ?? []), 1].map((u) => u * l), ys = [0, ...(o.crossbars ?? []), 1].map((u) => y0 + (y1 - y0) * u)
      xs.slice(1, -1).forEach((x) => post(x, y0, y1)); ys.slice(1, -1).forEach((y) => rail(y, 0, l))
      let n = 0
      for (let j = 0; j + 1 < ys.length; j++) for (let i = 0; i + 1 < xs.length; i++, n++) {
        const half = (k: number, last: number) => (k === 0 || k === last ? T : T / 2)
        let x0 = xs[i] + half(i, xs.length - 1), x1 = xs[i + 1] - half(i + 1, xs.length - 1), ya = ys[j] + half(j, ys.length - 1), yb = ys[j + 1] - half(j + 1, ys.length - 1)
        if (o.openers?.includes(n)) {
          const W = 0.042
          post(x0 + W / 2 - 0.006, ya - 0.006, yb + 0.006, W, 0.014); post(x1 - W / 2 + 0.006, ya - 0.006, yb + 0.006, W, 0.014); rail(ya + W / 2 - 0.006, x0, x1, W, 0.014); rail(yb - W / 2 + 0.006, x0, x1, W, 0.014)
          x0 += W; x1 -= W; ya += W; yb -= W
        }
        panes.push({ points: [at(x0, ya), at(x1, ya), at(x1, yb), at(x0, yb)], out: [out[0], 0, out[2]], frosted: !!o.frosted, layer: L.id })
      }
      const [e0, e1] = Math.hypot(p2[0] - p[0], p2[1] - p[1]) < Math.hypot(q2[0] - p[0], q2[1] - p[1]) ? [p2, q2] : [q2, p2]
      const outer = (s: number, z: number): P2 => { const m = Math.hypot(e1[0] - e0[0], e1[1] - e0[1]); return [e0[0] + ((e1[0] - e0[0]) / m) * s + out[0] * z, e0[1] + ((e1[1] - e0[1]) / m) * s + out[2] * z] }
      const m = Math.hypot(e1[0] - e0[0], e1[1] - e0[1]), stick = (over: number, far: number, ya: number, yb: number, how: object) => prism([outer(-over, 0.001), outer(m + over, 0.001), outer(m + over, far), outer(-over, far)], ya, yb, { ...about, inside: false, part: 'ledge', ...how }, {})
      if (o.ledge) stick(0.06, 0.055, y0 - 0.045, y0 + 0.004, { colour: '#eceded' })
      if (o.hood) stick(0.13, 0.07, y1 + 0.03, y1 + 0.12, { tone: 'outer', finish: o.hood })
    }
    if (o.kind === 'door') {
      const h = o.hinge ? q : p, along: P2 = o.hinge ? [-d[0], -d[1]] : d, away: P2 = [out[0], out[2]]
      const swing = ((o.open ?? 90) * Math.PI) / 180, width = l - (o.outside ? 0.001 : 0.006), hinge: P2 = [h[0] + along[0] * 0.0005 + away[0] * 0.004, h[1] + along[1] * 0.0005 + away[1] * 0.004]
      const leaf = (a: number, layer: 'shut' | 'open'): [number, number] => {
        const from = faces.length
        const dir: P2 = [along[0] * Math.cos(a) - away[0] * Math.sin(a), along[1] * Math.cos(a) - away[1] * Math.sin(a)]
        const side: P2 = [along[0] * Math.sin(a) + away[0] * Math.cos(a), along[1] * Math.sin(a) + away[1] * Math.cos(a)]
        const at = (s: number, t: number): P2 => [hinge[0] + dir[0] * s + side[0] * t, hinge[1] + dir[1] * s + side[1] * t]
        const low = y0 + (o.outside ? 0 : 0.004), high = y1 - (o.outside ? 0 : 0.003)
        joinery(o.leaf ?? { handle: { kind: 'lever', y: 0.5, colour: '#b9a25e' } }, width, high - low, (s, t, y) => { const w = at(s, t); return [w[0], low + y, w[1]] }, [dir[0], 0, dir[1]], [side[0], 0, side[1]], { ...about, layer, part: 'door', tone: 'trim', finish: undefined })
        // Shut, the weather side of an outside door is out in the sun
        if (o.outside && layer === 'shut') for (const f of faces.slice(from)) if (f.n[0] * away[0] + f.n[2] * away[1] > 0.3) f.inside = false
        return [from, faces.length]
      }
      doors.push({ id: o.id, name: o.name ?? 'door', level: o.level, shut: leaf(0, 'shut'), open: leaf(swing, 'open'), hinge, along, out: away, width, y: [y0, y1], swing, startsShut: !!o.shut, outside: !!o.outside })
    }
  }
  /**
   * A door, built like one. `put(s, t, y)` places a point s along from the
   * hinge, t through the thickness, y up. Openings are cut out of the face, so
   * daylight really does come through the glass.
   */
  function joinery(leaf: Leaf, W: number, H: number, put: (s: number, t: number, y: number) => V3, dir: V3, side: V3, about: Parameters<typeof flat>[2]) {
    const T = 0.04, wood = { ...about, finish: leaf.finish, colour: leaf.colour }
    type Q = [number, number]
    const quad = (a: V3, b: V3, c: V3, d: V3, n: V3, how: object) => flat([a, b, c, d], n, { ...wood, ...how })
    const loop = (p: Part, inset = 0): Q[] => {
      const x0 = W * p.x[0], x1 = W * p.x[1], b = H * p.y[0], top = H * p.y[1], rise = p.arch ?? 0, N = rise ? 8 : 1, mx = (x0 + x1) / 2, hw = (x1 - x0) / 2
      const my = (b + top + rise) / 2, hh = (top + rise - b) / 2, kx = (hw - inset) / hw, ky = (hh - inset) / hh
      const pts: Q[] = [[x0, b], [x1, b], ...Array.from({ length: N + 1 }, (_, i): Q => [x1 - ((x1 - x0) * i) / N, top + rise * (1 - (2 * i / N - 1) ** 2)])]
      return pts.map(([x, y]) => [mx + (x - mx) * kx, my + (y - my) * ky])
    }
    const cut = [...(leaf.lights ?? []), ...(leaf.proud ? [] : leaf.panels ?? [])]
    // The edges of the leaf
    const z: V3 = [-dir[0], 0, -dir[2]]
    quad(put(0, 0, 0), put(0, T, 0), put(0, T, H), put(0, 0, H), z, {}); quad(put(W, 0, 0), put(W, T, 0), put(W, T, H), put(W, 0, H), dir, {})
    quad(put(0, 0, H), put(W, 0, H), put(W, T, H), put(0, T, H), [0, 1, 0], {}); quad(put(0, 0, 0), put(W, 0, 0), put(W, T, 0), put(0, T, 0), [0, -1, 0], {})
    for (const e of [1, -1]) {
      const face = e > 0 ? T : 0, n: V3 = [side[0] * e, 0, side[2] * e]
      const on = ([x, y]: Q, deep = 0) => put(x, face - e * deep, y)
      // Uprights and crosspieces, cut round the holes; two surfaces, so the grain can turn
      const xs = [...new Set([0, W, ...cut.flatMap((p) => [W * p.x[0], W * p.x[1]])])].sort((a, b) => a - b), ys = [...new Set([0, H, ...cut.flatMap((p) => [H * p.y[0], H * p.y[1], H * p.y[1] + (p.arch ?? 0)])])].sort((a, b) => a - b)
      const first = cut.length ? Math.min(...cut.map((p) => p.x[0])) * W : W, last = cut.length ? Math.max(...cut.map((p) => p.x[1])) * W : W
      const up: Q[][] = [], over: Q[][] = []
      for (let j = 0; j + 1 < ys.length; j++) for (let i = 0; i + 1 < xs.length; i++) {
        const mx = (xs[i] + xs[i + 1]) / 2, my = (ys[j] + ys[j + 1]) / 2, across = cut.filter((p) => my > H * p.y[0] && my < H * p.y[1] + (p.arch ?? 0))
        const hole = across.find((p) => mx > W * p.x[0] && mx < W * p.x[1])
        if (hole && my < H * hole.y[1]) continue
        const cell: Q[] = [[xs[i], ys[j]], [xs[i + 1], ys[j]], [xs[i + 1], ys[j + 1]], [xs[i], ys[j + 1]]]
        if (hole) { // what's left above a curve, either side of the middle
          const c = loop(hole).slice(2), m = Math.floor(c.length / 2)
          up.push([...c.slice(0, m + 1).reverse(), [xs[i + 1], ys[j + 1]]], [...c.slice(m).reverse(), [xs[i], ys[j + 1]]])
        } else (mx < first || mx > last || across.length ? up : over).push(cell)
      }
      const u: V3 = [n[2], 0, -n[0]], sheet = (cells: Q[][], how: object) => {
        if (!cells.length) return
        const o = on([0, 0]), k = u[0] * dir[0] + u[2] * dir[2]
        push(o, u, [0, 1, 0], n, cells.map((c) => { const r = c.map(([x, y]): Q => [x * k, y]); return area2(r) > 0 ? r : r.reverse() }), { ...wood, ...how })
      }
      sheet(up, { grain: {} }); sheet(over, { grain: { across: true, shift: 0.37 } })
      const ring = (a: Q[], da: number, b: Q[], db: number, how: object = {}) => a.forEach((p, i) => {
        const j = (i + 1) % a.length, m: Q = [(p[0] + a[j][0]) / 2, (p[1] + a[j][1]) / 2], q: Q = [(b[i][0] + b[j][0]) / 2, (b[i][1] + b[j][1]) / 2], dx = (q[0] - m[0]), dy = (q[1] - m[1]), run = Math.hypot(dx, dy) || 1, rise = (db - da)
        // Sinking inwards it faces the middle; rising, away from it
        const w = rise / run, out: V3 = [n[0] * run + dir[0] * dx * w, dy * w, n[2] * run + dir[2] * dx * w]
        quad(on(p, da), on(a[j], da), on(b[j], db), on(b[i], db), out, how)
      })
      const seen = (p: Part, g: string) => {
        // The glass itself: one skin each way, back to back in the middle
        const c = loop(p, 0.012); push(on([0, 0], T / 2 - 0.0008), u, [0, 1, 0], n, [c.map(([x, y]): Q => [x * (u[0] * dir[0] + u[2] * dir[2]), y])].map((r) => (area2(r) > 0 ? r : [...r].reverse())), { ...about, part: 'glass', finish: g, colour: undefined })
      }
      for (const p of leaf.lights ?? []) {
        if (leaf.proud) { ring(loop(p, -0.034), 0, loop(p, -0.024), -0.011); ring(loop(p, -0.024), -0.011, loop(p, -0.008), -0.011); ring(loop(p, -0.008), -0.011, loop(p, 0.004), 0.004); ring(loop(p, 0.004), 0.004, loop(p, 0.012), T / 2) } else { ring(loop(p), 0, loop(p, 0.012), 0.009); ring(loop(p, 0.012), 0.009, loop(p, 0.012), T / 2) }
        seen(p, p.glass)
      }
      for (const p of leaf.panels ?? []) {
        for (let k = 0; k < (p.mouldings ?? 0); k++) { const i = k * 0.055; ring(loop(p, i), 0, loop(p, i + 0.01), -0.007); ring(loop(p, i + 0.01), -0.007, loop(p, i + 0.024), 0) }
        if (leaf.proud) continue
        ring(loop(p), 0, loop(p, 0.013), 0.011)
        if (p.raised) { ring(loop(p, 0.013), 0.011, loop(p, 0.022), 0.012); ring(loop(p, 0.022), 0.012, loop(p, 0.05), 0.004); sheet2(loop(p, 0.05), 0.004) } else sheet2(loop(p, 0.013), 0.011)
      }
      function sheet2(c: Q[], deep: number) { flat(c.map((q) => on(q, deep)), n, { ...wood, grain: { shift: 0.19 + c[0][0] } }) }
      // Handles
      const h = leaf.handle, metal = { ...about, part: 'handle', colour: h.colour }, x = W - 0.052, y = H * h.y
      const bit = (x0: number, x1: number, a: number, b: number, d0: number, d1: number) => {
        const [p, q, r, s] = ([[x0, a], [x1, a], [x1, b], [x0, b]] as Q[]).map((c) => on(c, -d1)), [P, Q2, R, S] = ([[x0, a], [x1, a], [x1, b], [x0, b]] as Q[]).map((c) => on(c, -d0))
        flat([p, q, r, s], n, metal); flat([p, q, Q2, P], [0, -1, 0], metal); flat([s, r, R, S], [0, 1, 0], metal); flat([p, s, S, P], z, metal); flat([q, r, R, Q2], dir, metal)
        if (d0 > 0.002) flat([P, Q2, R, S], [-n[0], 0, -n[2]], metal)
      }
      if (h.kind === 'lever') {
        if (h.plate !== false) bit(x - 0.02, x + 0.02, y - 0.075, y + 0.075, 0, 0.005)
        bit(x - 0.011, x + 0.011, y + 0.014, y + 0.036, 0.004, 0.042); bit(x - 0.075, x + 0.011, y + 0.018, y + 0.032, 0.034, 0.048); bit(x - 0.108, x - 0.075, y + 0.013, y + 0.026, 0.036, 0.048)
      } else { bit(x - 0.006, x + 0.006, y - 0.006, y + 0.006, 0, 0.018); bit(x - 0.014, x + 0.014, y - 0.014, y + 0.014, 0.018, 0.034) }
      if (leaf.letterbox) bit(W / 2 - 0.13, W / 2 + 0.13, H * leaf.letterbox - 0.028, H * leaf.letterbox + 0.028, 0, 0.007)
    }
  }
  /** A window bar: like beam, but square to the window. */
  function beam2(a: V3, b: V3, d: P2, out: V3, w: number, deep: number, about: Parameters<typeof flat>[2]) {
    const side: V3 = d[0] || d[1] ? [d[0], 0, d[1]] : [0, 1, 0]
    const at = (p: V3, s: number, t: number): V3 => [p[0] + side[0] * s * w / 2 + out[0] * t * deep / 2, p[1] + side[1] * s * w / 2 + out[1] * t * deep / 2, p[2] + side[2] * s * w / 2 + out[2] * t * deep / 2]
    const ring: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
    ring.forEach(([s, t], i) => {
      const [s2, t2] = ring[(i + 1) % 4], ms = (s + s2) / 2, mt = (t + t2) / 2
      flat([at(a, s, t), at(b, s, t), at(b, s2, t2), at(a, s2, t2)], [side[0] * ms + out[0] * mt, side[1] * ms + out[1] * mt, side[2] * ms + out[2] * mt], { ...about, inside: ring[i][1] + ring[(i + 1) % 4][1] <= 0 })
    })
  }

  // --- stairs ------------------------------------------------------------------
  const steps: { outline: P2[]; y: number }[] = []
  {
    const s = home.stairs, first = level('first').floor, R = first / s.risers
    const about = { layer: 'ground' as Layer, room: 'hall', part: 'stairs', tone: 'stair' as Tone, sure: s.sure, inside: true, finish: s.tread.finish, in: s.tread.in }
    const [x0, x1] = s.x, turn = s.start - s.straight * s.going
    // Boards run the width of the stairs
    const treads = faces.length
    const side: V3[] = [[x1, 0, s.start]]
    for (let i = 1; i <= s.straight; i++) {
      const za = s.start - (i - 1) * s.going, zb = za - s.going, y = i * R
      steps.push({ outline: [[x0, zb], [x1, zb], [x1, za], [x0, za]], y })
      flat([[x0, y - R, za], [x1, y - R, za], [x1, y, za], [x0, y, za]], [0, 0, 1], about)
      flat([[x0, y, za], [x1, y, za], [x1, y, zb], [x0, y, zb]], [0, 1, 0], about)
      side.push([x1, y, za], [x1, y, zb])
    }
    side.push([x1, 0, turn])
    flat(side, [1, 0, 0], { ...about, tone: 'wall', finish: undefined, in: undefined, ...s.paint })
    // Round the corner: each step is a slice of the square, fanned from the newel post
    const pivot: P2 = [x1, turn], w = x1 - x0, h = turn - s.back
    const ray = (k: number): P2 => {
      const a = (k / s.winders) * (Math.PI / 2), across = Math.tan(a) * w
      return across <= h + EPS ? [x0, turn - across] : [x1 - h / Math.tan(a), s.back]
    }
    const UNDER = 0.2
    for (let k = 0; k < s.winders; k++) {
      const a = ray(k), b = ray(k + 1), outline: P2[] = [pivot, a]
      if (a[0] === x0 && b[0] !== x0) outline.push([x0, s.back])
      outline.push(b)
      const y = (s.straight + 1 + k) * R
      steps.push({ outline, y })
      prism(outline, y - R - UNDER + 0.02, y, about)
    }
    // The last few, with one smooth slope of plaster underneath
    const bottom = (s.straight + s.winders + 1) * R - 0.31, edge = x1 + s.top * s.going
    const profile: V3[] = [[edge, level('ground').ceiling, turn], [x1, bottom, turn]]
    for (let k = 0; k < s.top; k++) {
      const xa = x1 + k * s.going, xb = xa + s.going, y = (s.straight + s.winders + 1 + k) * R
      steps.push({ outline: [[xa, s.back], [xb, s.back], [xb, turn], [xa, turn]], y })
      flat([[xa, y - R, s.back], [xa, y - R, turn], [xa, y, turn], [xa, y, s.back]], [-1, 0, 0], about)
      flat([[xa, y, s.back], [xb, y, s.back], [xb, y, turn], [xa, y, turn]], [0, 1, 0], about)
      profile.push([xa, y, turn], [xb, y, turn])
    }
    flat(profile, [0, 0, 1], { ...about, tone: 'wall', finish: undefined, in: undefined, ...s.paint })
    flat([[x1, bottom, s.soffitFrom], [edge, level('ground').ceiling, s.soffitFrom], [edge, level('ground').ceiling, turn], [x1, bottom, turn]], [1, -1, 0], { ...about, tone: 'ceiling', finish: undefined, in: undefined })
    for (const f of faces.slice(treads)) f.grain = { across: true, shift: (f.o[1] * 7.3 + f.o[2] * 3.1) % 1 }
    // Posts, rails and spindles. Grain goes along the length of each
    const wood = { ...about, part: 'banister', tone: 'trim' as Tone, finish: s.wood?.finish, colour: s.wood?.colour, in: s.wood?.in }, rails = faces.length
    const front = home.rooms.find((r) => r.id === 'landing')!.void!.z[1]
    const post = (x: number, z: number, y0: number, y1: number) => prism([[x - 0.045, z - 0.045], [x + 0.045, z - 0.045], [x + 0.045, z + 0.045], [x - 0.045, z + 0.045]], y0, y1, wood)
    const upper = { ...wood, layer: 'first' as Layer }
    const px = x1 + 0.02
    post(px, s.start, 0, 1.2)
    post(px, turn, 1.58, first + 0.93 - R * 2)
    beam([px, 1.06, s.start], [px, s.straight * R + 0.92, turn], 0.055, 0.06, wood)
    beam([px, 0.1, s.start], [px, s.straight * R + 0.02, turn], 0.035, 0.26, wood)
    const slope = (s.straight * R - 0.09) / (s.start - turn)
    for (let i = 1; i < s.straight * 2; i++) { const z = s.start - (i * s.going) / 2, y = (s.start - z) * slope; beam([px, y + 0.2, z], [px, y + 1.0, z], 0.032, 0.032, wood) }
    prism([[edge - 0.045, turn - 0.045], [edge + 0.045, turn - 0.045], [edge + 0.045, turn + 0.045], [edge - 0.045, turn + 0.045]], first - 0.25, first + 0.93, upper)
    beam([edge, first + 0.7, turn], [edge, first + 0.7, front], 0.06, 0.06, upper)
    beam([edge, first + 0.62, turn], [px, first + 0.58 - R * 2, turn], 0.05, 0.06, upper)
    beam([edge, first + 0.03, turn], [edge, first + 0.03, front], 0.05, 0.06, upper)
    const n = Math.round((front - turn) / 0.115)
    for (let i = 1; i < n; i++) { const z = turn + ((front - turn) * i) / n; beam([edge, first + 0.05, z], [edge, first + 0.68, z], 0.032, 0.032, upper) }
    for (let i = 1; i < 4; i++) { const x = edge + ((px - edge) * i) / 4, y = first - (R * 2 - 0.02) * (i / 4) ; beam([x, y - 0.12, turn], [x, y + 0.58, turn], 0.032, 0.032, upper) }
    for (const f of faces.slice(rails)) f.grain = { across: f.box[2] - f.box[0] > f.box[3] - f.box[1], shift: (Math.abs(f.o[0] * 5.7 + f.o[2] * 11.3)) % 1 }
  }

  /** The face of a block from a to b (its outside on the left hand), with hollows let into it. */
  function hollow(a: P2, b: P2, backwards: boolean, block: Block, list: NonNullable<Block['hollows']>[number]['in'], about: Parameters<typeof flat>[2]) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), d: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n: P2 = [-d[1], d[0]]
    const holes = list.map((h) => ({ ...h, s: (backwards ? [l - h.s[1], l - h.s[0]] : h.s) as [number, number] })).sort((p, q) => p.s[0] - q.s[0])
    const at = (s: number, y: number, back = 0): V3 => [a[0] + d[0] * s - n[0] * back, y, a[1] + d[1] * s - n[1] * back]
    const { y0, y1 } = block, polys: [number, number][][] = []
    const strip = (s0: number, s1: number, a0: number, a1: number, b0: number, b1: number) => polys.push([[s0, a0], [s1, a1], [s1, b1], [s0, b0]])
    let from = 0
    for (const h of holes) {
      strip(from, h.s[0], y0, y0, y1, y1)
      from = h.s[1]
      const inner = { ...about, finish: h.finish ?? about.finish, tone: h.tone ?? about.tone }
      const N = h.rise ? 8 : 1, w = h.s[1] - h.s[0]
      const curve = Array.from({ length: N + 1 }, (_, i): [number, number] => { const t = i / N; return [h.s[0] + w * t, h.y[1] + (h.rise ?? 0) * (1 - (2 * t - 1) ** 2)] })
      if (h.y[0] > y0 + 0.001) strip(h.s[0], h.s[1], y0, y0, h.y[0], h.y[0])
      for (let i = 0; i < N; i++) {
        const [p, q] = [curve[i], curve[i + 1]]
        strip(p[0], q[0], p[1], q[1], y1, y1)
        flat([at(p[0], p[1]), at(q[0], q[1]), at(q[0], q[1], h.deep), at(p[0], p[1], h.deep)], [0, -1, 0], inner)
      }
      flat([at(h.s[0], h.y[0]), at(h.s[1], h.y[0]), at(h.s[1], h.y[0], h.deep), at(h.s[0], h.y[0], h.deep)], [0, 1, 0], inner)
      flat([at(h.s[0], h.y[0]), at(h.s[0], h.y[1]), at(h.s[0], h.y[1], h.deep), at(h.s[0], h.y[0], h.deep)], [d[0], 0, d[1]], inner)
      flat([at(h.s[1], h.y[0]), at(h.s[1], h.y[1]), at(h.s[1], h.y[1], h.deep), at(h.s[1], h.y[0], h.deep)], [-d[0], 0, -d[1]], inner)
      flat([at(h.s[0], h.y[0], h.deep), at(h.s[1], h.y[0], h.deep), ...curve.reverse().map(([s, y]) => at(s, y, h.deep))], [n[0], 0, n[1]], inner)
    }
    strip(from, l, y0, y0, y1, y1)
    push([a[0], 0, a[1]], [d[0], 0, d[1]], [0, 1, 0], [n[0], 0, n[1]], polys, about)
  }

  // --- blocks, outside walls, roof, garden ------------------------------------------
  for (const b of home.blocks) {
    const inside = b.kind !== 'outside'
    const tone: Tone = b.tone ?? (b.kind === 'built-in' ? 'trim' : 'fitting')
    const about = { layer: b.layer, part: b.kind, room: b.id, tone, sure: b.sure, inside, finish: b.finish, colour: b.colour, lit: b.lit, era: b.era }
    if (b.roof) {
      // Hipped: each side leans in to a short ridge over the middle
      const o = outward(b.outline), mid = o.reduce((m, p): P2 => [m[0] + p[0] / o.length, m[1] + p[1] / o.length], [0, 0] as P2), up = b.y1 + b.roof.rise
      o.forEach((a, i) => { const e = o[(i + 1) % o.length], pull = (p: P2): V3 => [mid[0] + (p[0] - mid[0]) * 0.14, up, mid[1] + (p[1] - mid[1]) * 0.14]; flat([[a[0], b.y1, a[1]], [e[0], b.y1, e[1]], pull(e), pull(a)], [a[0] + e[0] - 2 * mid[0], 1, a[1] + e[1] - 2 * mid[1]], { ...about, finish: b.roof!.finish }) })
    }
    const o = outward(b.outline), hollowed = b.hollows ?? []
    const same = (p: P2, q: P2) => Math.hypot(p[0] - q[0], p[1] - q[1]) < EPS
    const cut = o.map((a, i) => { const e = o[(i + 1) % o.length]; return hollowed.find((h) => (same(h.from, a) && same(h.to, e)) || (same(h.from, e) && same(h.to, a))) })
    prism(o, b.y0, b.y1, about, { bottom: inside && b.kind !== 'structure' && b.y0 <= level(b.layer === 'first' ? 'first' : 'ground').floor + 0.01, sides: cut.flatMap((h, i) => (h ? [i] : [])) })
    cut.forEach((h, i) => { if (h) hollow(o[i], o[(i + 1) % o.length], !same(h.from, o[i]), b, h.in, about) })
  }
  for (const t of home.things) {
    if (!t.moves) { place(t, t.layer); continue }
    const rest: [number, number] = [faces.length, 0]; place(t, 'rest'); rest[1] = faces.length
    const moved: [number, number] = [faces.length, 0]; place({ ...t, ...t.moves.to }, 'moved'); moved[1] = faces.length
    if (rest[1] - rest[0] !== moved[1] - moved[0]) throw new Error(`${t.id} isn't made of the same pieces once it's moved`)
    movers.push({ id: t.id, name: t.moves.name, use: t.moves.use, night: !!t.moves.night, hinge: t.moves.to.yaw === undefined ? undefined : t.at, swing: t.moves.to.yaw === undefined ? 0 : ((t.moves.to.yaw - t.yaw) * Math.PI) / 180, seconds: t.moves.seconds ?? 1, era: t.era, layer: t.layer, rest, moved })
  }
  function place(t: Thing, layer: Layer) {
    const a = (t.yaw * Math.PI) / 180, c = Math.cos(a), n = Math.sin(a)
    const turn = ([x, y, z]: V3): V3 => [x * c + z * n, y, -x * n + z * c]
    for (const f of THINGS[t.kind](t)) for (const points of f.split ? [[f.points[0], f.points[1], f.points[2]], [f.points[0], f.points[2], f.points[3]]] : planar(f.points)) { const was = faces.length; flat(points.map((p): V3 => { const [x, y, z] = turn(p); return [t.at[0] + x, t.y + y, t.at[1] + z] }), turn(f.facing), { layer, era: t.era, part: 'thing', room: t.id, tone: 'dark', sure: t.sure, inside: t.layer !== 'out', finish: f.finish, colour: f.colour, glow: f.glow, lit: f.lit, grain: f.grain, crop: f.crop }, f.split)
      if (f.print && faces.length > was) {
        // Three corners say where the picture goes; work out the rest of the surface from them
        const g = faces[was], [p, q, r] = points.slice(0, 3).map((c) => { const [x, y, z] = turn(c), d = sub([t.at[0] + x, t.y + y, t.at[1] + z], g.o); return [dot(d, g.u), dot(d, g.v)] }), [P, Q, S] = points.slice(0, 3).map((c) => f.print![f.points.indexOf(c)])
        const k = (q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])
        g.print = [0, 1].flatMap((i) => { const a = ((Q[i] - P[i]) * (r[1] - p[1]) - (S[i] - P[i]) * (q[1] - p[1])) / k, b = ((S[i] - P[i]) * (q[0] - p[0]) - (Q[i] - P[i]) * (r[0] - p[0])) / k; return [a, b, P[i] - a * p[0] - b * p[1]] })
      } }
  }
  for (const s of home.shell) s.run.slice(1).forEach((b, i) => wall(s.run[i], b, s.y0, s.y1, [], { layer: s.level, part: 'outside wall', tone: s.tone ?? 'outer', finish: s.finish, sure: 'plan', inside: false }))
  for (const p of home.pipes) beam(p.from, p.to, p.size[0], p.size[1], { layer: p.layer, part: 'pipe', tone: 'dark', colour: p.colour, sure: 'photo', inside: false }, true)
  const R = home.roof
  for (const g of R.gables) flat(g, [0, 0, 1], { layer: 'roof', part: 'gable', tone: 'outer', finish: R.gableFinish, sure: 'photo', inside: false })
  for (const p of R.planes) {
    const about = { layer: 'roof' as Layer, part: 'roof', tone: 'roof' as Tone, sure: 'photo' as Sure, inside: false }
    flat(p.points, [0, 1, 0], { ...about, finish: R.finish })
    flat(p.points.map((q): V3 => [q[0], q[1] - R.thickness, q[2]]), [0, -1, 0], { ...about, tone: 'outer' })
    for (const e of p.edge) {
      const a = p.points[e], b = p.points[(e + 1) % p.points.length], m = p.points.reduce((s, q): V3 => [s[0] + q[0] / p.points.length, 0, s[2] + q[2] / p.points.length], [0, 0, 0] as V3)
      flat([a, b, [b[0], b[1] - R.thickness, b[2]], [a[0], a[1] - R.thickness, a[2]]], [a[0] + b[0] - 2 * m[0], 0, a[2] + b[2] - 2 * m[2]], { ...about, tone: 'trim', colour: R.edgeColour })
    }
  }
  for (const g of home.ground.patches) {
    // Only the ground near the house gets light of its own; the rest is far away and evenly lit
    const N = NEAR_GROUND, about = { layer: 'out' as Layer, tone: g.tone, sure: 'photo' as Sure, inside: false, finish: g.finish, era: g.era }
    const lay = (p: P2[], part: string) => { if (p.length > 2) flat(level3(p, home.ground.y + g.lift), [0, 1, 0], { ...about, part }) }
    const o = inward(g.outline)
    const mid = clip(clip(o, (p) => p[0] - N.x0), (p) => N.x1 - p[0])
    lay(clip(clip(mid, (p) => p[1] - N.z0), (p) => N.z1 - p[1]), 'ground')
    lay(clip(o, (p) => N.x0 - p[0]), 'far ground'); lay(clip(o, (p) => p[0] - N.x1), 'far ground')
    lay(clip(mid, (p) => N.z0 - p[1]), 'far ground'); lay(clip(mid, (p) => p[1] - N.z1), 'far ground')
  }

  return { faces, steps, doors, panes, movers, ...pack(faces) }
}

// --- the atlas -----------------------------------------------------------------
export const ATLAS = 2048
function texel(f: Face) {
  if (f.part === 'ground') return 0.09
  if (f.part === 'far ground') return 20
  if (f.tone === 'neighbour') return 0.2
  if (f.part === 'pipe' || f.part === 'far ground') return 0.3
  if (f.layer === 'roof') return 0.12
  if (!f.inside) return 0.06
  if (f.part === 'floor' || f.part === 'wall') return 0.026
  if (f.part === 'handle') return 0.05
  if (f.part === 'glass') return 0.05
  if (f.part === 'thing') return 0.02
  return 0.032
}
/** The square of ground that gets light of its own. */
export const NEAR_GROUND = { x0: -16, x1: 22, z0: -20, z1: 26 }

function pack(faces: Face[]) {
  for (const f of faces) {
    const t = texel(f) // (the hair's breadth is because browsers disagree about the last digit of a sine)
    f.chart[2] = Math.max(2, Math.min(520, Math.ceil((f.box[2] - f.box[0]) / t - 1e-5)))
    f.chart[3] = Math.max(2, Math.min(520, Math.ceil((f.box[3] - f.box[1]) / t - 1e-5)))
  }
  const order = faces.map((_, i) => i).sort((a, b) => faces[b].chart[3] - faces[a].chart[3] || faces[b].chart[2] - faces[a].chart[2] || a - b)
  let x = 0, y = 0, row = 0
  for (const i of order) {
    const c = faces[i].chart, w = c[2] + 2, h = c[3] + 2
    if (x + w > ATLAS) { x = 0; y += row; row = 0 }
    c[0] = x + 1; c[1] = y + 1
    x += w; row = Math.max(row, h)
  }
  const height = Math.ceil((y + row) / 4) * 4
  return { atlas: [ATLAS, height] as [number, number] }
}

export interface Mesh { position: Float32Array; normal: Float32Array; uv: Float32Array; /** Where on its finish, in metres; or 0 to 1 across the surface. */ place: Float32Array; fit: Float32Array; index: Uint32Array; face: Uint32Array }

const dotted = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/** Triangles for a set of faces, each corner knowing its place in the atlas. */
export function triangles(faces: Face[], atlas: [number, number], want: (f: Face) => boolean = () => true): Mesh {
  const position: number[] = [], normal: number[] = [], uv: number[] = [], place: number[] = [], fit: number[] = [], index: number[] = [], face: number[] = []
  faces.forEach((f, fi) => {
    if (!want(f)) return
    const [bx0, by0, bx1, by1] = f.box, [cx, cy, cw, ch] = f.chart
    for (const poly of f.polys) {
      const base = position.length / 3
      for (const [s, t] of poly) {
        position.push(f.o[0] + f.u[0] * s + f.v[0] * t, f.o[1] + f.u[1] * s + f.v[1] * t, f.o[2] + f.u[2] * s + f.v[2] * t)
        normal.push(...f.n)
        // Laid out from the corner of the house, so courses of stone and rows of carpet run on from one piece to the next
        const px = dotted(f.o, f.u) + s, py = dotted(f.o, f.v) + t, sh = f.grain?.shift ?? 0
        if (f.grain?.across) place.push(py + sh, px + sh * 1.7); else place.push(px + sh, py + sh * 1.7)
        if (f.print) fit.push(f.print[0] * s + f.print[1] * t + f.print[2], f.print[3] * s + f.print[4] * t + f.print[5])
        else fit.push((f.crop?.[0] ?? 0) + ((s - bx0) / (bx1 - bx0)) * ((f.crop?.[1] ?? 1) - (f.crop?.[0] ?? 0)), (t - by0) / (by1 - by0))
        uv.push((cx + ((s - bx0) / (bx1 - bx0)) * cw) / atlas[0], (cy + ((t - by0) / (by1 - by0)) * ch) / atlas[1])
        face.push(fi)
      }
      for (const [a, b, c] of ShapeUtils.triangulateShape(poly.map((p) => new Vector2(p[0], p[1])), [])) {
        const turn = area2([poly[a], poly[b], poly[c]])
        if (turn > 0) index.push(base + a, base + b, base + c)
        else if (turn < 0) index.push(base + a, base + c, base + b)
      }
    }
  })
  return { position: new Float32Array(position), normal: new Float32Array(normal), uv: new Float32Array(uv), place: new Float32Array(place), fit: new Float32Array(fit), index: new Uint32Array(index), face: new Uint32Array(face) }
}

/** What a surface is made of in an era; nothing if it isn't there. */
export const madeOf = (f: Face, era: string) => (f.era && f.era !== era ? undefined : { finish: f.in?.[era] ? f.in[era].finish : f.finish, colour: f.in?.[era] ? f.in[era].colour : f.colour })

/** A short fingerprint, so the page can tell if the light was made for this exact house. */
export function fingerprint(m: Mesh) {
  let h = 2166136261
  for (const a of [m.position, m.uv]) for (let i = 0; i < a.length; i++) { h ^= Math.round(a[i] * 20000 + 0.2371); h = Math.imul(h, 16777619) }
  return (h >>> 0).toString(16)
}
