import type { Block, Home, Opening, P2, Room, Sure, Tone } from '../../home/types'
import measured from '../../../tools/measure/cameras.json'

/**
 * Bull Royd Avenue. The single source of truth for where everything is.
 *
 * Widths and positions: the estate agent's floor plan (81.75 pixels to the metre).
 * Heights: worked out from the photos (tools/measure).
 * Where a photo and the plan disagree, the photo wins, and the note says so.
 * docs/MEASUREMENTS.md has the reasoning. After changing anything: npm run bake
 */

// --- heights -------------------------------------------------------------
const G0 = 0
const G1 = 2.59 // 8'6", the ground-floor ceiling
const F0 = 2.78 // the landing carpet: 15 stairs up
const F1 = F0 + 2.55 // the flat of the upstairs ceiling
const LAND = -0.34 // the garden, below the ground-floor carpet

// --- walls, from the plan --------------------------------------------------
const FRONT = 7.03 // inside of the front wall (living room, bedroom 2)
const WING = 7.42 // inside of the front wall of the gable wing (porch, bedroom 3)
const OUT = 0.22 // outside walls are 22 cm
const HALL_R = 2.19 // hall side of the long wall down the middle…
const ROOM_L = 2.29 // …and the living-room side
const PARTY = 6.08 // our side of the wall we share with next door
const PARTY_UP = 6.06

const rect = (x0: number, z0: number, x1: number, z1: number): P2[] => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]

// --- stairs ------------------------------------------------------------------
const STAIR = { x: 0.79, start: 5.11, going: 0.19, turn: 3.4, back: 2.53, edge: 1.17 }
const WELL_FRONT = 4.67

