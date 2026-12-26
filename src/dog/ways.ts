import type { P2 } from '../home/types'
import { floorAt, gates, lines } from '../player/walk'
import { doors } from '../world/hinges'

/**
 * Everywhere a dog could get to, and how to get from one place to another.
 * It's a net of points ten centimetres apart, spread out from the living room
 * over the same floors and between the same walls you walk by, so there's
 * nothing to keep in step. Doorways are in it too, but only while they're open.
 */
const GAP = 0.1, WIDE = 0.145
/** How far she's allowed: the gardens and the drive, not the road. */
const MOST = { x0: -4, x1: 6.2, z0: -10.6, z1: 13 }
const across = Math.round((MOST.x1 - MOST.x0) / GAP), down = Math.round((MOST.z1 - MOST.z0) / GAP)

export interface Spot { x: number; y: number; z: number; /** How much room there is round it (up to half a metre). */ room: number; /** The door or gate it's in the way of. */ door?: { readonly at: number }; /** The eras there's something in the way there. */ not?: string[]; next: number[] }
export const spots: Spot[] = []
const known = new Map<number, number>()
const upstairs = (y: number) => (y > 1.9 ? 1 : 0)
const key = (i: number, j: number, up: number) => (j * across + i) * 2 + up

const toLine = (x: number, z: number, a: P2, b: P2) => { const dx = b[0] - a[0], dz = b[1] - a[1], q = dx * dx + dz * dz, t = q ? Math.min(1, Math.max(0, ((x - a[0]) * dx + (z - a[1]) * dz) / q)) : 0; return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) }
// Walls by neighbourhood, so each point only looks at the ones near it
const patch = new Map<string, typeof lines>()
const PATCH = 1
function gather() {
  for (const l of lines) {
    const n = Math.max(1, Math.ceil(Math.hypot(l.b[0] - l.a[0], l.b[1] - l.a[1]) / 0.25)), seen = new Set<string>()
    for (let k = 0; k <= n; k++) { const x = l.a[0] + ((l.b[0] - l.a[0]) * k) / n, z = l.a[1] + ((l.b[1] - l.a[1]) * k) / n; for (const ox of [-0.5, 0.5]) for (const oz of [-0.5, 0.5]) seen.add(`${Math.floor((x + ox) / PATCH)},${Math.floor((z + oz) / PATCH)}`) }
    for (const s of seen) { if (!patch.has(s)) patch.set(s, []); patch.get(s)!.push(l) }
  }
}
/** Everything that opens and shuts: where it is when it's shut. */
export const shut = [...doors.map((d) => ({ d: d as { readonly at: number }, a: d.hinge, b: [d.hinge[0] + d.along[0] * d.width, d.hinge[1] + d.along[1] * d.width] as P2, y: d.y[0] })), ...gates.map((g) => ({ d: g as { readonly at: number }, a: g.a, b: g.b, y: g.y }))]

function look(x: number, z: number, y: number): Omit<Spot, 'next'> | null {
  let room = 0.5, not: string[] | undefined
  for (const l of patch.get(`${Math.floor(x / PATCH)},${Math.floor(z / PATCH)}`) ?? []) {
    if (l.gone || l.y1 < y + 0.26 || l.y0 > y + 0.6) continue
    const d = toLine(x, z, l.a, l.b)
    if (l.era) { if (d < WIDE + 0.05 && !not?.includes(l.era)) not = [...(not ?? []), l.era]; continue }
    if (d < WIDE) return null
    room = Math.min(room, d)
  }
  const s = shut.find((q) => Math.abs(q.y - y) < 0.45 && toLine(x, z, q.a, q.b) < 0.17)
  return { x, y, z, room, door: s?.d, not }
}

/** Works the net out, a bit at a time. */
export function* findWays(from: { x: number; z: number; y: number }): Generator<void, void> {
  if (spots.length) return
  gather()
  const visit = (i: number, j: number, near: number): number | null => {
    if (i < 0 || j < 0 || i >= across || j >= down) return null
    const x = MOST.x0 + i * GAP, z = MOST.z0 + j * GAP, y = floorAt(x, z, near + 0.02)
    if (Math.abs(y - near) > 0.265) return null
    const k = key(i, j, upstairs(y)), was = known.get(k)
    if (was !== undefined) return was < 0 || Math.abs(spots[was].y - y) > 0.02 ? null : was
    const s = look(x, z, y); known.set(k, s ? spots.length : -1); if (!s) return null
    spots.push({ ...s, next: [] }); return spots.length - 1
  }
  const i0 = Math.round((from.x - MOST.x0) / GAP), j0 = Math.round((from.z - MOST.z0) / GAP), first = visit(i0, j0, from.y)
  if (first === null) return
  for (let head = 0; head < spots.length; head++) {
    if (head % 100 === 99) yield
    const s = spots[head], i = Math.round((s.x - MOST.x0) / GAP), j = Math.round((s.z - MOST.z0) / GAP)
    for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) if (di || dj) { const n = visit(i + di, j + dj, s.y); if (n !== null) s.next.push(n) }
  }
}

/** Could she be there now? */
export const free = (s: Spot, era: string) => (!s.door || s.door.at > 0.9) && !s.not?.includes(era)
export function nearestSpot(x: number, z: number, y: number, far = 0.6): number {
  const i = Math.round((x - MOST.x0) / GAP), j = Math.round((z - MOST.z0) / GAP), R = Math.ceil(far / GAP); let best = -1, least = far
  for (let di = -R; di <= R; di++) for (let dj = -R; dj <= R; dj++) for (const up of [0, 1]) { const n = known.get(key(i + di, j + dj, up)); if (n === undefined || n < 0) continue; const s = spots[n], d = Math.hypot(s.x - x, s.z - z) + Math.abs(s.y - y); if (d < least) { least = d; best = n } }
  return best
}

