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

/** What something's made of: a repeating picture, and the colour it turns the light that bounces off it. */
export interface Finish { file: string; /** Metres the picture covers. */ size: [number, number]; average: string; /** Stretched over each surface instead of repeating. */ fit?: boolean; /** Shines by itself, this strongly: a screen. */ glow?: number; /** Glass for a door: see `Leaf.lights`. */ glass?: boolean }

export interface Known { sure: Sure; note?: string }

/**
 * A year the house can be shown in. The house is written down once. Anything
 * that was only there some of the time says which `era` it belongs to, and
 * walls say what else they've worn (`Coat.in`).
 */
export interface Era { id: string; name: string }

export interface Level {
  id: 'ground' | 'first'
  name: string
  /** Height of the floor, and of the flat part of the ceiling. */
  floor: number
  ceiling: number
}

/** A stretch of wall, for the few places a room isn't simply floor to ceiling all round. */
export interface WallRun { from: P2; to: P2; y0: number; y1: number; /** No picture rail here. */ plain?: boolean }

/** What's on a wall: paint, or a finish such as wallpaper. */
export interface Coat { colour?: string; finish?: string; /** What it was in other eras, by era. (`trim` and `rail`: a room's woodwork. Leave them out and it's white.) */ in?: Record<string, { colour?: string; finish?: string; trim?: string; rail?: string }> }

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
  /** A plaster moulding where the walls meet the ceiling: how far it comes down. */
  coving?: number
  /** The floor's finish (Home.finishes). */
  carpet?: string
  pictureRail?: number
  /** Every wall; `above` is over the picture rail, `trim` the skirting and frames, `rail` the picture rail. */
  paint?: Coat & Partial<Known> & { above?: Coat; trim?: string; rail?: string }
  /** Walls that are different from the rest, by their two ends. */
  coats?: (Coat & Partial<Known> & { from: P2; to: P2 })[]
  /** No skirting along here: there's no floor. */
  void?: { x: [number, number]; z: [number, number] }
}

/** Part of a door, from 0 to 1 across from the hinge and up from the floor. */
export interface Pane { x: [number, number]; y: [number, number]; /** Rises in a curve this much higher in the middle, in metres. */ arch?: number }
/** A door leaf: a frame, with panels sunk into it and glass let through it. */
export interface Leaf {
  panels?: (Pane & { raised?: boolean; mouldings?: number })[]
  /** `glass` is a finish: a drawing of the pane, clear where the picture is see-through. */
  lights?: (Pane & { glass: string })[]
  /** What it's made of: a finish (with a grain, which follows the timbers), or a colour. */
  finish?: string
  colour?: string
  /** Mouldings stand proud of the face (plastic doors) instead of sinking into it (joinery). */
  proud?: boolean
  handle: { kind: 'lever' | 'knob'; y: number; colour: string; plate?: boolean }
  letterbox?: number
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
  /** Which of the panes open (counting along, then up): they have a second frame. */
  openers?: number[]
  frosted?: boolean
  /** A ledge outside, and a hood over the top. */
  ledge?: boolean
  /** What the thickness of the wall is lined with. */
  lining?: Coat
  hood?: string
  /** What's on the floor in the opening. */
  carpet?: string
  /** Doors: what it's called, which end it hangs from (0 or 1 along `near`), and how far it opens, in degrees, towards `near`. */
  name?: string
  hinge?: 0 | 1
  open?: number
  /** Shut when you arrive. */
  shut?: boolean
  /** How the door itself is made. */
  leaf?: Leaf
  /** It shuts itself behind you once you've come through it and got as far as this room. */
  shutsFrom?: string
  /** It leads outdoors, so opening it lets daylight in (tools/bake gives each of these a light picture of its own). */
  outside?: boolean
}

/** A hollow in a face: how far along, how high, how deep, with a curved top if it has a `rise`. */
export interface Hollow { s: [number, number]; y: [number, number]; deep: number; rise?: number; finish?: string; tone?: Tone }

/** A thing that stands in the house (src/home/things.ts knows how to make each kind). */
export interface Thing extends Known {
  id: string
  kind: 'tv-1990s' | 'gas-fire' | 'speaker' | 'tapes' | 'cabinet-front' | 'framed' | 'mirror' | 'spider-plant' | 'pot-plant' | 'dish' | 'radiator' | 'pendant'
    | 'settee' | 'spindle-chair' | 'curtain' | 'curtain-pole' | 'chandelier' | 'corner-shelf' | 'lamp' | 'umbrella-plant' | 'hanging-plant' | 'vase-of-lilies' | 'clock' | 'hi-fi' | 'cd-tower' | 'videos'
    | 'bookshelf' | 'candlestick' | 'picket-fence' | 'picket-gate' | 'bush'
    | 'tv-1980s' | 'trestle-table' | 'double-bed' | 'wardrobe-fronts' | 'computer-desk' | 'keyboard-shelf' | 'desk-chair' | 'single-bed' | 'bunk-bed' | 'curtain-rail' | 'coat-hooks'
    | 'pine-bed' | 'pine-wardrobe' | 'chest-of-drawers' | 'letters'
  layer: Block['layer']
  /** Only there in this era. */
  era?: string
  /**
   * It can be moved, between how it is and how it'd be with these changes. `name` is what
   * moves; things with the same name move together. `use` is what E would do: [move it, put it back]. (Without it, something else moves it.)
   * `night`: it moves by itself when it gets dark. If it's the `yaw` that changes, it swings, like a gate,
   * and it's only in the way (`solid`) while it's shut.
   */
  moves?: { name: string; use?: [string, string]; to: Partial<Pick<Thing, 'at' | 'y' | 'yaw' | 'size' | 'tuck'>>; night?: boolean; seconds?: number }
  /** Curtains: which way they draw (−1 or 1 along their own width), and how something behind the hem pushes them: where along, how wide, how far, how high. */
  draw?: 1 | -1
  tuck?: [along: number, half: number, deep: number, high: number]
  at: P2
  y: number
  /** Degrees; 0 faces the street. */
  yaw: number
  size?: [number, number]
  colour?: string
  finish?: string
  /** Letters: which ones. */
  text?: string
  /** How many seats, shelves or arms. */
  count?: number
  /** You can't walk through it: half its width, how far it reaches back and forward, and how high. */
  solid?: [half: number, back: number, front: number, high: number]
}