const rooms: Room[] = [
  // Ground floor
  { id: 'porch', name: 'Porch', level: 'ground', outline: rect(1.16, 6.42, HALL_R, WING), skirting: true },
  { id: 'hall-cupboard', name: 'Hall cupboard', level: 'ground', outline: rect(0, 6.42, 1.06, WING) },
  {
    id: 'hall', name: 'Hall', level: 'ground', skirting: true, pictureRail: 1.98,
    outline: [[0.9, 2.86], [HALL_R, 2.86], [HALL_R, 6.3], [0, 6.3], [0, STAIR.turn], [0.9, STAIR.turn]],
    ceilingOutline: [[STAIR.edge, 2.86], [HALL_R, 2.86], [HALL_R, 6.3], [0, 6.3], [0, WELL_FRONT], [STAIR.edge, WELL_FRONT]],
    walls: [
      { from: [0.9, 2.86], to: [0.98, 2.86], y0: G0, y1: 2.4 },
      { from: [0.98, 2.86], to: [STAIR.edge, 2.86], y0: G0, y1: 2.58 },
      { from: [STAIR.edge, 2.86], to: [HALL_R, 2.86], y0: G0, y1: G1 },
      { from: [HALL_R, 2.86], to: [HALL_R, 6.3], y0: G0, y1: G1 },
      { from: [HALL_R, 6.3], to: [0, 6.3], y0: G0, y1: G1 },
      { from: [0, 6.3], to: [0, STAIR.start], y0: G0, y1: G1 },
      { from: [0, STAIR.start], to: [0, WELL_FRONT], y0: G0, y1: G1, plain: true },
      { from: [0, WELL_FRONT], to: [0, STAIR.turn], y0: G0, y1: F0, plain: true },
      { from: [0, STAIR.turn], to: [0, STAIR.back], y0: 1.66, y1: F0, plain: true },
      // Behind the turn. It has to stop at each stair: beyond them is the kitchen
      { from: [0, STAIR.back], to: [STAIR.x, STAIR.back], y0: 1.66, y1: F0, plain: true },
      { from: [STAIR.x, STAIR.back], to: [0.98, STAIR.back], y0: 2.4, y1: F0, plain: true },
      { from: [0.98, STAIR.back], to: [STAIR.edge, STAIR.back], y0: 2.588, y1: F0, plain: true },
      { from: [0.9, STAIR.turn], to: [0.9, 2.86], y0: G0, y1: 2.35 },
      { from: [STAIR.x, STAIR.turn], to: [0.9, STAIR.turn], y0: G0, y1: 2.2 },
      // The edges of the floor upstairs, seen from the stairs
      { from: [STAIR.edge, WELL_FRONT], to: [0, WELL_FRONT], y0: G1, y1: F0 },
      { from: [STAIR.edge, STAIR.back], to: [STAIR.edge, WELL_FRONT], y0: G1, y1: F0 },
    ],
  },
  { id: 'kitchen', name: 'Kitchen', level: 'ground', skirting: true, outline: [[0, 0], [HALL_R, 0], [HALL_R, 2.75], [0.9, 2.75], [0.9, 2.41], [0, 2.41]] },
  { id: 'pantry', name: 'Cupboard under the stairs', level: 'ground', outline: rect(0, 2.51, STAIR.x, 3.29), ceiling: 1.65, sure: 'guess' },
  {
    id: 'dining', name: 'Dining room', level: 'ground', skirting: true, carpet: 'fleur',
    outline: [[ROOM_L, 0], [PARTY, 0], [PARTY, 1.04], [5.61, 1.04], [5.61, 2.71], [PARTY, 2.71], [PARTY, 3.75], [ROOM_L, 3.75]],
  },
  {
    id: 'living', name: 'Living room', level: 'ground', skirting: true, carpet: 'fleur',
    outline: [[ROOM_L, 3.87], [PARTY, 3.87], [PARTY, 4.8], [5.56, 4.8], [5.56, 6.08], [PARTY, 6.08], [PARTY, FRONT], [ROOM_L, FRONT]],
  },
  { id: 'bay', name: 'Living room', level: 'ground', skirting: true, carpet: 'fleur', ceiling: 2.04, sure: 'photo', outline: [[3.35, FRONT], [4.97, FRONT], [4.5, 7.44], [3.82, 7.44]] },

  // First floor
  {
    id: 'landing', name: 'Landing', level: 'first', skirting: true, pictureRail: 1.92, slopes: [{ side: 'left', line: 0 }],
    outline: [[1.29, 1.62], [HALL_R, 1.62], [HALL_R, WELL_FRONT], [0, WELL_FRONT], [0, STAIR.back], [1.29, STAIR.back]],
    floorOutline: [[1.29, 1.62], [HALL_R, 1.62], [HALL_R, WELL_FRONT], [STAIR.edge, WELL_FRONT], [STAIR.edge, STAIR.back], [1.29, STAIR.back]],
    void: { x: [0, STAIR.edge], z: [STAIR.back, WELL_FRONT] },
  },
  { id: 'bathroom', name: 'Bathroom', level: 'first', outline: rect(0, 0, HALL_R, 1.5), slopes: [{ side: 'left', line: 0 }, { side: 'back', line: 0 }] },
  { id: 'toilet', name: 'Toilet', level: 'first', outline: rect(0, 1.62, 1.18, 2.41), slopes: [{ side: 'left', line: 0 }] },
  { id: 'bedroom-1', name: 'Bedroom 1', level: 'first', skirting: true, pictureRail: 1.92, outline: rect(ROOM_L, 0, PARTY_UP, 3.75), slopes: [{ side: 'back', line: 0 }] },
  {
    id: 'bedroom-2', name: 'Bedroom 2', level: 'first', skirting: true, pictureRail: 1.92, slopes: [{ side: 'front', line: FRONT }],
    outline: [[ROOM_L, 3.87], [PARTY_UP, 3.87], [PARTY_UP, 4.8], [5.56, 4.8], [5.56, 6.08], [PARTY_UP, 6.08], [PARTY_UP, FRONT], [ROOM_L, FRONT]],
  },
  { id: 'bedroom-3', name: 'Bedroom 3', level: 'first', skirting: true, pictureRail: 1.92, outline: rect(0, 4.8, HALL_R, WING), slopes: [{ side: 'left', line: 0 }], sure: 'photo', note: 'The plan draws the front flush upstairs and gives 2.27 m deep. The photos show the gable wing steps forward on both floors, so it is 2.62 m here.' },
]

