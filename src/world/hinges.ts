import type { P2 } from '../home/types'
import type { DoorLeaf } from '../home/build'
import { house, model } from './model'

/**
 * The doors, as they are right now. Plain values, moved every frame by
 * walk.ts, read by the picture (Doors.tsx) and by the walls you bump into.
 */
export interface Door extends DoorLeaf {
  /** Which way it's going, and how far it's got: 0 shut, 1 open. `now` is `at`, eased. */
  wants: 0 | 1
  at: number
  now: number
}
export const doors: Door[] = model.doors.map((d) => ({ ...d, wants: d.startsShut ? 0 : 1, at: d.startsShut ? 0 : 1, now: d.startsShut ? 0 : 1 }))
export const doorCalled = (id: string) => doors.find((d) => d.id === id)!

const SECONDS = 0.7

export const useDoor = (d: Door) => { d.wants = d.wants ? 0 : 1 }
export const doorLabel = (d: Door) => `${d.wants ? 'Close' : 'Open'} ${d.name.startsWith('Bedroom') ? '' : 'the '}${d.name}`

/** Anybody who might be standing in a doorway. Nobody shuts a door on a dog: it waits. */
export const inTheDoor: ((x: number, z: number, y: number) => boolean)[] = []

export function moveDoors(dt: number) {
  for (const d of doors) {
    if (d.at === d.wants) continue
    if (!d.wants && d.at > 0.5 && inTheDoor.some((is) => is(d.hinge[0] + (d.along[0] * d.width) / 2, d.hinge[1] + (d.along[1] * d.width) / 2, d.y[0]))) continue
    d.at = d.wants ? Math.min(1, d.at + dt / SECONDS) : Math.max(0, d.at - dt / SECONDS)
    d.now = d.at * d.at * (3 - 2 * d.at)
  }
}

/** Anybody still on their way in, who'd be shut out. */
export const comingIn: (() => boolean)[] = []
const behind = house.openings.filter((o) => o.shutsFrom).map((o) => ({ door: doors.find((d) => d.id === o.id)!, room: o.shutsFrom!, wait: 0, due: false }))
let before: string | null = null
/** Shut the front door after you: when you step into the hall from the porch, once everybody's in. */
export function shutBehind(room: string | null, dt: number) {
  for (const b of behind) {
    if (room === b.room && before && before !== b.room && b.door.wants && house.openings.some((o) => o.id === b.door.id) && nextTo(b.door, before)) { b.due = true; b.wait = 0 }
    if (!b.due) continue
    b.wait += dt
    if (!b.door.wants) b.due = false
    else if (b.wait > 0.25 && (b.wait > 14 || !comingIn.some((is) => is()))) { b.door.wants = 0; b.due = false }
  }
  if (room) before = room
}
/** Does this door open into that room? */
const nextTo = (d: Door, id: string) => { const r = house.rooms.find((q) => q.id === id); if (!r) return false; const x = d.hinge[0] + (d.along[0] * d.width) / 2, z = d.hinge[1] + (d.along[1] * d.width) / 2; return r.outline.some((a, i) => { const b = r.outline[(i + 1) % r.outline.length], dx = b[0] - a[0], dz = b[1] - a[1], q = dx * dx + dz * dz, t = Math.min(1, Math.max(0, ((x - a[0]) * dx + (z - a[1]) * dz) / q)); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t) < 0.3 }) }

/** Where the leaf is: from its hinge to its edge. */
export function leafLine(d: Door): [P2, P2] {
  const a = d.now * d.swing
  return [d.hinge, [d.hinge[0] + (d.along[0] * Math.cos(a) - d.out[0] * Math.sin(a)) * d.width, d.hinge[1] + (d.along[1] * Math.cos(a) - d.out[1] * Math.sin(a)) * d.width]]
}
/** A door only gets in your way while it's shut or moving. Standing open, you brush past it. */
export const inTheWay = (d: Door) => d.at < 1
