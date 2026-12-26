import type { P2 } from '../home/types'
import { inTheWay, leafLine, moveDoors, doors, shutBehind } from '../world/hinges'
import { moving } from '../world/slides'
import { house, model } from '../world/model'

/**
 * Walking about. You're a circle on the plan with a pair of feet: walls are
 * lines you slide along, floors and stairs are outlines you stand on.
 * Plain values, read and written every frame.
 */
/** Your eyes are a little below the top of your head: about 94% of the way up, child or adult. */
export const eyeOf = (metres: number) => metres * 0.936
const EYE = eyeOf(house.heights[house.heights.length - 1].metres)
const RADIUS = 0.17
const PACE = 1.55 // metres a second
const STEP = 0.24 // the tallest thing you walk up without thinking
const HEAD = 1.55

export const walk = {
  x: house.start.at[0], z: house.start.at[1],
  /** Your feet, and the height your eye is really at (it eases up and down the stairs). */
  y: house.ground.y, eye: house.ground.y + EYE,
  /** How high your eyes are when you stand up straight, and what that's growing or shrinking to. */
  tall: EYE, grow: EYE,
  yaw: (house.start.yaw * Math.PI) / 180, pitch: 0.07,
  lookYaw: (house.start.yaw * Math.PI) / 180, lookPitch: 0.07,
  vx: 0, vz: 0,
  /** The era you're in: some of what's in the way is only there in one. */
  era: house.eras[house.eras.length - 1].id,
  /** Where you're sitting, and where you were standing before. */
  seat: null as null | { at: P2; y: number; back: P2; floor: number; rising?: boolean },
  /** Your whole height, for how high your eyes are when you sit. */
  metres: house.heights[house.heights.length - 1].metres,
  keys: new Set<string>(),
  /** The thumb stick on a phone: −1 to 1 each way. */
  stick: { x: 0, y: 0 },
}

interface Line { a: P2; b: P2; y0: number; y1: number; /** Only in the way in this era. */ era?: string; /** Not in the way just now: an open gate. */ gone?: () => boolean }
export const lines: Line[] = []
/** Gates: where they are when they're shut, and how far open they are (0 to 1). */
export const gates: { name: string; a: P2; b: P2; y: number; readonly at: number }[] = []
/** Anybody else about, and where they are just now. */
export const others: (() => Line | null)[] = []
const floors: { p: P2[]; y: number }[] = []

// --- what's in the way ----------------------------------------------------------
{
  // Every wall you can see is a wall you can touch: take them from the surfaces themselves
  for (const f of model.faces) {
    if (f.part !== 'wall' && f.part !== 'outside wall' && f.part !== 'built-in' && f.part !== 'fitting' && !(f.part === 'reveal' && Math.abs(f.n[1]) < 0.1)) continue
    if (Math.abs(f.n[1]) > 0.1) continue
    for (const poly of f.polys) {
      const s = poly.map((p) => p[0]), t = poly.map((p) => p[1])
      const at = (q: number): P2 => [f.o[0] + f.u[0] * q, f.o[2] + f.u[2] * q]
      // Anything shorter than a step is the edge of a floor, not a wall
      if (Math.max(...t) - Math.min(...t) > STEP) lines.push({ a: at(Math.min(...s)), b: at(Math.max(...s)), y0: f.o[1] + Math.min(...t), y1: f.o[1] + Math.max(...t) })
    }
  }
  const ring = (p: P2[], y0: number, y1: number, era?: string, gone?: () => boolean) => p.forEach((a, i) => lines.push({ a, b: p[(i + 1) % p.length], y0, y1, era, gone }))
  for (const b of house.blocks) if (b.kind === 'outside' && !b.soft) ring(b.outline, b.y0, b.y1, b.era)
  for (const t of house.things) if (t.solid) {
    const [half, back, front, high] = t.solid, a = (t.yaw * Math.PI) / 180, at = (x: number, z: number): P2 => [t.at[0] + x * Math.cos(a) + z * Math.sin(a), t.at[1] - x * Math.sin(a) + z * Math.cos(a)]
    if (t.moves?.to.yaw !== undefined) { // a gate: hung from one end, and out of the way once it's open
      const m = moving.find((q) => q.name === t.moves!.name)!, g = { name: t.moves.name, a: at(0, 0), b: at(half * 2, 0), y: t.y, get at() { return m.at } }
      gates.push(g); lines.push({ a: g.a, b: g.b, y0: t.y, y1: t.y + high, era: t.era, gone: () => m.at > 0.55 }); continue
    }
    ring([at(-half, -back), at(half, -back), at(half, front), at(-half, front)], t.y, t.y + high, t.era)
  }
  // The edge of the field
  house.far.edge.slice(1).forEach((b, i) => lines.push({ a: house.far.edge[i], b, y0: house.ground.y, y1: house.ground.y + 1.5 }))
  // The banisters, a shut front gate's worth of thickness each
  const s = house.stairs, turn = s.start - s.straight * s.going, first = house.levels[1].floor, edge = s.x[1] + s.top * s.going
  const well = house.rooms.find((r) => r.id === 'landing')!.void!
  lines.push({ a: [s.x[1], s.start], b: [s.x[1], turn], y0: 0, y1: 2.55 })
  lines.push({ a: [s.x[1], turn], b: [edge, turn], y0: 1.62, y1: first + 1 })
  lines.push({ a: [edge, turn], b: [edge, well.z[1]], y0: first - 0.1, y1: first + 1 })

  for (const st of model.steps) floors.push({ p: st.outline, y: st.y })
  for (const r of house.rooms) floors.push({ p: r.floorOutline ?? r.outline, y: house.levels.find((l) => l.id === r.level)!.floor })
  for (const o of house.openings) if (o.kind !== 'window') floors.push({ p: [o.near[0], o.near[1], o.far[1], o.far[0]], y: o.y[0] })
  for (const b of house.blocks) if (b.step) floors.push({ p: b.outline, y: b.y1 })
}