// --- doors and windows -----------------------------------------------------
type More = Partial<Opening> & { sure: Sure }
/** Through a wall that runs across the plan (z is constant). `near` is the first z. */
const across = (id: string, kind: Opening['kind'], level: Opening['level'], x: [number, number], z: [number, number], y: [number, number], more: More): Opening => ({
  id, kind, level, near: [[x[0], z[0]], [x[1], z[0]]], far: [[x[0], z[1]], [x[1], z[1]]], y: level === 'first' ? [F0 + y[0], F0 + y[1]] : y, ...more,
})
/** Through a wall that runs up the plan (x is constant). */
const along = (id: string, kind: Opening['kind'], level: Opening['level'], x: [number, number], z: [number, number], y: [number, number], more: More): Opening => ({
  id, kind, level, near: [[x[0], z[0]], [x[0], z[1]]], far: [[x[1], z[0]], [x[1], z[1]]], y: level === 'first' ? [F0 + y[0], F0 + y[1]] : y, ...more,
})
const DOOR = 1.98 // 6'6"
const THIRDS = [0.33, 0.67]

const openings: Opening[] = [
  across('front-door', 'door', 'ground', [1.27, 2.06], [WING, WING + OUT], [0, 2.0], { sure: 'photo', name: 'front door', hinge: 1, open: 88, shut: true, outside: true }),
  across('porch-door', 'door', 'ground', [1.27, 2.06], [6.3, 6.42], [0, DOOR], { sure: 'photo', name: 'porch door', hinge: 1, open: 88 }),
  across('hall-cupboard-door', 'door', 'ground', [0.18, 0.93], [6.3, 6.42], [0, DOOR], { sure: 'plan', name: 'hall cupboard', hinge: 0, open: 96, shut: true }),
  across('hall-cupboard-window', 'window', 'ground', [0.2, 0.7], [WING, WING + OUT], [1.46, 2.0], { sure: 'photo' }),
  along('hall-dining-door', 'door', 'ground', [ROOM_L, HALL_R], [2.96, 3.71], [0, DOOR], { sure: 'photo', name: 'dining room door', hinge: 0, open: 100, note: 'The plan opens this into the hall. In the tour it sits flush on the dining room side, so it opens that way.' }),
  across('kitchen-door', 'door', 'ground', [0.91, 1.65], [2.75, 2.86], [0, DOOR], { sure: 'photo', name: 'kitchen door', hinge: 1, open: 90 }),
  across('pantry-door', 'door', 'ground', [0.12, 0.7], [2.41, 2.51], [0, 1.64], { sure: 'guess', name: 'cupboard under the stairs', hinge: 1, open: 98, shut: true, note: 'It looks almost full height in the tour, but the stairs are right above it.' }),
  along('side-door', 'door', 'ground', [0, -OUT], [1.3, 2.1], [0, 2.0], { sure: 'photo', name: 'side door', hinge: 0, open: 88, shut: true, outside: true }),
  across('kitchen-window', 'window', 'ground', [0.63, 1.62], [0, -OUT], [1.02, 1.99], { sure: 'photo', uprights: [0.5] }),
  across('dining-window', 'window', 'ground', [3.36, 4.94], [0, -OUT], [0.7, 2.04], { sure: 'photo', uprights: THIRDS }),
  across('arch', 'arch', 'ground', [2.86, 5.47], [3.75, 3.87], [0, 1.96], { sure: 'photo', carpet: 'fleur', note: 'The plan draws this 2.16 m wide. In the photos it is 2.6 m.' }),
  across('bay', 'arch', 'ground', [3.35, 4.97], [FRONT, FRONT], [0, 2.04], { sure: 'photo' }),
  { id: 'bay-left', kind: 'window', level: 'ground', near: [[3.4, 7.0736], [3.77, 7.3964]], far: [[3.29, 7.2797], [3.6694, 7.5385]], y: [0.66, 2.0], sure: 'photo' },
  { id: 'bay-middle', kind: 'window', level: 'ground', near: [[3.87, 7.44], [4.45, 7.44]], far: [[3.87, 7.6], [4.45, 7.6]], y: [0.66, 2.0], sure: 'photo' },
  { id: 'bay-right', kind: 'window', level: 'ground', near: [[4.92, 7.0736], [4.55, 7.3964]], far: [[5.03, 7.2797], [4.6506, 7.5385]], y: [0.66, 2.0], sure: 'photo' },

  across('bathroom-door', 'door', 'first', [1.39, 2.12], [1.5, 1.62], [0, DOOR], { sure: 'photo', name: 'bathroom door', hinge: 1, open: 88, note: 'The plan hangs it from the other side. The photo shows the hinges on the right.' }),
  along('toilet-door', 'door', 'first', [1.18, 1.29], [1.69, 2.33], [0, DOOR], { sure: 'plan', name: 'toilet door', hinge: 0, open: 88 }),
  along('bedroom-1-door', 'door', 'first', [ROOM_L, HALL_R], [1.9, 2.68], [0, DOOR], { sure: 'plan', name: 'Bedroom 1 door', hinge: 1, open: 172 }),
  along('bedroom-2-door', 'door', 'first', [ROOM_L, HALL_R], [3.92, 4.66], [0, DOOR], { sure: 'plan', name: 'Bedroom 2 door', hinge: 1, open: 172 }),
  across('bedroom-3-door', 'door', 'first', [1.27, 2.04], [4.8, WELL_FRONT], [0, DOOR], { sure: 'plan', name: 'Bedroom 3 door', hinge: 1, open: 88 }),
  along('bathroom-window', 'window', 'first', [0, -OUT], [0.74, 1.28], [1.05, 1.98], { sure: 'photo' }),
  along('toilet-window', 'window', 'first', [0, -OUT], [1.75, 2.17], [1.15, 1.98], { sure: 'photo' }),
  along('stair-window', 'window', 'first', [0, -OUT], [2.68, 3.34], [0.16, 1.29], { sure: 'photo', uprights: [0.5], note: 'The plan puts this 65 cm nearer the street. In the photos it is right in the corner, over the turn of the stairs.' }),
  across('bedroom-1-window', 'window', 'first', [3.36, 4.94], [0, -OUT], [0.74, 1.95], { sure: 'photo', uprights: THIRDS }),
  across('bedroom-2-window', 'window', 'first', [3.44, 5.04], [FRONT, FRONT + 0.21], [0.65, 1.92], { sure: 'photo', uprights: THIRDS }),
  across('bedroom-3-window', 'window', 'first', [0.53, 1.57], [WING, WING + OUT], [0.67, 1.87], { sure: 'photo', crossbars: [0.68] }),
]

