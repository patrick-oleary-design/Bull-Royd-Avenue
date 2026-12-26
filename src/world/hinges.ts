import type { P2 } from '../home/types'
import type { DoorLeaf } from '../home/build'
import { model } from './model'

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

/** Where the leaf is: from its hinge to its edge. */
export function leafLine(d: Door): [P2, P2] {
  const a = d.now * d.swing
  return [d.hinge, [d.hinge[0] + (d.along[0] * Math.cos(a) - d.out[0] * Math.sin(a)) * d.width, d.hinge[1] + (d.along[1] * Math.cos(a) - d.out[1] * Math.sin(a)) * d.width]]
}
/** A door only gets in your way while it's shut or moving. Standing open, you brush past it. */
export const inTheWay = (d: Door) => d.at < 1