const inside = (p: P2[], x: number, z: number) => {
  let c = false
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > z !== p[j][1] > z && x < ((p[j][0] - p[i][0]) * (z - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c
  return c
}
/** The highest thing under you that you could be standing on. */
export function floorAt(x: number, z: number, y: number) {
  let best = house.ground.y
  for (const f of floors) if (f.y > best && f.y <= y + STEP && inside(f.p, x, z)) best = f.y
  return best
}

/** Doorways, and which way you go through them. */
const doorways = house.openings.filter((o) => o.kind === 'door').map((o) => {
  const [a, b] = o.near, [c, d] = o.far, w = Math.hypot(b[0] - a[0], b[1] - a[1]), along: P2 = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  return { at: [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4] as P2, along, through: [-along[1], along[0]] as P2, half: w / 2, y: o.y[0], door: doors.find((q) => q.id === o.id)! }
})
/** Make for a doorway a bit off centre and your feet sort it out, as they would. Without this you catch on every frame. */
function aim(dt: number) {
  const v = Math.hypot(walk.vx, walk.vz)
  if (v < 0.2) return
  for (const w of doorways) {
    if (Math.abs(walk.y - w.y) > 0.4 || w.door.at < 0.5) continue
    const rx = walk.x - w.at[0], rz = walk.z - w.at[1]
    const across = rx * w.along[0] + rz * w.along[1], ahead = rx * w.through[0] + rz * w.through[1], go = walk.vx * w.through[0] + walk.vz * w.through[1]
    if (Math.abs(ahead) > 0.75 || Math.abs(across) > w.half + 0.28 || Math.abs(go) < v * 0.75 || (ahead * go > 0 && Math.abs(ahead) > 0.15)) continue
    const room = w.half - RADIUS - 0.04, over = Math.abs(across) - room * 0.5
    if (over <= 0) continue
    const slide = -Math.sign(across) * Math.min(over, v * 0.9 * dt)
    walk.x += w.along[0] * slide; walk.z += w.along[1] * slide
  }
}

/** How low the ceiling is, for ducking under the stairs. */
function ceilingAt(x: number, z: number, y: number) {
  for (const o of house.openings) if (o.kind !== 'window' && Math.abs(o.y[0] - y) < 0.4 && inside([o.near[0], o.near[1], o.far[1], o.far[0]], x, z)) return o.y[1]
  for (const r of house.rooms) { const l = house.levels.find((q) => q.id === r.level)!; if (Math.abs(l.floor - y) < 0.4 && inside(r.outline, x, z)) return r.ceiling ?? l.ceiling }
  return Infinity
}

function pushOut(p: { x: number; z: number }, y: number) {
  // Doors first and walls after, so a closing door can nudge you but never through a wall
  const moving = doors.filter(inTheWay).map((d): Line => { const [a, b] = leafLine(d); return { a, b, y0: d.y[0], y1: d.y[1] } })
  for (const o of others) { const l = o(); if (l) moving.push(l) }
  for (let pass = 0; pass < 4; pass++) {
    let moved = false
    for (const l of [...moving, ...lines]) {
      if ((l.era && l.era !== walk.era) || l.gone?.()) continue
      if (l.y1 < y + STEP + 0.02 || l.y0 > y + HEAD) continue
      const dx = l.b[0] - l.a[0], dz = l.b[1] - l.a[1], q = dx * dx + dz * dz
      const t = q ? Math.min(1, Math.max(0, ((p.x - l.a[0]) * dx + (p.z - l.a[1]) * dz) / q)) : 0
      const ex = p.x - (l.a[0] + dx * t), ez = p.z - (l.a[1] + dz * t), d = Math.hypot(ex, ez)
      if (d < RADIUS && d > 1e-6) { p.x += (ex / d) * (RADIUS - d); p.z += (ez / d) * (RADIUS - d); moved = true }
    }
    if (!moved) break
  }
}

export function look(dx: number, dy: number, speed = 0.0021) {
  walk.lookYaw -= Math.max(-150, Math.min(150, dx)) * speed
  walk.lookPitch = Math.max(-1.35, Math.min(1.35, walk.lookPitch - Math.max(-150, Math.min(150, dy)) * speed))
}

/** Stand somewhere, all at once. */
export function standAt(x: number, y: number, z: number, yaw: number, pitch = 0) {
  walk.seat = null
  Object.assign(walk, { x, y, z, eye: y + walk.tall, yaw, lookYaw: yaw, pitch, lookPitch: pitch, vx: 0, vz: 0 })
}

/** Take a seat. Look about as much as you like; walking gets you up again. */
export function sitDown(s: { at: P2; y: number; yaw: number }) {
  walk.seat = { at: s.at, y: s.y, back: [walk.x, walk.z], floor: walk.y }
  walk.vx = walk.vz = 0; walk.lookPitch = 0
  walk.lookYaw = walk.yaw + Math.atan2(Math.sin(s.yaw - walk.yaw), Math.cos(s.yaw - walk.yaw)) // the short way round
}
export function getUp() { if (walk.seat) walk.seat.rising = true }

export function step(dt: number) {
  moveDoors(dt)
  shutBehind(roomAt()?.id ?? null, dt)
  const k = 1 - Math.exp(-22 * dt)
  walk.yaw += (walk.lookYaw - walk.yaw) * k
  walk.pitch += (walk.lookPitch - walk.pitch) * k
  const has = (...c: string[]) => c.some((q) => walk.keys.has(q))
  let f = (has('KeyW', 'ArrowUp') ? 1 : 0) - (has('KeyS', 'ArrowDown') ? 1 : 0) - walk.stick.y
  let s = (has('KeyD', 'ArrowRight') ? 1 : 0) - (has('KeyA', 'ArrowLeft') ? 1 : 0) + walk.stick.x
  const l = Math.hypot(f, s)
  if (l > 1) { f /= l; s /= l }
  if (walk.seat) {
    const s = walk.seat
    if (l > 0.3 && Math.hypot(walk.x - s.at[0], walk.z - s.at[1]) < 0.12) s.rising = true
    const to = s.rising ? s.back : s.at, q = 1 - Math.exp(-(s.rising ? 8 : 5.5) * dt)
    walk.x += (to[0] - walk.x) * q; walk.z += (to[1] - walk.z) * q
    walk.eye += ((s.rising ? s.floor + walk.tall : s.y + walk.metres * 0.42) - walk.eye) * q
    if (s.rising && Math.hypot(walk.x - to[0], walk.z - to[1]) < 0.06) { walk.y = s.floor; walk.seat = null }
    return
  }
  const pace = PACE * (has('ShiftLeft', 'ShiftRight') ? 1.8 : 1), sin = Math.sin(walk.yaw), cos = Math.cos(walk.yaw)
  const e = 1 - Math.exp(-(l ? 9 : 12) * dt)
  walk.vx += ((-sin * f + cos * s) * pace - walk.vx) * e
  walk.vz += ((-cos * f - sin * s) * pace - walk.vz) * e
  aim(dt)
  // Small steps, so nothing's thin enough to walk through
  const n = Math.max(1, Math.ceil((Math.hypot(walk.vx, walk.vz) * dt) / 0.05))
  for (let i = 0; i < n; i++) {
    const p = { x: walk.x + (walk.vx * dt) / n, z: walk.z + (walk.vz * dt) / n }
    pushOut(p, walk.y)
    walk.x = p.x; walk.z = p.z
    walk.y = floorAt(walk.x, walk.z, walk.y)
  }
  walk.tall += (walk.grow - walk.tall) * (1 - Math.exp(-3.5 * dt))
  const stand = Math.min(walk.y + walk.tall, ceilingAt(walk.x, walk.z, walk.y) - 0.1)
  walk.eye += (stand - walk.eye) * (1 - Math.exp(-11 * dt))
}

/** Which room you're in, if any. */
/** Between rooms, in the thickness of a wall: still indoors. */
export const inDoorway = () => inside(house.footprint[walk.y > 1.9 ? 'first' : 'ground'], walk.x, walk.z)
export function roomAt() {
  const up = walk.y > 1.9
  for (const r of house.rooms) if ((r.level === 'first') === up && inside(r.outline, walk.x, walk.z)) return r
  return null
}