// --- solid things that are on the plan ---------------------------------------
const block = (id: string, kind: Block['kind'], layer: Block['layer'], outline: P2[], y0: number, y1: number, sure: Sure, more: Partial<Block> = {}): Block => ({ id, kind, layer, outline, y0, y1, sure, ...more })

const blocks: Block[] = [
  // Cupboards built into the house
  block('wardrobes', 'built-in', 'first', rect(5.46, 0, PARTY_UP, 3.75), F0, F0 + 2.3, 'photo', { note: 'There in 2001 too.' }),
  block('bathroom-cupboard', 'built-in', 'first', rect(1.58, 0, HALL_R, 0.6), F0, F0 + 2.05, 'photo'),
  // Fittings drawn on the plan, as plain blocks
  block('worktop-side', 'fitting', 'ground', rect(0, 0, 0.6, 0.6), G0, 0.91, 'plan'),
  block('worktop-sink', 'fitting', 'ground', rect(0.6, 0, 1.66, 0.6), G0, 0.91, 'plan'),
  block('worktop-long', 'fitting', 'ground', rect(1.66, 0, HALL_R, 2.7), G0, 0.91, 'plan'),
  block('cooker', 'fitting', 'ground', rect(0, 0.62, 0.58, 1.2), G0, 0.91, 'plan'),
  block('bath', 'fitting', 'first', rect(0, 0, 1.56, 0.6), F0, F0 + 0.55, 'plan'),
  block('basin', 'fitting', 'first', rect(0, 0.78, 0.44, 1.36), F0, F0 + 0.85, 'plan'),
  block('toilet-pan', 'fitting', 'first', [[0.2, 1.86], [0.56, 1.86], [0.66, 1.94], [0.66, 2.12], [0.56, 2.2], [0.2, 2.2]], F0, F0 + 0.42, 'plan'),
  block('toilet-cistern', 'fitting', 'first', rect(0, 1.82, 0.2, 2.24), F0, F0 + 0.85, 'plan'),
  // The stone in the living room, before anybody painted it. Sizes from the photos; the corner unit's shape is the least certain
  block('front-surround', 'fitting', 'ground', rect(5.4, 4.77, 5.56, 6.13), G0, 0.875, 'photo', { finish: 'gritstone', hollows: [{ from: [5.4, 4.77], to: [5.4, 6.13], in: [
    { s: [0.13, 0.31], y: [0.36, 0.56], rise: 0.03, deep: 0.1 }, { s: [0.41, 0.99], y: [0.045, 0.69], rise: 0.055, deep: 0.1, finish: 'slab' }, { s: [1.09, 1.27], y: [0.36, 0.56], rise: 0.03, deep: 0.1 },
  ] }] }),
  block('front-shelf', 'fitting', 'ground', rect(5.355, 4.73, 5.56, 6.17), 0.875, 0.915, 'photo', { finish: 'slab' }),
  block('front-hearth', 'fitting', 'ground', [[5.4, 4.88], [5.13, 4.92], [5.13, 6.06], [5.4, 6.12]], G0, 0.045, 'photo', { finish: 'slab' }),
  block('low-unit', 'fitting', 'ground', rect(5.42, 3.87, PARTY, 4.77), G0, 0.36, 'photo', { finish: 'gritstone', hollows: [{ from: [5.42, 3.87], to: [5.42, 4.77], in: [{ s: [0.32, 0.67], y: [0.05, 0.345], deep: 0.36, finish: 'slab' }] }] }),
  block('low-unit-top', 'fitting', 'ground', rect(5.39, 3.87, PARTY, 4.77), 0.36, 0.4, 'photo', { finish: 'slab' }),
  block('corner-unit', 'fitting', 'ground', [[5.47, 6.13], [5.2, 6.6], [5.14, FRONT], [PARTY, FRONT], [PARTY, 6.08], [5.56, 6.08], [5.56, 6.13]], G0, 0.36, 'photo', { finish: 'gritstone', hollows: [{ from: [5.47, 6.13], to: [5.2, 6.6], in: [{ s: [0.07, 0.46], y: [0.1, 0.29], deep: 0.02, finish: 'slab' }] }] }),
  block('corner-unit-top', 'fitting', 'ground', [[5.45, 6.13], [5.17, 6.59], [5.11, FRONT], [PARTY, FRONT], [PARTY, 6.08], [5.56, 6.08], [5.56, 6.13]], 0.36, 0.4, 'photo', { finish: 'slab' }),
  block('back-surround', 'fitting', 'ground', rect(5.45, 1.02, 5.61, 2.74), G0, 0.87, 'photo', { finish: 'gritstone', hollows: [{ from: [5.45, 1.02], to: [5.45, 2.74], in: [
    { s: [0.12, 0.3], y: [0.44, 0.66], rise: 0.03, deep: 0.1 }, { s: [0.41, 1.34], y: [0.045, 0.79], deep: 0.06, finish: 'slab' }, { s: [1.42, 1.6], y: [0.44, 0.66], rise: 0.03, deep: 0.1 },
  ] }] }),
  block('back-shelf', 'fitting', 'ground', rect(5.4, 0.98, 5.61, 2.79), 0.87, 0.91, 'photo', { finish: 'slab' }),
  block('back-hearth', 'fitting', 'ground', [[5.45, 1.2], [5.19, 1.25], [5.19, 2.5], [5.45, 2.55]], G0, 0.045, 'photo', { finish: 'slab' }),
  // Outside
  block('front-step-top', 'outside', 'out', rect(1.12, 7.64, 2.41, 8.35), LAND, -0.07, 'photo', { tone: 'paving', step: true }),
  block('front-step', 'outside', 'out', rect(0.8, 7.64, 1.12, 8.35), LAND, -0.2, 'photo', { tone: 'paving', step: true }),
  block('side-step', 'outside', 'out', rect(-0.58, 1.25, -OUT, 2.15), LAND, -0.17, 'guess', { tone: 'paving', step: true, note: 'The side door opens onto the alley beside the garage, 34 cm below the floor. One step or two?' }),
  block('canopy', 'outside', 'out', rect(-0.12, 7.64, 2.38, 7.96), 2.23, 2.31, 'photo', { tone: 'trim' }),
  block('garage', 'outside', 'out', rect(-4.15, 3, -1.65, 8), LAND, 1.86, 'photo', { tone: 'neighbour', note: 'Position from the aerial photo. There in 2001 too.' }),
  block('chimney', 'outside', 'roof', rect(5.93, 3.1, 6.63, 3.92), 7.2, 9.05, 'photo', { tone: 'outer' }),
  block('kitchen-chimney', 'outside', 'roof', rect(0.15, 0.5, 0.6, 1.05), 5.34, 6.5, 'guess', { tone: 'outer' }),
]

