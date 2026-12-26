import type { Home } from './types'

type C3 = [number, number, number]
/**
 * The three times of day. Each has its own baked light, sky and glass. The
 * colours of the sky and sun are Stuck in 28B's (its `day`, `golden` and
 * `night`, in src/world/flightLight.ts); the light itself is this house's own.
 */
export interface Time {
  id: 'day' | 'golden' | 'night'
  name: string
  /** When it is, for the sun: day of the year, and hours GMT. At night there's a moon instead, in a direction. */
  day: number; hours: number; moon?: C3
  /** Brightness of the sun, of the sky at the horizon and overhead, and round the sun. */
  bake: { sun: C3; low: C3; high: C3; glow: C3 }
  /** Electric lights on? */
  lamps: boolean
  expose: { inside: number; floor: number; settle: number; outside: number; lift: number; curve: number }
  sky: { zenith: string; horizon: string; cloud: string; shade: string; clouds: number; sun: string; glow: number; stars: number }
  /** `seeIn`: how solid a window looks from the garden. `bright`: hedges and houses reflected in it. `door`: how well a glazed door shows the light behind it, from outside. */
  glass: { seeIn: number; bright: number; frostIn: C3; frostOut: C3; door: number }
}
export const TIMES: Time[] = [
  {
    id: 'day', name: 'Day', day: 80, hours: 10.25, lamps: false,
    bake: { sun: [13, 11.6, 9.6], low: [1.25, 1.3, 1.35], high: [0.72, 0.9, 1.2], glow: [0, 0, 0] },
    expose: { inside: 1.46, floor: 0.02, settle: 0.4, outside: 0.1, lift: 0.5, curve: 1 },
    sky: { zenith: '#3f7ad6', horizon: '#dbe6ef', cloud: '#ffffff', shade: '#b8c7e0', clouds: 0.55, sun: '#fff3e0', glow: 0.8, stars: 0 },
    glass: { seeIn: 0.74, bright: 1, frostIn: [0.78, 0.83, 0.86], frostOut: [0.26, 0.3, 0.31], door: 0.09 },
  },
  {
    // A quarter past seven on an evening in late April: it sets behind the back garden
    id: 'golden', name: 'Golden hour', day: 115, hours: 18.25, lamps: false,
    bake: { sun: [13.5, 6.6, 2.2], low: [0.72, 0.56, 0.46], high: [0.25, 0.33, 0.55], glow: [2.4, 1.15, 0.42] },
    expose: { inside: 1.3, floor: 0.012, settle: 0.12, outside: 0.165, lift: 0.3, curve: 1 },
    sky: { zenith: '#4a6bb5', horizon: '#f3c998', cloud: '#ffd7a3', shade: '#9e8fb8', clouds: 0.75, sun: '#ffb35c', glow: 1.6, stars: 0 },
    glass: { seeIn: 0.66, bright: 0.75, frostIn: [0.98, 0.8, 0.58], frostOut: [0.34, 0.28, 0.24], door: 0.16 },
  },
  {
    id: 'night', name: 'Night', day: 115, hours: 22, moon: [-0.5, 0.75, -0.3], lamps: true,
    bake: { sun: [0.021, 0.029, 0.05], low: [0.007, 0.009, 0.016], high: [0.004, 0.006, 0.014], glow: [0, 0, 0] },
    expose: { inside: 1.1, floor: 0.004, settle: 0.32, outside: 0.62, lift: 0.0015, curve: 0.62 },
    sky: { zenith: '#02040d', horizon: '#10152c', cloud: '#293357', shade: '#0d1226', clouds: 0.5, sun: '#9db8ff', glow: 0.18, stars: 1 },
    glass: { seeIn: 0.1, bright: 0.03, frostIn: [0.045, 0.055, 0.1], frostOut: [0.86, 0.66, 0.42], door: 0.95 },
  },
]
export const timeCalled = (id: string) => TIMES.find((t) => t.id === id)!

/** The lamps that are on, as the baker wants them: where, how big, how bright, and which way they face (0,0,0: every way). */
export const lampsAt = (home: Home, t: Time, era: string) => home.lamps.filter((l) => (t.lamps || l.always) && (!l.era || l.era === era)).map((l) => [...l.at, l.size, ...l.light, ...(l.facing ?? [0, 0, 0])])
/** What a clock on the wall would say, in minutes after midnight. (The hours above are GMT; from the end of March the clocks have gone forward.) */
export const clockTime = (t: Time) => Math.round((t.hours + (t.day > 87 && t.day < 302 ? 1 : 0)) * 60)
