import type { P2 } from '../home/types'
import { house, model } from '../world/model'

/**
 * Walking about. You're a circle on the plan with a pair of feet: walls are
 * lines you slide along, floors and stairs are outlines you stand on.
 * Plain values, read and written every frame.
 */
export const EYE = 1.6
const RADIUS = 0.2
const PACE = 1.55 // metres a second
const STEP = 0.24 // the tallest thing you walk up without thinking
const HEAD = 1.55

export const walk = {
  x: house.start.at[0], z: house.start.at[1],
  /** Your feet, and the height your eye is really at (it eases up and down the stairs). */
  y: house.ground.y, eye: house.ground.y + EYE,
  yaw: (house.start.yaw * Math.PI) / 180, pitch: 0.07,
  lookYaw: (house.start.yaw * Math.PI) / 180, lookPitch: 0.07,
  vx: 0, vz: 0,
  keys: new Set<string>(),
  /** The thumb stick on a phone: −1 to 1 each way. */
  stick: { x: 0, y: 0 },
}

interface Line { a: P2; b: P2; y0: number; y1: number }
export const lines: Line[] = []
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
  const ring = (p: P2[], y0: number, y1: number) => p.forEach((a, i) => lines.push({ a, b: p[(i + 1) % p.length], y0, y1 }))
  for (const b of house.blocks) if (b.kind === 'outside' && !b.soft) ring(b.outline, b.y0, b.y1)
  // The banisters, a shut front gate's worth of thickness each
  const s = house.stairs, turn = s.start - s.straight * s.going, first = house.levels[1].floor, edge = s.x[1] + s.top * s.going
  const well = house.rooms.find((r) => r.id === 'landing')!.void!
  lines.push({ a: [s.x[1], s.start], b: [s.x[1], turn], y0: 0, y1: 2.55 })
  lines.push({ a: [s.x[1], turn], b: [edge, turn], y0: 1.62, y1: first + 1 })
  lines.push({ a: [edge, turn], b: [edge, well.z[1]], y0: first - 0.1, y1: first + 1 })
  for (const o of house.openings) if (o.kind === 'door' && !o.open) lines.push({ a: o.near[0], b: o.near[1], y0: o.y[0], y1: o.y[1] })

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

function pushOut(p: { x: number; z: number }, y: number) {
  for (let pass = 0; pass < 4; pass++) {
    let moved = false
    for (const l of lines) {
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
  Object.assign(walk, { x, y, z, eye: y + EYE, yaw, lookYaw: yaw, pitch, lookPitch: pitch, vx: 0, vz: 0 })
}

export function step(dt: number) {
  const k = 1 - Math.exp(-22 * dt)
  walk.yaw += (walk.lookYaw - walk.yaw) * k
  walk.pitch += (walk.lookPitch - walk.pitch) * k
  const has = (...c: string[]) => c.some((q) => walk.keys.has(q))
  let f = (has('KeyW', 'ArrowUp') ? 1 : 0) - (has('KeyS', 'ArrowDown') ? 1 : 0) - walk.stick.y
  let s = (has('KeyD', 'ArrowRight') ? 1 : 0) - (has('KeyA', 'ArrowLeft') ? 1 : 0) + walk.stick.x
  const l = Math.hypot(f, s)
  if (l > 1) { f /= l; s /= l }
  const pace = PACE * (has('ShiftLeft', 'ShiftRight') ? 1.8 : 1), sin = Math.sin(walk.yaw), cos = Math.cos(walk.yaw)
  const e = 1 - Math.exp(-(l ? 9 : 12) * dt)
  walk.vx += ((-sin * f + cos * s) * pace - walk.vx) * e
  walk.vz += ((-cos * f - sin * s) * pace - walk.vz) * e
  // Small steps, so nothing's thin enough to walk through
  const n = Math.max(1, Math.ceil((Math.hypot(walk.vx, walk.vz) * dt) / 0.05))
  for (let i = 0; i < n; i++) {
    const p = { x: walk.x + (walk.vx * dt) / n, z: walk.z + (walk.vz * dt) / n }
    pushOut(p, walk.y)
    walk.x = p.x; walk.z = p.z
    walk.y = floorAt(walk.x, walk.z, walk.y)
  }
  walk.eye += (walk.y + EYE - walk.eye) * (1 - Math.exp(-11 * dt))
}

/** Which room you're in, if any. */
export function roomAt() {
  const up = walk.y > 1.9
  for (const r of house.rooms) if ((r.level === 'first') === up && inside(r.outline, walk.x, walk.z)) return r
  return null
}