// --- the garden, from the aerial photo ------------------------------------
const run = (id: string, points: P2[], thick: number, height: number, sure: Sure, tone: Tone = 'neighbour'): Block[] =>
  points.slice(1).map((b, i) => {
    const a = points[i]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    const nx = (-(b[1] - a[1]) / l) * (thick / 2), nz = ((b[0] - a[0]) / l) * (thick / 2)
    return block(`${id}-${i + 1}`, 'outside', 'out', [[a[0] - nx, a[1] - nz], [b[0] - nx, b[1] - nz], [b[0] + nx, b[1] + nz], [a[0] + nx, a[1] + nz]], LAND, LAND + height, sure, { tone })
  })
blocks.push(
  ...run('garden-wall', [[-4.2, 2.9], [-3.4, 0], [-2, -3.3], [-0.5, -7.5], [0.5, -10.8]], 0.22, 1.1, 'photo'),
  ...run('garden-fence', [[6.3, -0.24], [5.75, -2], [5.35, -5], [4.95, -8], [4.8, -10.8]], 0.06, 1.7, 'photo'),
  ...run('garden-end', [[0.5, -10.8], [4.8, -10.8]], 0.06, 1.7, 'guess'),
  ...run('front-hedge', [[-0.6, 12.9], [5.9, 12.9], [6.3, 7.4]], 0.6, 0.95, 'photo', 'grass'),
  ...run('drive-hedge', [[-4.6, 8], [-5.6, 13.6]], 0.7, 1.3, 'photo', 'grass'),
)

