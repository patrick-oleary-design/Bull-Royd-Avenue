/**
 * The home file: everything needed to stand a house up, as plain data.
 *
 * It says what's there, never how to draw it, so any house can be written this
 * way and the same builder (build.ts) will make it. Every part also says how
 * sure we are of it, which is what the "what's guessed" view shows.
 *
 * Units are metres. Seen from above: +x is right and +z is down the plan, so
 * the street is at +z and walking in through the front door is −z.
 * y is up from the ground-floor carpet.
 */
export type P2 = [x: number, z: number]

/** How we know: the floor plan, a photo we measured, or a guess somebody should check. */
export type Sure = 'plan' | 'photo' | 'guess'

export interface Known { sure: Sure; note?: string }

export interface Level {
  id: 'ground' | 'first'
  name: string
  /** Height of the floor, and of the flat part of the ceiling. */
  floor: number
  ceiling: number
}

/** A stretch of wall, for the few places a room isn't simply floor to ceiling all round. */
export interface WallRun { from: P2; to: P2; y0: number; y1: number }

export interface Room extends Partial<Known> {
  id: string
  name: string
  level: Level['id']
  /** The inside faces of its walls. */
  outline: P2[]
  /** When the floor or ceiling isn't the whole outline (a stairwell). */
  floorOutline?: P2[]
  ceilingOutline?: P2[]
  /** When the walls aren't simply the outline, floor to ceiling. Each faces the side on its left hand… see `wall()`. */
  walls?: WallRun[]
  ceiling?: number
  /** Where the roof cuts the ceiling: it starts `at` this height at the wall and climbs until it's flat. */
  slopes?: { side: 'left' | 'back' | 'front'; line: number }[]
  skirting?: boolean
  pictureRail?: number
  /** No skirting along here: there's no floor. */
  void?: { x: [number, number]; z: [number, number] }
}

export interface Opening extends Known {
  id: string
  kind: 'door' | 'window' | 'arch'
  level: Level['id']
  /** The two faces of the wall it goes through, as lines on the plan. */
  near: [P2, P2]
  far: [P2, P2]
  y: [bottom: number, top: number]
  /** Windows: where the uprights and crossbars are, as fractions. */
  uprights?: number[]
  crossbars?: number[]
  /** Doors: which end it hangs from (0 or 1 along `near`), and how it stands. Degrees, + towards `near`. */
  hinge?: 0 | 1
  open?: number
}

/** A plain solid: a footprint and two heights. */
export interface Block extends Known {
  id: string
  /** What it's part of: 'built-in' (cupboards), 'fitting' (bath, worktops), 'outside'… */
  kind: 'built-in' | 'fitting' | 'structure' | 'outside'
  layer: 'ground' | 'first' | 'roof' | 'out'
  outline: P2[]
  y0: number
  y1: number
  tone?: Tone
  /** You can stand on it. */
  step?: boolean
  /** You can walk through it. */
  soft?: boolean
}

export interface Stairs extends Known {
  risers: number
  going: number
  /** The straight flight: from here (its bottom step's edge), going −z, between these x. */
  start: number
  x: [number, number]
  straight: number
  /** The turn: a square corner climbed in `winders` steps, then `top` more steps towards +x. */
  back: number
  winders: number
  top: number
}

export type Tone = 'wall' | 'floor' | 'ceiling' | 'trim' | 'stair' | 'outer' | 'roof' | 'grass' | 'paving' | 'road' | 'neighbour' | 'fitting'

export interface Home {
  id: string
  name: string
  place: { latitude: number; longitude: number; /** Compass bearing of +z (the way the front faces). */ facing: number }
  levels: Level[]
  rooms: Room[]
  openings: Opening[]
  blocks: Block[]
  stairs: Stairs
  shell: { level: Level['id']; outline: P2[]; y0: number; y1: number }[]
  roof: { planes: { points: [number, number, number][]; edge: number[]; own: boolean }[]; gables: [number, number, number][][]; thickness: number }
  ground: { y: number; patches: { outline: P2[]; tone: Tone; lift: number }[] }
  start: { at: P2; yaw: number }
  /** Where each reference photo was taken from, so you can stand there. */
  views: { id: string; name: string; at: [number, number, number]; yaw: number; pitch: number; fov: number }[]
}