/** A plain solid: a footprint and two heights. */
export interface Block extends Known {
  /** Only there in this era. */
  era?: string
  /** Glows when the lamps are on: colour and strength. */
  lit?: [string, number]
  id: string
  /** What it's part of: 'built-in' (cupboards), 'fitting' (bath, worktops), 'outside'… */
  kind: 'built-in' | 'fitting' | 'structure' | 'outside'
  layer: 'ground' | 'first' | 'roof' | 'out'
  outline: P2[]
  y0: number
  y1: number
  tone?: Tone
  finish?: string
  /** Hollows in its faces: niches, openings, panels. `from` and `to` are the ends of the face they're in. */
  hollows?: { from: P2; to: P2; in: Hollow[] }[]
  /** You can stand on it. */
  step?: boolean
  /** You can walk through it. */
  soft?: boolean
  /** Its colour, if it's painted. */
  colour?: string
  /** A hipped roof on top: how high, and what of. */
  roof?: { rise: number; finish: string }
}

export interface Stairs extends Known {
  /** What you walk on, the wall underneath, and the posts and rails (white, if it doesn't say). */
  tread: Coat
  paint?: Coat
  wood?: Coat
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
  /** The plaster under the last few steps starts here: behind it is another room, with a ceiling of its own. */
  soffitFrom: number
}

export type Tone = 'wall' | 'floor' | 'ceiling' | 'trim' | 'stair' | 'outer' | 'roof' | 'grass' | 'paving' | 'road' | 'neighbour' | 'fitting' | 'dark'

/** Somebody's height in a year you can visit. */
export interface Height { id: string; year: string; label: string; metres: number; /** Which house you find yourself in. */ era: string }

/** Somebody with four legs. (Only a dog knows how to be a dog so far: src/dog.) */
export interface Pet extends Known {
  id: string
  name: string
  coat: { dark: string; light: string }
  /** Favourite places to lie, as [x, y, z]. The first is where you'll find them. */
  beds: [number, number, number][]
}

export interface Home {
  id: string
  name: string
  place: { latitude: number; longitude: number; /** Compass bearing of +z (the way the front faces). */ facing: number }
  levels: Level[]
  rooms: Room[]
  openings: Opening[]
  blocks: Block[]
  things: Thing[]
  finishes: Record<string, Finish>
  stairs: Stairs
  /** Everything that gives light besides the sky. `light` is red, green, blue at one metre. */
  lamps: { id: string; at: [number, number, number]; size: number; light: [number, number, number]; facing?: [number, number, number]; /** On by day too. */ always?: boolean; era?: string }[]
  pets: Pet[]
  /** What there is to listen to, and the rooms you'd hear it properly in. `uri` is Spotify's name for an album or playlist. */
  music: { near: string[]; discs: { id: string; name: string; by: string; uri: string; colour: string }[] }
  /** Oldest first. */
  eras: Era[]
  heights: Height[]
  /** Where two rooms want the same bit of space (stairs over a ceiling). Light this room as if nothing were there. */
  overlaps: { room: string; x: [number, number]; y: [number, number]; z: [number, number] }[]
  /** The outside walls, as runs: walking along one, the outside is on your left… see `wall()`. */
  shell: { level: Level['id']; run: P2[]; y0: number; y1: number; finish?: string; tone?: Tone }[]
  /** The outline of each floor from above, for the plan. */
  footprint: Record<Level['id'], P2[]>
  roof: { planes: { points: [number, number, number][]; edge: number[]; own: boolean }[]; gables: [number, number, number][][]; thickness: number; finish?: string; gableFinish?: string; edgeColour?: string }
  /** Lengths of pipe, gutter and ridge: from, to, how thick, what colour. */
  pipes: { from: [number, number, number]; to: [number, number, number]; size: [number, number]; colour: string; layer: Block['layer'] }[]
  ground: { y: number; patches: { outline: P2[]; tone: Tone; lift: number; finish?: string; era?: string }[] }
  /** What's beyond the garden: roughly where things are, and nobody else's house in any detail. It's drawn soft and hazy (world/Far.tsx), and doesn't take part in the light. */
  far: {
    houses: { at: P2; /** Along the ridge, and front to back. */ size: P2; /** Which way the ridge runs: degrees, 0 is along x. */ yaw: number; plain?: boolean }[]
    hedges: { from: P2; to: P2; high: number }[]
    trees: { at: P2; r: number; high: number }[]
    /** As far as you can walk, with the side by our garden left out: the fence and gate look after that. */
    edge: P2[]
  }
  start: { at: P2; yaw: number }
  /** Where each reference photo was taken from, so you can stand there. */
  views: { id: string; name: string; at: [number, number, number]; yaw: number; pitch: number; fov: number }[]
}