/** Next door, the other half of the pair: ours, mirrored. Without its later dormer and extension. */
const mirror = (p: P2): P2 => [2 * (PARTY + 0.2) - p[0], p[1]]
const shellUp: P2[] = [[-OUT, -OUT], [PARTY + 0.2, -OUT], [PARTY + 0.2, 7.24], [2.41, 7.24], [2.41, 7.64], [-OUT, 7.64]]
const next = shellUp.map(mirror)
blocks.push(
  block('next-door', 'outside', 'out', next, LAND, 4.95, 'photo', { tone: 'neighbour' }),
  block('other-side', 'outside', 'out', [[-6.4, 1.4], [-4.6, -2.9], [-3.1, -7.4], [-8.6, -10.6], [-12.6, -1.4]], LAND, 3.9, 'guess', { tone: 'neighbour' }),
)

// --- roof ----------------------------------------------------------------------
const EAVE = 4.85, PITCH = 0.72, LAP = 0.35
const L = -OUT - LAP, B = -OUT - LAP, Fr = 7.24 + LAP, WF = 7.74
const ridgeZ = (B + Fr) / 2
const y = (rise: number) => EAVE + rise * PITCH
const wingX = 1.095, wingR = 2.76
const half = (x: number, z: number, h: number): [number, number, number] => [x, h, z]
const X = PARTY + 0.2
const hipX = L + (ridgeZ - B)
const ridge = y(ridgeZ - B)
const valley = Fr - (wingX - L)
const planes: Home['roof']['planes'] = [
  { points: [half(L, B, EAVE), half(X, B, EAVE), half(X, ridgeZ, ridge), half(hipX, ridgeZ, ridge)], edge: [0], own: true },
  { points: [half(L, B, EAVE), half(hipX, ridgeZ, ridge), half(wingX, valley, y(wingX - L)), half(wingX, WF, y(wingX - L)), half(L, WF, EAVE)], edge: [3, 4], own: true },
  { points: [half(wingX, valley, y(wingX - L)), half(wingR, Fr, EAVE), half(wingR, WF, EAVE), half(wingX, WF, y(wingX - L))], edge: [1, 2], own: true },
  { points: [half(hipX, ridgeZ, ridge), half(X, ridgeZ, ridge), half(X, Fr, EAVE), half(wingR, Fr, EAVE), half(wingX, valley, y(wingX - L))], edge: [2], own: true },
]
const gable: [number, number, number][] = [half(-OUT, 7.64, 4.95), half(2.41, 7.64, 4.95), half(wingX, 7.64, 4.95 + 1.315 * PITCH)]
const flip = (p: [number, number, number]): [number, number, number] => [2 * X - p[0], p[1], p[2]]

