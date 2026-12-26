import type { P2, Thing } from './types'

/** Where you'd sit on each kind of thing: across and forward from its middle, how high the seat is, and what you'd call it. */
export interface Seat { id: string; at: P2; y: number; yaw: number; name: string; era?: string }
const PLACES: Partial<Record<Thing['kind'], (t: Thing) => { x: number; z: number; y: number }[]>> = {
  settee: (t) => Array.from({ length: t.count ?? 1 }, (_, i) => ({ x: (i - ((t.count ?? 1) - 1) / 2) * 0.57, z: -0.02, y: 0.43 })),
  'spindle-chair': () => [{ x: 0, z: -0.02, y: 0.45 }],
  'desk-chair': () => [{ x: 0, z: 0, y: 0.48 }],
}
const NAMES: Partial<Record<Thing['kind'], (t: Thing) => string>> = { settee: (t) => ((t.count ?? 1) > 1 ? 'Sit on the sofa' : 'Sit in the armchair') }

export const seatsOf = (things: Thing[]): Seat[] => things.flatMap((t) => (PLACES[t.kind]?.(t) ?? []).map((p, i) => {
  const a = (t.yaw * Math.PI) / 180, c = Math.cos(a), n = Math.sin(a)
  // A camera looks along −z where furniture faces +z
  return { id: `${t.id}-seat-${i}`, at: [t.at[0] + p.x * c + p.z * n, t.at[1] - p.x * n + p.z * c] as P2, y: t.y + p.y, yaw: a + Math.PI, name: NAMES[t.kind]?.(t) ?? 'Sit down', era: t.era }
}))