const around = (x: number, z: number) => patch.get(`${Math.floor(x / PATCH)},${Math.floor(z / PATCH)}`) ?? []
const inHerWay = (l: (typeof lines)[number], y: number, era: string) => l.y1 >= y + 0.26 && l.y0 <= y + 0.6 && (!l.era || l.era === era) && !l.gone?.()
/** Keeps a point of her this far off the walls and furniture. */
export function keepOff(p: { x: number; z: number }, y: number, far: number, era: string) {
  for (let pass = 0; pass < 3; pass++) for (const l of around(p.x, p.z)) {
    if (!inHerWay(l, y, era)) continue
    const dx = l.b[0] - l.a[0], dz = l.b[1] - l.a[1], q = dx * dx + dz * dz, t = q ? Math.min(1, Math.max(0, ((p.x - l.a[0]) * dx + (p.z - l.a[1]) * dz) / q)) : 0, ex = p.x - l.a[0] - dx * t, ez = p.z - l.a[1] - dz * t, d = Math.hypot(ex, ez)
    if (d < far && d > 1e-6) { p.x += (ex / d) * (far - d); p.z += (ez / d) * (far - d) }
  }
}
/** The spot she's standing on: the nearest one that isn't the other side of a wall. */
export function spotUnder(x: number, z: number, y: number, era: string): number {
  const side = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), i = Math.round((x - MOST.x0) / GAP), j = Math.round((z - MOST.z0) / GAP), here: P2 = [x, z], near: [number, number][] = []
  for (let di = -5; di <= 5; di++) for (let dj = -5; dj <= 5; dj++) for (const up of [0, 1]) { const n = known.get(key(i + di, j + dj, up)); if (n !== undefined && n >= 0 && Math.abs(spots[n].y - y) < 0.3) near.push([Math.hypot(spots[n].x - x, spots[n].z - z), n]) }
  near.sort((a, b) => a[0] - b[0])
  for (const [, n] of near) { const to: P2 = [spots[n].x, spots[n].z]; if (!around(x, z).some((l) => inHerWay(l, y, era) && side(l.a, l.b, here) * side(l.a, l.b, to) < 0 && side(here, to, l.a) * side(here, to, l.b) < 0)) return n }
  return -1
}

const cost = () => new Float32Array(spots.length)
let g = cost(), came = new Int32Array(0), stamp = new Uint32Array(0), run = 0
/**
 * The way from one spot to another, or as near to it as she can get.
 * `within`: near enough. Keeps off the walls where there's room to.
 */
export function wayTo(from: number, to: { x: number; y: number; z: number }, era: string, within = 0.12): { way: number[]; short: number } {
  if (g.length !== spots.length) { g = cost(); came = new Int32Array(spots.length); stamp = new Uint32Array(spots.length); run = 0 }
  run++
  const guess = (n: number) => { const s = spots[n]; return Math.hypot(s.x - to.x, s.z - to.z) + Math.abs(s.y - to.y) * 1.5 }
  const heap: [number, number][] = [], up = (e: [number, number]) => { let i = heap.push(e) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p } }
  const pop = () => { const top = heap[0], end = heap.pop()!; if (heap.length) { heap[0] = end; let i = 0; for (;;) { const l = i * 2 + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m } } return top }
  g[from] = 0; came[from] = -1; stamp[from] = run; up([guess(from), from])
  let best = from, least = guess(from); const done = new Set<number>()
  while (heap.length) {
    const [, n] = pop(); if (done.has(n)) continue; done.add(n)
    const h = guess(n); if (h < least) { least = h; best = n } if (h <= within) break
    for (const m of spots[n].next) {
      const s = spots[m]; if (!free(s, era)) continue
      const c = g[n] + Math.hypot(s.x - spots[n].x, s.z - spots[n].z) * (s.room < 0.3 ? 1 + (0.3 - s.room) * 5 : 1) + Math.abs(s.y - spots[n].y) * 0.5
      if (stamp[m] === run && g[m] <= c) continue
      stamp[m] = run; g[m] = c; came[m] = n; up([c + guess(m), m])
    }
  }
  const way: number[] = []; for (let n = best; n >= 0; n = came[n]) way.push(n)
  return { way: way.reverse(), short: least }
}
/** Straight from one spot to the other, all on one floor with nothing in the way? */
export function straight(a: Spot, b: Spot, era: string) {
  if (Math.abs(a.y - b.y) > 0.02) return false
  const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.06)
  for (let i = 1; i < n; i++) { const x = a.x + ((b.x - a.x) * i) / n, z = a.z + ((b.z - a.z) * i) / n, s = nearestSpot(x, z, a.y, 0.09); if (s < 0 || Math.abs(spots[s].y - a.y) > 0.02 || !free(spots[s], era) || spots[s].room < 0.2) return false }
  return true
}
/** The way, without the corners that don't need to be there. */
export function smooth(way: number[], era: string): Spot[] {
  const out: Spot[] = [spots[way[0]]]
  for (let i = 0; i < way.length - 1;) { let j = Math.min(way.length - 1, i + 40); while (j > i + 1 && !straight(spots[way[i]], spots[way[j]], era)) j--; out.push(spots[way[j]]); i = j }
  return out
}