const cam = measured.cameras as Record<string, { at: number[]; yaw: number; pitch: number; f: number }>
const view = (id: string, name: string) => ({
  id, name, at: cam[id].at as [number, number, number], yaw: cam[id].yaw, pitch: cam[id].pitch, fov: (2 * Math.atan(603 / cam[id].f) * 180) / Math.PI,
})

export const house: Home = {
  id: 'bull-royd-avenue',
  name: 'Bull Royd Avenue',
  place: { latitude: 53.8, longitude: -1.8, facing: 108.8 },
  levels: [
    { id: 'ground', name: 'Downstairs', floor: G0, ceiling: G1 },
    { id: 'first', name: 'Upstairs', floor: F0, ceiling: F1 },
  ],
  rooms,
  openings,
  blocks,
  stairs: { risers: 15, going: STAIR.going, start: STAIR.start, x: [0, STAIR.x], straight: 9, back: STAIR.back, winders: 3, top: 2, soffitFrom: 2.86, sure: 'photo', note: '15 rises of 18.5 cm: nine straight, three round the corner, two more, then the landing.' },
  things: [{ id: 'television', kind: 'tv-1990s', layer: 'ground', at: [5.63, 6.58], y: 0.4, yaw: -124, sure: 'guess', note: 'A 21-inch black set. What was yours like?' }],
  finishes: {
    fleur: { file: 'carpet.webp', size: [0.34, 0.3315], average: '#4b413c' },
    gritstone: { file: 'gritstone.webp', size: [1.32, 0.88], average: '#a9957c' },
    slab: { file: 'slab.webp', size: [0.7, 0.7], average: '#c3af96' },
    crt: { file: 'crt.webp', size: [1, 1], average: '#2c2e2b', fit: true },
  },
  heights: [
    { id: '1996', year: '1996', label: '4′7″', metres: 1.397 },
    { id: '2000', year: '2000', label: '5′5″', metres: 1.651 },
    { id: 'today', year: 'Today', label: '6′2″', metres: 1.88 },
  ],
  // The second stair from the top crosses the very corner of the kitchen ceiling. Nobody remembers a boxed-in bit, so there isn't one.
  overlaps: [{ room: 'kitchen', x: [0.88, 1.0], y: [2.2, 2.6], z: [2.5, 2.76] }],
  shell: [
    { level: 'ground', y0: LAND, y1: 2.68, outline: [[-OUT, -OUT], [X, -OUT], [X, 7.24], [5.0882, 7.24], [4.56, 7.6], [3.76, 7.6], [3.2318, 7.24], [2.41, 7.24], [2.41, 7.64], [-OUT, 7.64]] },
    { level: 'first', y0: 2.68, y1: 4.95, outline: shellUp },
  ],
  roof: { thickness: 0.15, planes: [...planes, ...planes.map((p) => ({ ...p, points: p.points.map(flip), own: false }))], gables: [gable, gable.map(flip)] },
  ground: {
    y: LAND,
    patches: [
      { outline: rect(-60, -60, 70, 80), tone: 'grass', lift: 0 },
      { outline: [[-4.5, 8], [-1.45, 8], [-1.45, 12.6], [-0.9, 14.6], [-6, 14.6]], tone: 'paving', lift: 0.012 },
      { outline: [[-1.65, -1.2], [-OUT, -1.2], [-OUT, 7.64], [0.8, 7.64], [0.8, 8.35], [-1.45, 8.35], [-1.65, 8.35]], tone: 'paving', lift: 0.012 },
      { outline: [[-60, 14.6], [70, 14.6], [70, 20.6], [-60, 20.6]], tone: 'road', lift: 0.008 },
    ],
  },
  start: { at: [-1.7, 14.3], yaw: -17 },
  views: [
    view('front', 'Front of house'), view('hall', 'Hall'), view('kitchen', 'Kitchen'), view('dining', 'Living room, back'), view('through', 'Back to front'),
    view('living', 'Living room, front'), view('landing', 'Landing'), view('bed1', 'Bedroom 1'), view('bed2', 'Bedroom 2'), view('bed3', 'Bedroom 3'), view('back', 'Back garden'),
  ],
}
