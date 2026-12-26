import type { Block, Home, Leaf, Opening, P2, Room, Sure, Thing } from '../../home/types'
import { arched, glazed, halfGlazed, oneOver } from '../../home/joinery'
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

// --- colours, as Patrick remembers them ---------------------------------------
const CREAM = '#f3e7cb'
/** The hall and stairs: orange in 2000, cream in 1996. */
const ORANGE = { colour: '#e0914c', in: { 1996: { colour: CREAM } } }
/** The two sets of papers: navy in 1996, blue-green by 2000. One for the alcoves, a busier one for the chimney breast. */
const PLAIN = { finish: 'teal', in: { 1996: { finish: 'lilies' } } }, PATTERNED = { finish: 'lace', in: { 1996: { finish: 'bouquets' } } }
/** Bedroom 2: royal blue and lime by 2000. In 1996 it was light blue, with the woodwork white. */
const BED2 = { blue: '#435cc9', lime: '#bde64a', curtain: '#3a51b4', pale: '#a9cdea' }

const rooms: Room[] = [
  // Ground floor
  { id: 'porch', name: 'Porch', level: 'ground', outline: rect(1.16, 6.42, HALL_R, WING), skirting: true },
  { id: 'hall-cupboard', name: 'Coat cupboard', level: 'ground', outline: rect(0, 6.42, 1.06, WING) },
  {
    id: 'hall', name: 'Hall', level: 'ground', skirting: true, pictureRail: 1.98, carpet: 'pile', paint: ORANGE,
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
  {
    id: 'dining', name: 'Dining room', level: 'ground', skirting: true, carpet: 'sprigs', coving: 0.1, paint: { colour: CREAM },
    coats: ([[[PARTY, 0], [PARTY, 1.04]], [[PARTY, 1.04], [5.61, 1.04]], [[5.61, 1.04], [5.61, 2.71]], [[5.61, 2.71], [PARTY, 2.71]], [[PARTY, 2.71], [PARTY, 3.75]]] as [P2, P2][]).map(([from, to]) => ({ from, to, ...PLAIN })),
    outline: [[ROOM_L, 0], [PARTY, 0], [PARTY, 1.04], [5.61, 1.04], [5.61, 2.71], [PARTY, 2.71], [PARTY, 3.75], [ROOM_L, 3.75]],
  },
  {
    id: 'living', name: 'Living room', level: 'ground', skirting: true, carpet: 'sprigs', coving: 0.1, paint: { colour: CREAM },
    coats: [
      { from: [PARTY, 3.87], to: [PARTY, 4.8], ...PLAIN }, { from: [PARTY, 4.8], to: [5.56, 4.8], ...PLAIN },
      { from: [5.56, 4.8], to: [5.56, 6.08], ...PATTERNED },
      { from: [5.56, 6.08], to: [PARTY, 6.08], ...PLAIN }, { from: [PARTY, 6.08], to: [PARTY, FRONT], ...PLAIN },
    ],
    outline: [[ROOM_L, 3.87], [PARTY, 3.87], [PARTY, 4.8], [5.56, 4.8], [5.56, 6.08], [PARTY, 6.08], [PARTY, FRONT], [ROOM_L, FRONT]],
  },
  { id: 'bay', name: 'Living room', level: 'ground', skirting: true, carpet: 'sprigs', paint: { colour: CREAM }, ceiling: 2.04, sure: 'photo', outline: [[3.35, FRONT], [4.97, FRONT], [4.5, 7.44], [3.82, 7.44]] },

  // First floor
  {
    id: 'landing', name: 'Landing', level: 'first', skirting: true, pictureRail: 1.92, carpet: 'pile', paint: { ...ORANGE, sure: 'guess', note: 'The same colours as the hall, carried on upstairs. Was it?' }, slopes: [{ side: 'left', line: 0 }],
    outline: [[1.29, 1.62], [HALL_R, 1.62], [HALL_R, WELL_FRONT], [0, WELL_FRONT], [0, STAIR.back], [1.29, STAIR.back]],
    floorOutline: [[1.29, 1.62], [HALL_R, 1.62], [HALL_R, WELL_FRONT], [STAIR.edge, WELL_FRONT], [STAIR.edge, STAIR.back], [1.29, STAIR.back]],
    void: { x: [0, STAIR.edge], z: [STAIR.back, WELL_FRONT] },
  },
  { id: 'bathroom', name: 'Bathroom', level: 'first', outline: rect(0, 0, HALL_R, 1.5), slopes: [{ side: 'left', line: 0 }, { side: 'back', line: 0 }] },
  { id: 'toilet', name: 'Toilet', level: 'first', outline: rect(0, 1.62, 1.18, 2.41), slopes: [{ side: 'left', line: 0 }] },
  { id: 'bedroom-1', name: 'Bedroom 1', level: 'first', skirting: true, pictureRail: 1.92, paint: { colour: '#b7b9bd' },
    coats: [{ from: [ROOM_L, 0], to: [ROOM_L, 3.75], finish: 'ditsy' }],
    outline: rect(ROOM_L, 0, PARTY_UP, 3.75), slopes: [{ side: 'back', line: 0 }] },
  {
    id: 'bedroom-2', name: 'Bedroom 2', level: 'first', skirting: true, pictureRail: 1.92, paint: { colour: BED2.blue, trim: BED2.lime, rail: BED2.blue, in: { 1996: { colour: BED2.pale } } }, slopes: [{ side: 'front', line: FRONT }],
    outline: [[ROOM_L, 3.87], [PARTY_UP, 3.87], [PARTY_UP, 4.8], [5.56, 4.8], [5.56, 6.08], [PARTY_UP, 6.08], [PARTY_UP, FRONT], [ROOM_L, FRONT]],
  },
  { id: 'bedroom-3', name: 'Bedroom 3', level: 'first', skirting: true, pictureRail: 1.92, paint: { colour: '#efa9bb', above: { colour: '#f6f4ef' } }, outline: rect(0, 4.8, HALL_R, WING), slopes: [{ side: 'left', line: 0 }], sure: 'photo', note: 'The plan draws the front flush upstairs and gives 2.27 m deep. The photos show the gable wing steps forward on both floors, so it is 2.62 m here.' },
]

/**
 * The doors. The ones in the 2025 tour are the ones that were there in the 1990s,
 * under black and white paint: varnished pine, as the inside of the toilet door still is.
 */
const BRASS = '#b08d3e', UPVC = '#eff1f0'
const DOWN: Leaf = { ...glazed('etched'), finish: 'pine', handle: { kind: 'lever', y: 0.42, colour: BRASS } }
const up = (n: 2 | 3): Leaf => ({ ...oneOver(n), finish: 'pine', handle: { kind: 'lever', y: 0.555, colour: BRASS } })
const CUPBOARD: Leaf = { ...oneOver(2), finish: 'pine', handle: { kind: 'knob', y: 0.5, colour: '#4a3a22' } }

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
  across('front-door', 'door', 'ground', [1.27, 2.06], [WING, WING + OUT], [0, 2.0], { sure: 'photo', name: 'front door', leaf: { ...arched('vine', 'vineLow'), colour: UPVC, letterbox: 0.425, handle: { kind: 'lever', y: 0.5, colour: '#c9b06a' } }, hinge: 1, open: 88, shut: true, outside: true, shutsFrom: 'hall' }),
  across('porch-door', 'door', 'ground', [1.27, 2.06], [6.3, 6.42], [0, DOOR], { sure: 'photo', name: 'porch door', leaf: DOWN, hinge: 1, open: 88 }),
  across('hall-cupboard-door', 'door', 'ground', [0.18, 0.93], [6.3, 6.42], [0, DOOR], { sure: 'plan', name: 'coat cupboard', leaf: CUPBOARD, hinge: 0, open: 96, shut: true }),
  across('hall-cupboard-window', 'window', 'ground', [0.2, 0.7], [WING, WING + OUT], [1.46, 2.0], { sure: 'photo', openers: [0], ledge: true }),
  along('hall-dining-door', 'door', 'ground', [ROOM_L, HALL_R], [2.96, 3.71], [0, DOOR], { sure: 'photo', name: 'dining room door', leaf: DOWN, hinge: 0, open: 168, note: 'The plan opens this into the hall. In the tour it sits flush on the dining room side, so it opens that way, right back against the wall: it has to, to get past the sofa.' }),
  across('kitchen-door', 'door', 'ground', [0.91, 1.65], [2.75, 2.86], [0, DOOR], { sure: 'photo', name: 'kitchen door', leaf: DOWN, hinge: 1, open: 90 }),
  along('side-door', 'door', 'ground', [0, -OUT], [1.3, 2.1], [0, 2.0], { sure: 'photo', name: 'side door', leaf: { ...halfGlazed('rippled'), colour: UPVC, handle: { kind: 'lever', y: 0.5, colour: '#c9a95a' } }, hinge: 0, open: 88, shut: true, outside: true }),
  across('kitchen-window', 'window', 'ground', [0.63, 1.62], [0, -OUT], [1.02, 1.99], { sure: 'photo', uprights: [0.5], openers: [0], ledge: true, hood: 'dash' }),
  across('dining-window', 'window', 'ground', [3.36, 4.94], [0, -OUT], [0.7, 2.04], { sure: 'photo', uprights: THIRDS, openers: [1], ledge: true, hood: 'dash' }),
  across('arch', 'arch', 'ground', [2.86, 5.47], [3.75, 3.87], [0, 1.96], { sure: 'photo', carpet: 'sprigs', lining: { finish: 'pine' }, note: 'The plan draws this 2.16 m wide. In the photos it is 2.6 m.' }),
  along('hatch', 'arch', 'ground', [ROOM_L, HALL_R], [0.13, 0.66], [0.91, 1.22], { sure: 'photo', note: 'Blocked up in the tour, but its frame is still there on the dining room side.' }),
  across('bay', 'arch', 'ground', [3.35, 4.97], [FRONT, FRONT], [0, 2.04], { sure: 'photo' }),
  { id: 'bay-left', kind: 'window', level: 'ground', near: [[3.4, 7.0736], [3.77, 7.3964]], far: [[3.29, 7.2797], [3.6694, 7.5385]], y: [0.66, 2.0], sure: 'photo' },
  { id: 'bay-middle', kind: 'window', openers: [0], level: 'ground', near: [[3.87, 7.44], [4.45, 7.44]], far: [[3.87, 7.6], [4.45, 7.6]], y: [0.66, 2.0], sure: 'photo' },
  { id: 'bay-right', kind: 'window', level: 'ground', near: [[4.92, 7.0736], [4.55, 7.3964]], far: [[5.03, 7.2797], [4.6506, 7.5385]], y: [0.66, 2.0], sure: 'photo' },

  across('bathroom-door', 'door', 'first', [1.39, 2.12], [1.5, 1.62], [0, DOOR], { sure: 'photo', name: 'bathroom door', leaf: up(2), hinge: 1, open: 88, note: 'The plan hangs it from the other side. The photo shows the hinges on the right.' }),
  along('toilet-door', 'door', 'first', [1.18, 1.29], [1.69, 2.33], [0, DOOR], { sure: 'plan', name: 'toilet door', leaf: up(2), hinge: 0, open: 88 }),
  along('bedroom-1-door', 'door', 'first', [ROOM_L, HALL_R], [2.87, 3.63], [0, DOOR], { sure: 'photo', name: 'Bedroom 1 door', leaf: up(3), hinge: 1, open: 93, note: 'The plan has it a metre further back, opposite the toilet. Patrick marked where it really was: next to Bedroom 2’s.' }),
  along('bedroom-2-door', 'door', 'first', [ROOM_L, HALL_R], [3.92, 4.66], [0, DOOR], { sure: 'plan', name: 'Bedroom 2 door', leaf: up(3), hinge: 1, open: 92, note: 'Straight out into the room: any further and it would hit the bunk beds.' }),
  across('bedroom-3-door', 'door', 'first', [1.27, 2.04], [4.8, WELL_FRONT], [0, DOOR], { sure: 'plan', name: 'Bedroom 3 door', leaf: up(3), hinge: 1, open: 88 }),
  along('bathroom-window', 'window', 'first', [0, -OUT], [0.74, 1.28], [1.05, 1.98], { sure: 'photo', openers: [0], frosted: true, ledge: true }),
  along('toilet-window', 'window', 'first', [0, -OUT], [1.75, 2.17], [1.15, 1.98], { sure: 'photo', openers: [0], frosted: true, ledge: true }),
  along('stair-window', 'window', 'first', [0, -OUT], [2.68, 3.34], [0.16, 1.29], { sure: 'photo', openers: [0], ledge: true, hood: 'dash', note: 'The plan puts this 65 cm nearer the street. In the photos it is right in the corner, over the turn of the stairs.' }),
  across('bedroom-1-window', 'window', 'first', [3.36, 4.94], [0, -OUT], [0.74, 1.95], { sure: 'photo', uprights: THIRDS, openers: [1], ledge: true }),
  across('bedroom-2-window', 'window', 'first', [3.44, 5.04], [FRONT, FRONT + 0.21], [0.65, 1.92], { sure: 'photo', uprights: THIRDS, openers: [1], ledge: true, lining: { colour: BED2.lime, in: { 1996: {} } } }),
  across('bedroom-3-window', 'window', 'first', [0.53, 1.57], [WING, WING + OUT], [0.67, 1.87], { sure: 'photo', openers: [0], ledge: true, hood: 'dash', note: 'One big pane in the 2008 street picture. The top opener came later.' }),
]

// --- solid things that are on the plan ---------------------------------------
const block = (id: string, kind: Block['kind'], layer: Block['layer'], outline: P2[], y0: number, y1: number, sure: Sure, more: Partial<Block> = {}): Block => ({ id, kind, layer, outline, y0, y1, sure, ...more })

/** A rough circle, for pots. */
const round = (x: number, z: number, r: number): P2[] => Array.from({ length: 10 }, (_, i) => [x + Math.cos((i / 10) * 2 * Math.PI) * r, z + Math.sin((i / 10) * 2 * Math.PI) * r])

const blocks: Block[] = [
  // Cupboards built into the house
  block('wardrobes', 'built-in', 'first', rect(5.46, 0, PARTY_UP, 3.75), F0, F0 + 2.3, 'photo'),
  block('bathroom-cupboard', 'built-in', 'first', rect(1.58, 0, HALL_R, 0.6), F0, F0 + 2.05, 'photo'),
  // The gable's roof comes down into this corner of bedroom 3
  block('boxed-corner', 'structure', 'first', rect(1.87, 6.7, HALL_R, WING), 5.09, F1, 'guess', { tone: 'ceiling' }),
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
  block('front-surround', 'fitting', 'ground', rect(5.4, 4.77, 5.56, 6.13), G0, 0.875, 'photo', { finish: 'buffstone', hollows: [{ from: [5.4, 4.77], to: [5.4, 6.13], in: [
    { s: [0.13, 0.31], y: [0.36, 0.56], rise: 0.03, deep: 0.1 }, { s: [0.41, 0.99], y: [0.045, 0.69], rise: 0.055, deep: 0.1, finish: 'crazy' }, { s: [1.09, 1.27], y: [0.36, 0.56], rise: 0.03, deep: 0.1 },
  ] }] }),
  block('front-shelf', 'fitting', 'ground', rect(5.355, 4.73, 5.56, 6.17), 0.875, 0.915, 'photo', { finish: 'buffslab' }),
  block('front-hearth', 'fitting', 'ground', [[5.4, 4.88], [5.13, 4.92], [5.13, 6.06], [5.4, 6.12]], G0, 0.045, 'photo', { finish: 'buffslab' }),
  block('low-unit', 'fitting', 'ground', rect(5.42, 3.87, PARTY, 4.77), G0, 0.36, 'photo', { finish: 'buffstone', hollows: [{ from: [5.42, 3.87], to: [5.42, 4.77], in: [{ s: [0.32, 0.67], y: [0.05, 0.345], deep: 0.36, finish: 'buffslab' }] }] }),
  block('low-unit-top', 'fitting', 'ground', rect(5.39, 3.87, PARTY, 4.77), 0.36, 0.4, 'photo', { finish: 'buffslab' }),
  block('corner-unit', 'fitting', 'ground', [[5.47, 6.13], [5.2, 6.6], [5.14, FRONT], [PARTY, FRONT], [PARTY, 6.08], [5.56, 6.08], [5.56, 6.13]], G0, 0.36, 'photo', { finish: 'buffstone', hollows: [{ from: [5.47, 6.13], to: [5.2, 6.6], in: [{ s: [0.07, 0.46], y: [0.1, 0.29], deep: 0.02, finish: 'buffslab' }] }] }),
  block('corner-unit-top', 'fitting', 'ground', [[5.45, 6.13], [5.17, 6.59], [5.11, FRONT], [PARTY, FRONT], [PARTY, 6.08], [5.56, 6.08], [5.56, 6.13]], 0.36, 0.4, 'photo', { finish: 'buffslab' }),
  block('back-surround', 'fitting', 'ground', rect(5.45, 1.02, 5.61, 2.74), G0, 0.87, 'photo', { finish: 'buffstone', hollows: [{ from: [5.45, 1.02], to: [5.45, 2.74], in: [
    { s: [0.12, 0.3], y: [0.44, 0.66], rise: 0.03, deep: 0.1 }, { s: [0.41, 1.34], y: [0.045, 0.79], deep: 0.06, finish: 'crazy' }, { s: [1.42, 1.6], y: [0.44, 0.66], rise: 0.03, deep: 0.1 },
  ] }] }),
  block('back-shelf', 'fitting', 'ground', rect(5.4, 0.98, 5.61, 2.79), 0.87, 0.91, 'photo', { finish: 'buffslab' }),
  block('back-hearth', 'fitting', 'ground', [[5.45, 1.2], [5.19, 1.25], [5.19, 2.5], [5.45, 2.55]], G0, 0.045, 'photo', { finish: 'crazy' }),
  // A pine cupboard in the alcove, under the bookshelves
  block('cabinet', 'fitting', 'ground', rect(5.67, 3.03, PARTY, 3.73), G0, 0.78, 'photo', { finish: 'pine' }),
  block('cabinet-top', 'fitting', 'ground', rect(5.64, 3.01, PARTY, 3.75), 0.78, 0.8, 'photo', { colour: '#4a2a1c' }),
  // Pine over the back window, and pine sills
  block('dining-lintel', 'structure', 'ground', rect(3.28, 0.001, 5.02, 0.035), 2.03, 2.125, 'photo', { finish: 'pine' }),
  block('dining-sill', 'structure', 'ground', rect(3.24, 0.001, 5.06, 0.1), 0.66, 0.702, 'photo', { finish: 'pine' }),
  block('bay-sill', 'structure', 'ground', [[3.36, 7.035], [3.823, 7.436], [4.497, 7.436], [4.96, 7.035], [4.83, 7.035], [4.455, 7.345], [3.865, 7.345], [3.49, 7.035]], 0.628, 0.662, 'photo', { finish: 'pine' }),
  // Outside
  block('front-step-top', 'outside', 'out', rect(1.12, 7.64, 2.41, 8.35), LAND, -0.07, 'photo', { finish: 'flag', step: true }),
  block('front-step', 'outside', 'out', rect(0.8, 7.64, 1.12, 8.35), LAND, -0.2, 'photo', { finish: 'flag', step: true }),
  block('side-step', 'outside', 'out', rect(-0.52, 1.25, -OUT, 2.15), LAND, -0.12, 'photo', { finish: 'flag', step: true, note: 'There are steps by the wall in the 2008 street picture.' }),
  block('side-step-low', 'outside', 'out', rect(-0.82, 1.25, -0.52, 2.15), LAND, -0.23, 'photo', { finish: 'flag', step: true }),
  block('canopy', 'outside', 'out', rect(-0.12, 7.64, 2.38, 7.96), 2.2, 2.32, 'photo', { colour: '#e9e9e6' }),
  block('canopy-lead', 'outside', 'out', rect(-0.15, 7.64, 2.41, 7.99), 2.32, 2.345, 'photo', { colour: '#a7abad' }),
  ...[0.02, 1.13, 2.24].map((x, i) => block(`canopy-bracket-${i}`, 'outside', 'out', rect(x, 7.64, x + 0.07, 7.84), 2.06, 2.2, 'photo', { colour: '#dfe0dc' })),
  // Over the bay: a white board, a moulding, and a lead top
  block('bay-moulding', 'outside', 'ground', [[3.06, 7.24], [3.7, 7.7], [4.62, 7.7], [5.26, 7.24]], 2.24, 2.34, 'photo', { colour: '#e9e9e6' }),
  block('bay-lead', 'outside', 'ground', [[3.03, 7.24], [3.69, 7.72], [4.63, 7.72], [5.29, 7.24]], 2.34, 2.365, 'photo', { colour: '#a7abad' }),
  block('bay-ledge', 'outside', 'ground', [[3.1, 7.24], [3.71, 7.68], [4.61, 7.68], [5.22, 7.24], [5.0882, 7.24], [4.56, 7.6], [3.76, 7.6], [3.2318, 7.24]], 0.6, 0.655, 'photo', { colour: '#eceded' }),
  // The garage: pebbly concrete panels, a white ribbed door, dark red timber
  block('garage-roof', 'outside', 'out', rect(-4.25, 2.95, -1.55, 8.06), 1.86, 1.9, 'photo', { colour: '#5b5853' }),
  block('garage-door', 'outside', 'out', rect(-3.92, 8, -1.88, 8.03), LAND, 1.62, 'photo', { finish: 'ribbed' }),
  ...[-4.17, -1.88].map((x, i) => block(`garage-post-${i}`, 'outside', 'out', rect(x, 8, x + 0.25, 8.05), LAND, 1.62, 'photo', { colour: '#5a2f2c' })),
  block('garage-board', 'outside', 'out', rect(-4.25, 8, -1.55, 8.09), 1.62, 1.95, 'photo', { colour: '#5a2f2c' }),
  block('garage', 'outside', 'out', rect(-4.15, 3, -1.65, 8), LAND, 1.86, 'photo', { finish: 'dash', note: 'Position from the aerial photo. There in 2001 too.' }),
  block('chimney', 'outside', 'roof', rect(5.93, 3.1, 6.63, 3.92), 7.2, 9.0, 'photo', { finish: 'dash' }),
  block('chimney-cap', 'outside', 'roof', rect(5.87, 3.04, 6.69, 3.98), 9.0, 9.08, 'photo', { finish: 'dressing' }),
  ...[3.28, 3.56].flatMap((z, i) => [6.1, 6.36].map((x, j) => block(`chimney-pot-${i}${j}`, 'outside', 'roof', round(x, z, 0.1), 9.08, 9.42, 'photo', { colour: '#a5583f' }))),
  block('kitchen-chimney', 'outside', 'roof', rect(0.15, 0.5, 0.6, 1.05), 5.34, 6.45, 'photo', { finish: 'dash' }),
  block('kitchen-chimney-cap', 'outside', 'roof', rect(0.08, 0.43, 0.67, 1.12), 6.45, 6.53, 'photo', { finish: 'dressing' }),
]

// --- the garden, from the aerial photo ------------------------------------
const run = (id: string, points: P2[], thick: number, height: number, sure: Sure, how: Partial<Block> = {}): Block[] =>
  points.slice(1).map((b, i) => {
    const a = points[i]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    const nx = (-(b[1] - a[1]) / l) * (thick / 2), nz = ((b[0] - a[0]) / l) * (thick / 2)
    return block(`${id}-${i + 1}`, 'outside', 'out', [[a[0] - nx, a[1] - nz], [b[0] - nx, b[1] - nz], [b[0] + nx, b[1] + nz], [a[0] + nx, a[1] + nz]], LAND, LAND + height, sure, how)
  })
blocks.push(
  ...run('garden-wall', [[-4.2, 2.9], [-3.4, 0], [-2, -3.3], [-0.5, -7.5], [0.5, -10.8]], 0.22, 1.1, 'photo', { finish: 'walling' }),
  ...run('garden-fence', [[6.3, -0.24], [5.75, -2], [5.35, -5], [4.95, -8], [4.8, -10.8]], 0.06, 1.7, 'photo', { finish: 'fence', era: '2000' }),
  // Posts for the gate by the garage
  block('gatepost-house', 'outside', 'out', rect(-0.32, 7.53, -0.235, 7.61), LAND, LAND + 1.3, 'photo', { finish: 'darkwood' }), block('gatepost-garage', 'outside', 'out', rect(-1.645, 7.53, -1.565, 7.61), LAND, LAND + 1.3, 'photo', { finish: 'darkwood' }),
  block('kerb-left', 'outside', 'out', rect(-24, 16.28, -5.6, 16.4), LAND, LAND + 0.07, 'photo', { finish: 'flag', soft: true }), block('kerb-right', 'outside', 'out', rect(-0.7, 16.28, 24, 16.4), LAND, LAND + 0.07, 'photo', { finish: 'flag', soft: true }),
  ...run('front-hedge', [[-0.6, 12.9], [5.9, 12.9], [6.3, 7.4]], 0.6, 0.95, 'photo', { finish: 'hedge' }),
  ...run('drive-hedge', [[-4.9, 8], [-5.8, 13]], 0.7, 1.1, 'photo', { finish: 'hedge' }),
)

/** A run of low picket fence. */
const picket = (id: string, points: P2[], h: number, how: Partial<Thing> = {}): Thing[] => points.slice(1).map((b, i) => {
  const a = points[i], l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return { id: `${id}-${i + 1}`, kind: 'picket-fence', layer: 'out', at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], y: LAND, yaw: (Math.atan2(a[1] - b[1], b[0] - a[0]) * 180) / Math.PI, size: [l, h], sure: 'photo', solid: [l / 2, 0.05, 0.03, h], ...how }
})
/** The path down the left of the garden to the gate: three feet wide, along the wall. It starts at the back of the house, or where the patio stops. */
const path = (from: P2): P2[] => { const w: P2[] = [from, [-2, -3.3], [-0.5, -7.5], [0.5, -10.74]]; return [...w.map(([x, z]): P2 => [x + 0.12, z]), ...w.reverse().map(([x, z]): P2 => [x + 1.12, z])] }

/** Next door, the other half of the pair: ours, mirrored. Without its later dormer and extension. */
const mirror = (p: P2): P2 => [2 * (PARTY + 0.2) - p[0], p[1]]
const shellUp: P2[] = [[-OUT, -OUT], [PARTY + 0.2, -OUT], [PARTY + 0.2, 7.24], [2.41, 7.24], [2.41, 7.64], [-OUT, 7.64]]
const next = shellUp.map(mirror)
blocks.push(
  block('next-door', 'outside', 'out', next, LAND, 4.95, 'photo', { finish: 'dash' }),
  block('other-side', 'outside', 'out', [[-6.4, 1.4], [-4.6, -2.9], [-3.1, -7.4], [-8.6, -10.6], [-12.6, -1.4]], LAND, 3.9, 'guess', { finish: 'dash', roof: { rise: 2.7, finish: 'tiles' } }),
)

// The stone at the corners of the gable wing: long and short, a hair proud of the pebble-dash
const corner = (id: string, x: number, side: 1 | -1, flank: boolean): Block[] => Array.from({ length: 16 }, (_, i) => {
  const y = -0.04 + i * 0.312, w = i % 2 ? 0.2 : 0.29, top = Math.min(4.9, y + 0.312)
  const front = block(`${id}-${i}`, 'outside', i < 9 ? 'ground' : 'first', side > 0 ? rect(x, 7.64, x + w, 7.652) : rect(x - w, 7.64, x, 7.652), y, top, 'photo', { finish: 'dressing' })
  return flank ? [front, block(`${id}-side-${i}`, 'outside', i < 9 ? 'ground' : 'first', rect(x - 0.012, 7.652 - (0.49 - w), x, 7.652), y, top, 'photo', { finish: 'dressing' })] : [front]
}).flat()
const ours: Block[] = [
  ...corner('corner-left', -OUT, 1, true), ...corner('corner-right', 2.41, -1, false),
  // Big stones where the gable meets the eaves, and a small stone diamond
  block('kneeler-left', 'outside', 'first', rect(-0.42, 7.64, 0.2, 7.7), 4.62, 4.9, 'photo', { finish: 'dressing' }),
  block('kneeler-right', 'outside', 'first', rect(1.99, 7.64, 2.62, 7.7), 4.62, 4.9, 'photo', { finish: 'dressing' }),
]
blocks.push(...ours)
// The same on next door, with windows you can't see into
const theirs = (b: Block): Block => ({ ...b, id: `${b.id}-next`, layer: 'out', outline: b.outline.map(mirror) })
blocks.push(...[...ours, ...blocks.filter((b) => /^(canopy|bay-)/.test(b.id))].filter((b) => !b.id.includes('-side-')).map(theirs))
const blind = (id: string, x0: number, x1: number, y0: number, y1: number, z: number, out: 1 | -1, lights: number, colour = '#39434a'): Block[] => {
  const [a, b] = [mirror([x1, 0])[0], mirror([x0, 0])[0]], w = (b - a) / lights, at = (d: number, e: number): [number, number] => (out > 0 ? [z + d, z + e] : [z - e, z - d])
  const [z0, z1] = at(0.001, 0.025), [g0, g1] = at(0.02, 0.028)
  return [
    block(`${id}-frame`, 'outside', 'out', rect(a, z0, b, z1), y0, y1, 'photo', { colour: '#eef0ef' }),
    ...Array.from({ length: lights }, (_, i) => block(`${id}-glass-${i}`, 'outside', 'out', rect(a + i * w + 0.06, g0, a + (i + 1) * w - 0.06, g1), y0 + 0.07, y1 - 0.07, 'photo', { colour })),
    block(`${id}-ledge`, 'outside', 'out', rect(a - 0.05, at(0, 0.06)[0], b + 0.05, at(0, 0.06)[1]), y0 - 0.05, y0, 'photo', { colour: '#eceded' }),
  ]
}
blocks.push(
  ...blind('next-bed-2', 3.44, 5.04, F0 + 0.65, F0 + 1.92, 7.24, 1, 3), ...blind('next-bed-3', 0.53, 1.57, F0 + 0.67, F0 + 1.87, 7.64, 1, 1), ...blind('next-door-door', 1.27, 2.06, 0, 2.0, 7.64, 1, 1, '#e4e6e5'),
  ...blind('next-bed-1', 3.36, 4.94, F0 + 0.74, F0 + 1.95, -OUT, -1, 3), ...blind('next-dining', 3.36, 4.94, 0.7, 2.04, -OUT, -1, 3), ...blind('next-kitchen', 0.63, 1.62, 1.02, 1.99, -OUT, -1, 2),
  // Their bay, solid
  block('next-bay-stone', 'outside', 'out', ([[3.2318, 7.24], [3.76, 7.6], [4.56, 7.6], [5.0882, 7.24]] as P2[]).map(mirror), LAND, 0.6, 'photo', { finish: 'walling' }),
  block('next-bay', 'outside', 'out', ([[3.2318, 7.24], [3.76, 7.6], [4.56, 7.6], [5.0882, 7.24]] as P2[]).map(mirror), 0.6, 2.24, 'photo', { colour: '#eef0ef' }),
  ...([[[3.2318, 7.24], [3.76, 7.6]], [[4.56, 7.6], [5.0882, 7.24]]] as [P2, P2][]).map(([a, b], i) => {
    const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(d[0], d[1]), n = [-d[1] / l, d[0] / l], at = (k: number, e: number): P2 => [a[0] + d[0] * k + n[0] * e, a[1] + d[1] * k + n[1] * e]
    return block(`next-bay-glass-${i}`, 'outside', 'out', [at(0.2, 0), at(0.84, 0), at(0.84, 0.006), at(0.2, 0.006)].map(mirror), 0.74, 1.94, 'photo', { colour: '#39434a' })
  }),
  block('next-bay-glass', 'outside', 'out', ([[3.86, 7.6], [4.46, 7.6], [4.46, 7.606], [3.86, 7.606]] as P2[]).map(mirror), 0.74, 1.94, 'photo', { colour: '#39434a' }),
  // Air bricks
  ...([[-0.234, 6.9, 4.45], [-0.234, 6.9, 2.15], [-0.234, 0.5, 4.5], [-0.234, 1.55, 4.62]] as const).map(([x, z, y], i) => block(`air-brick-${i}`, 'outside', i === 1 ? 'ground' : 'first', rect(x, z, -OUT, z + 0.22), y, y + 0.2, 'photo', { colour: '#b9b4a8' })),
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

const bayRun: P2[] = [[3.2318, 7.24], [3.76, 7.6], [4.56, 7.6], [5.0882, 7.24]]

/**
 * The back field: all the houses in the ring back on to it. Taken roughly off an aerial
 * picture, turned to line up with the plan. Two hedges near our gate are real ones, with
 * light on them; everything else is only an impression.
 */
const FIELD: P2[] = [[4.9, -11], [7.8, -12.7], [17, -13.6], [26, -13.9], [33.5, -14.3], [42, -14.4], [51, -15.2], [50.9, -22.5], [51.6, -28], [48.6, -40.7], [42.6, -56.4], [31.3, -50.2], [20.5, -44.2], [11, -37.4], [2.5, -31.8], [-1, -24.8], [-1.9, -19.2], [-1.7, -14], [-0.35, -11]]
blocks.push(...run('field-hedge-right', [[4.95, -11.25], [7.8, -13.05], [17, -13.95]], 0.7, 1.35, 'photo', { finish: 'hedge' }), ...run('field-hedge-left', [[-0.5, -11.1], [-2, -14], [-2.25, -19.3]], 0.6, 1.5, 'photo', { finish: 'hedge' }))
const far: Home['far'] = {
  houses: ([[23.4, 3, 13.7, 8.2, 0], [43.2, 3.7, 13.7, 9, -3], [61, -0.5, 14, 13, -143], [71.2, -15.8, 13.5, 9, -99], [70.1, -34.3, 14, 9, -49], [61.7, -52.3, 14.5, 9, -74], [59.4, -70.7, 15, 9, -91], [33.1, -78.5, 14, 11, -118], [18.3, -63.7, 16, 9, -141], [0.9, -54.4, 17, 8.5, -154], [-16.1, -40.3, 16, 9, -119], [-21.7, -21.9, 17, 8, -81]] as const).map(([x, z, w, d, yaw]) => ({ at: [x, z], size: [w, d], yaw })),
  hedges: FIELD.slice(2, 16).map((from, i): Home['far']['hedges'][number] => ({ from, to: FIELD[i + 3], high: [1.5, 1.9, 1.4, 1.7][i % 4] })),
  trees: [[14, -31.5, 3.4, 7], [16.5, -40.5, 2.2, 4.6], [30, -52.5, 2.6, 5], [43.5, -59, 3, 6.5], [51.5, -45, 2.8, 5.5], [53.5, -33, 2.4, 5], [54, -18.5, 2, 4], [38, -12.4, 1.8, 3.6], [27.5, -12, 2.4, 4.4], [19, -11, 2.7, 5.2], [-5.5, -27, 2.8, 5.6], [4.5, -36.5, 2, 4]].map(([x, z, r, high]) => ({ at: [x, z], r, high })),
  edge: FIELD,
}

const BLACK = '#33322f', RIDGE = '#8d6353'
const other = 2 * X
const pipes: Home['pipes'] = [
  // Gutters along the eaves
  ...([[[L - 0.05, 4.8, B], [L - 0.05, 4.8, WF - 0.1]], [[L, 4.8, B - 0.05], [other - L, 4.8, B - 0.05]], [[wingR, 4.8, Fr + 0.05], [other - wingR, 4.8, Fr + 0.05]]] as [[number, number, number], [number, number, number]][]).map(([from, to]) => ({ from, to, size: [0.11, 0.08] as [number, number], colour: BLACK, layer: 'roof' as const })),
  // Downpipes: by the stair window with its vent through the roof, the back corner, and the line between the two houses
  { from: [-0.29, LAND, 2.44], to: [-0.29, 4.75, 2.44], size: [0.1, 0.1], colour: BLACK, layer: 'out' }, { from: [-0.29, 5.0, 2.44], to: [-0.29, 5.75, 2.44], size: [0.09, 0.09], colour: BLACK, layer: 'roof' },
  { from: [0.3, LAND, -0.28], to: [0.3, 4.75, -0.28], size: [0.07, 0.07], colour: BLACK, layer: 'out' }, { from: [6.2, LAND, 7.29], to: [6.2, 4.75, 7.29], size: [0.07, 0.07], colour: BLACK, layer: 'out' },
  // Ridge and hip tiles
  ...([[[hipX, ridge, ridgeZ], [other - hipX, ridge, ridgeZ]], [[L, EAVE, B], [hipX, ridge, ridgeZ]], [[wingX, y(wingX - L), valley], [hipX, ridge, ridgeZ]], [[other - L, EAVE, B], [other - hipX, ridge, ridgeZ]], [[other - wingX, y(wingX - L), valley], [other - hipX, ridge, ridgeZ]], [[wingX, y(wingX - L), WF], [wingX, y(wingX - L), valley]], [[other - wingX, y(wingX - L), WF], [other - wingX, y(wingX - L), valley]]] as [[number, number, number], [number, number, number]][]).map(([from, to]) => ({ from, to, size: [0.17, 0.07] as [number, number], colour: RIDGE, layer: 'roof' as const })),
  // The ends of the rafters, showing under the eaves
  ...Array.from({ length: 18 }, (_, i) => ({ from: [L + 0.02, 4.72, B + 0.35 + i * 0.44] as [number, number, number], to: [-OUT, 4.92, B + 0.35 + i * 0.44] as [number, number, number], size: [0.05, 0.1] as [number, number], colour: '#6b645a', layer: 'roof' as const })),
  ...Array.from({ length: 14 }, (_, i) => ({ from: [L + 0.45 + i * 0.44, 4.72, B + 0.02] as [number, number, number], to: [L + 0.45 + i * 0.44, 4.92, -OUT] as [number, number, number], size: [0.05, 0.1] as [number, number], colour: '#6b645a', layer: 'roof' as const })),
  ...Array.from({ length: 8 }, (_, i) => ({ from: [2.95 + i * 0.44, 4.72, Fr - 0.02] as [number, number, number], to: [2.95 + i * 0.44, 4.92, 7.24] as [number, number, number], size: [0.05, 0.1] as [number, number], colour: '#6b645a', layer: 'roof' as const })),
]

// --- lights ---------------------------------------------------------------------
const ceilings: [id: string, x: number, z: number, up: boolean, power: number][] = [
  ['porch', 1.66, 6.92, false, 0.45], ['hall', 1.5, 4.5, false, 0.85], ['kitchen', 1.15, 1.4, false, 1], ['dining', 3.95, 1.87, false, 1.1], ['living', 3.95, 5.45, false, 1.1],
  ['landing', 1.75, 3.1, true, 0.8], ['bathroom', 1.0, 0.95, true, 0.7], ['toilet', 0.66, 2.02, true, 0.4], ['bedroom-1', 3.85, 1.87, true, 1], ['bedroom-2', 3.95, 5.4, true, 1], ['bedroom-3', 1.1, 6.05, true, 0.8],
]
const WARM = [1.18, 0.74, 0.37], STREET: P2 = [-6.7, 15.75]
const pendants: Home['things'] = ceilings.map(([id, x, z, up], i) => ({ id: `light-${id}`, kind: id === 'living' || id === 'dining' ? 'chandelier' : 'pendant', layer: up ? 'first' : 'ground', at: [x, z], y: up ? F1 : G1, yaw: 0, sure: id === 'living' || id === 'dining' ? 'photo' : 'guess', note: i ? undefined : 'Plain shades, except in the living and dining rooms. What were they really?' }))
const lamps: Home['lamps'] = [
  ...ceilings.map(([id, x, z, up, power]): Home['lamps'][number] => ({ id, at: [x, (up ? F1 : G1) - 0.36, z], size: 0.12, light: [WARM[0] * power, WARM[1] * power, WARM[2] * power] })),
  { id: 'sofa-lamp', at: [2.43, 1.5, 6.89], size: 0.05, light: [0.34, 0.2, 0.09] }, { id: 'mantel-lamp', at: [5.46, 1.2, 5.99], size: 0.05, light: [0.26, 0.15, 0.065] },
  { id: 'fire', at: [5.24, 0.3, 1.895], size: 0.1, light: [0.42, 0.13, 0.03], facing: [-1, 0, 0], always: true },
  { id: 'monitor', at: [5.52, 1.03, 0.505], size: 0.1, light: [0.045, 0.085, 0.08], facing: [-1, 0, 0], always: true, era: '2000' },
  // An orange street lamp, as they all were
  { id: 'street', at: [STREET[0] + 0.55, 4.62, STREET[1] - 0.55], size: 0.15, light: [11, 5.2, 1.0] },
]
pipes.push({ from: [STREET[0], LAND, STREET[1]], to: [STREET[0], 4.7, STREET[1]], size: [0.11, 0.11], colour: '#6d716f', layer: 'out' }, { from: [STREET[0], 4.7, STREET[1]], to: [STREET[0] + 0.4, 4.86, STREET[1] - 0.4], size: [0.07, 0.07], colour: '#6d716f', layer: 'out' })
blocks.push(block('street-lamp', 'outside', 'out', [[STREET[0] + 0.3, STREET[1] - 0.45], [STREET[0] + 0.45, STREET[1] - 0.3], [STREET[0] + 0.85, STREET[1] - 0.7], [STREET[0] + 0.7, STREET[1] - 0.85]], 4.74, 4.88, 'guess', { colour: '#8a8d88', lit: ['#ff9a3a', 0.95], soft: true, note: 'There is one near the drive in an old street picture. Exactly where?' }))
// Somebody's in next door
for (const b of blocks) if (/^next-(bay-glass|bed-3-glass)/.test(b.id)) b.lit = ['#f0b264', 0.62]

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
  stairs: { tread: { finish: 'pine', in: { 1996: { finish: 'pile' } } }, wood: { finish: 'pine', in: { 1996: {} } }, paint: ORANGE, risers: 15, going: STAIR.going, start: STAIR.start, x: [0, STAIR.x], straight: 9, back: STAIR.back, winders: 3, top: 2, soffitFrom: 2.86, sure: 'photo', note: '15 rises of 18.5 cm: nine straight, three round the corner, two more, then the landing.' },
  lamps,
  things: [
    ...pendants,
    // The corner unit's front edge runs from [5.45, 6.13] to [5.17, 6.59]: both sets stand just behind it
    { id: 'television', kind: 'tv-1990s', layer: 'ground', era: '2000', at: [5.445, 6.49], y: 0.4, yaw: -122, size: [1.27, 0], sure: 'photo' },
    { id: 'old-television', kind: 'tv-1980s', layer: 'ground', era: '1996', at: [5.445, 6.49], y: 0.4, yaw: -122, size: [1, 0], sure: 'photo' },
    { id: 'fire', kind: 'gas-fire', layer: 'ground', at: [5.51, 1.895], y: 0.045, yaw: -90, sure: 'photo' },
    // --- living room
    { id: 'sofa', kind: 'settee', layer: 'ground', at: [2.77, 5.4], y: 0, yaw: 90, count: 3, sure: 'photo', solid: [1.06, 0.41, 0.43, 0.62] },
    { id: 'armchair', kind: 'settee', layer: 'ground', at: [4.17, 6.64], y: 0, yaw: 143, count: 1, colour: '#8fa6a3', sure: 'photo', solid: [0.49, 0.41, 0.43, 0.62] },
    { id: 'mirror', kind: 'mirror', layer: 'ground', at: [5.56, 5.44], y: 0.99, yaw: -90, size: [1.12, 0.9], finish: 'chestnut', sure: 'photo' },
    { id: 'speaker', kind: 'speaker', layer: 'ground', at: [5.74, 4.02], y: 0.4, yaw: -92, count: 0, sure: 'photo' },
    { id: 'hi-fi', kind: 'hi-fi', layer: 'ground', at: [5.72, 4.365], y: 0.4, yaw: -90, sure: 'photo' },
    { id: 'cd-tower', kind: 'cd-tower', layer: 'ground', at: [5.63, 4.67], y: 0.4, yaw: -90, sure: 'photo' },
    { id: 'videos', kind: 'videos', layer: 'ground', at: [5.5, 4.365], y: 0.052, yaw: -90, sure: 'photo' },
    { id: 'mantel-lamp', kind: 'lamp', layer: 'ground', at: [5.46, 5.99], y: 0.915, yaw: 0, size: [0.95, 0], sure: 'photo' },
    { id: 'fireplace-plant', kind: 'spider-plant', layer: 'ground', at: [5.3, 5.5], y: 0.045, yaw: 0, sure: 'photo' },
    { id: 'clock', kind: 'clock', layer: 'ground', at: [5.64, FRONT], y: 1.86, yaw: 180, sure: 'photo' },
    { id: 'shelf-by-tv', kind: 'corner-shelf', layer: 'ground', at: [PARTY, FRONT], y: 1.24, yaw: 180, size: [0.34, 0], sure: 'photo' },
    { id: 'shelf-plant', kind: 'pot-plant', layer: 'ground', at: [5.95, 6.9], y: 1.262, yaw: 0, sure: 'photo' },
    { id: 'shelf-by-sofa', kind: 'corner-shelf', layer: 'ground', at: [ROOM_L, FRONT], y: 1.16, yaw: 90, size: [0.38, 0], sure: 'photo' },
    { id: 'sofa-lamp', kind: 'lamp', layer: 'ground', at: [2.43, 6.89], y: 1.182, yaw: 0, size: [1.05, 0], colour: '#e3d2b0', sure: 'photo' },
    { id: 'shelf-by-arch', kind: 'corner-shelf', layer: 'ground', at: [PARTY, 3.87], y: 1.12, yaw: -90, size: [0.3, 0], sure: 'photo' },
    { id: 'umbrella-plant', kind: 'umbrella-plant', layer: 'ground', at: [2.72, 6.76], y: 0, yaw: 0, size: [0, 1.3], sure: 'photo' },
    { id: 'bay-pole', kind: 'curtain-pole', layer: 'ground', at: [4.16, FRONT], y: 2.2, yaw: 180, size: [2.3, 0.44], sure: 'photo' },
    { id: 'bay-curtain-left', kind: 'curtain', layer: 'ground', at: [3.21, 6.955], y: 2.175, yaw: 180, size: [0.4, 1.76], draw: -1, sure: 'photo', moves: { name: 'bay-curtains', use: ['Draw the curtains', 'Open the curtains'], to: { size: [1.17, 1.76], tuck: [-1.09, 0.33, 0.35, 0.05] }, night: true, seconds: 2.4 } },
    { id: 'bay-curtain-right', kind: 'curtain', layer: 'ground', at: [5.11, 6.955], y: 2.175, yaw: 180, size: [0.4, 1.76], draw: 1, sure: 'photo', moves: { name: 'bay-curtains', use: ['Draw the curtains', 'Open the curtains'], to: { size: [1.17, 1.76], tuck: [0.81, 0.33, 0.35, 0.05] }, night: true, seconds: 2.4 } },
    { id: 'hanging-plant-left', kind: 'hanging-plant', layer: 'ground', at: [2.98, 6.9], y: G1, yaw: 0, size: [0, 0.95], sure: 'photo' },
    { id: 'hanging-plant-right', kind: 'hanging-plant', layer: 'ground', at: [5.36, 6.9], y: G1, yaw: 0, size: [0, 0.95], sure: 'photo' },
    { id: 'sofa-radiator', kind: 'radiator', layer: 'ground', at: [ROOM_L, 5.4], y: 0, yaw: 90, size: [1.3, 0.5], sure: 'photo' },
    { id: 'bay-radiator', kind: 'radiator', layer: 'ground', at: [4.16, 7.44], y: 0, yaw: 180, size: [0.58, 0.44], sure: 'photo' },
    // --- dining room
    { id: 'panel', kind: 'framed', layer: 'ground', at: [5.61, 1.875], y: 1.08, yaw: -90, era: '2000', size: [1.42, 1.16], colour: '#eadfc6', finish: 'lace', sure: 'photo' },
    { id: 'panel-navy', kind: 'framed', layer: 'ground', at: [5.61, 1.875], y: 1.08, yaw: -90, era: '1996', size: [1.42, 1.16], colour: '#eadfc6', finish: 'bouquets', sure: 'photo' },
    { id: 'back-sofa', kind: 'settee', layer: 'ground', at: [4.12, 2.76], y: 0, yaw: 0, count: 2, colour: '#2f7455', sure: 'photo', solid: [0.775, 0.41, 0.43, 0.62] },
    { id: 'table', kind: 'trestle-table', layer: 'ground', at: [3.13, 1.0], y: 0, yaw: 0, size: [0.78, 1.34], sure: 'photo', solid: [0.39, 0.67, 0.67, 0.75] },
    // Two a side, pushed in. The hatch is behind the first pair
    ...([[2.62, 0.68, 91], [2.61, 1.3, 88], [3.65, 0.69, -88], [3.66, 1.31, -93]] as const).map(([x, z, yaw], i): Thing => ({ id: `dining-chair-${i + 1}`, kind: 'spindle-chair', layer: 'ground', at: [x, z], y: 0, yaw, sure: 'photo', solid: [0.21, 0.2, 0.2, 0.45] })),
    { id: 'cabinet-front', kind: 'cabinet-front', layer: 'ground', at: [5.67, 3.38], y: 0, yaw: -90, size: [0.7, 0.78], sure: 'photo' },
    { id: 'bookshelves', kind: 'bookshelf', layer: 'ground', at: [PARTY, 3.385], y: 1.02, yaw: -90, size: [0.7, 1.38], count: 5, sure: 'photo' },
    { id: 'vase', kind: 'vase-of-lilies', layer: 'ground', at: [5.5, 1.5], y: 0.91, yaw: 0, sure: 'photo' },
    { id: 'candlestick', kind: 'candlestick', layer: 'ground', at: [5.49, 2.5], y: 0.91, yaw: 0, sure: 'photo' },
    { id: 'dining-pole', kind: 'curtain-pole', layer: 'ground', at: [4.15, 0], y: 2.24, yaw: 0, size: [2.3, 0.44], sure: 'photo' },
    { id: 'dining-curtain-left', kind: 'curtain', layer: 'ground', at: [3.2, 0.075], y: 2.215, yaw: 0, size: [0.4, 1.9], draw: 1, tuck: [0, 4, -0.1, 0.85], sure: 'photo', moves: { name: 'dining-curtains', use: ['Draw the curtains', 'Open the curtains'], to: { size: [1.17, 1.9], tuck: [0.4, 4, -0.1, 0.85] }, night: true, seconds: 2.4 } },
    { id: 'dining-curtain-right', kind: 'curtain', layer: 'ground', at: [5.1, 0.075], y: 2.215, yaw: 0, size: [0.4, 1.9], draw: -1, tuck: [0, 4, -0.1, 0.85], sure: 'photo', moves: { name: 'dining-curtains', use: ['Draw the curtains', 'Open the curtains'], to: { size: [1.17, 1.9], tuck: [-0.4, 4, -0.1, 0.85] }, night: true, seconds: 2.4 } },
    { id: 'dining-radiator', kind: 'radiator', layer: 'ground', at: [4.15, 0], y: 0, yaw: 0, size: [1.3, 0.42], sure: 'guess' },
    // --- 2000: the computer, in the alcove by the back window
    { id: 'computer-desk', kind: 'computer-desk', layer: 'ground', era: '2000', at: [PARTY, 0.505], y: 0, yaw: -90, sure: 'photo', solid: [0.47, 0, 0.56, 1.25] },
    { id: 'keyboard-shelf', kind: 'keyboard-shelf', layer: 'ground', era: '2000', at: [PARTY, 0.505], y: 0, yaw: -90, sure: 'photo', moves: { name: 'keyboard', to: { at: [PARTY - 0.3, 0.505] }, seconds: 0.7 } },
    { id: 'desk-chair', kind: 'desk-chair', layer: 'ground', era: '2000', at: [5.02, 0.62], y: 0, yaw: 74, sure: 'guess', note: 'A simple desk chair. What colour was it?', solid: [0.2, 0.2, 0.2, 0.5] },
    // --- the hall
    { id: 'hall-picture', kind: 'framed', layer: 'ground', at: [HALL_R, 4.72], y: 1.17, yaw: -90, size: [0.82, 0.62], colour: '#4a3322', finish: 'moor', sure: 'photo' },
    // --- the coat cupboard: hooks down both walls, either side of the window
    { id: 'coats-left', kind: 'coat-hooks', layer: 'ground', at: [0, 6.95], y: 1.62, yaw: 90, size: [0.9, 0], count: 0, sure: 'photo' },
    { id: 'coats-right', kind: 'coat-hooks', layer: 'ground', at: [1.06, 6.95], y: 1.62, yaw: -90, size: [0.9, 0], count: 1, sure: 'photo' },
    // --- Bedroom 1
    { id: 'double-bed', kind: 'double-bed', layer: 'first', at: [ROOM_L + 0.02, 0.93], y: F0, yaw: 90, sure: 'photo', solid: [0.73, 0, 2.03, 0.6] },
    { id: 'wardrobe-doors', kind: 'wardrobe-fronts', layer: 'first', at: [5.46, 1.875], y: F0, yaw: -90, size: [3.75, 2.3], count: 3, sure: 'guess', note: 'Three fitted wardrobes, white with panelled doors. What were they really like?' },
    // --- the back garden: dark wood pickets along the bottom, and up the side as well until the high fence went in
    ...picket('fence-bottom', [[1.63, -10.8], [4.8, -10.8]], 0.95), ...picket('fence-side', [[6.3, -0.24], [5.75, -2], [5.35, -5], [4.95, -8], [4.8, -10.8]], 0.95, { era: '1996' }),
    { id: 'garden-gate', kind: 'picket-gate', layer: 'out', at: [0.68, -10.8], y: LAND, yaw: 0, size: [0.87, 0.95], sure: 'photo', solid: [0.435, 0, 0, 0.95], moves: { name: 'garden-gate', use: ['Open the gate', 'Close the gate'], to: { yaw: -86 }, seconds: 0.9 } },
    { id: 'side-gate', kind: 'picket-gate', layer: 'out', at: [-0.33, 7.57], y: LAND, yaw: 180, size: [1.22, 1.25], sure: 'photo', note: 'The gate between the garage and the house. The same dark wood is a guess.', solid: [0.61, 0, 0, 1.25], moves: { name: 'side-gate', use: ['Open the side gate', 'Close the side gate'], to: { yaw: 94 }, seconds: 0.9 } },
    ...([[2.0, 0.85, 0.75], [2.62, 0.7, 0.95], [3.2, 0.9, 0.8], [3.88, 0.95, 1.0], [4.45, 0.6, 0.7]] as const).map(([x, w, h], i): Thing => ({ id: `bush-${i + 1}`, kind: 'bush', layer: 'out', at: [x, -10.3 + (i % 2) * 0.08], y: LAND, yaw: i * 70, size: [w, h], sure: 'photo', solid: [w * 0.36, w * 0.32, w * 0.32, h] })),
    // --- Bedroom 2: a wardrobe built into the back alcove; a bed in each alcove, then bunks behind the door
    ...([['1996', '#efece4'], ['2000', BED2.lime]] as const).map(([era, colour]): Thing => ({ id: `alcove-wardrobe-${era}`, kind: 'wardrobe-fronts', layer: 'first', era, at: [5.575, 4.335], y: F0, yaw: -90, size: [0.93, 2.55], count: 1, colour, sure: 'photo', solid: [0.465, 0.48, 0.02, 2.3] })),
    { id: 'bed-by-wardrobe', kind: 'single-bed', layer: 'first', era: '1996', at: [5.51, 4.335], y: F0, yaw: -90, size: [0.88, 1.9], finish: 'quilt', sure: 'photo', solid: [0.44, 0, 1.9, 0.6] },
    { id: 'bed-by-window', kind: 'single-bed', layer: 'first', era: '1996', at: [6.04, 6.52], y: F0, yaw: -90, size: [0.84, 1.9], finish: 'quilt', sure: 'photo', solid: [0.42, 0, 1.9, 0.6] },
    { id: 'bunk-beds', kind: 'bunk-bed', layer: 'first', era: '2000', at: [ROOM_L + 0.005, 5.965], y: F0, yaw: 90, size: [1.98, 0.92], colour: '#f1f0ec', sure: 'photo', note: 'Black metal, against the wall with the door. Plain white covers.', solid: [0.99, 0, 0.98, 1.7] },
    { id: 'bedroom-2-rail', kind: 'curtain-rail', layer: 'first', at: [4.24, FRONT], y: F0 + 2.05, yaw: 180, size: [2.0, 0.1], sure: 'photo' },
    ...([[3.45, -1], [5.03, 1]] as const).map(([x, draw], i): Thing => ({ id: `bedroom-2-curtain-${i ? 'right' : 'left'}`, kind: 'curtain', layer: 'first', at: [x, FRONT - 0.105], y: F0 + 2.035, yaw: 180, size: [0.36, 1.42], draw, colour: BED2.curtain, sure: 'photo', moves: { name: 'bedroom-2-curtains', use: ['Draw the curtains', 'Open the curtains'], to: { size: [1.0, 1.42] }, night: true, seconds: 2.2 } })),
    ...([['1996', undefined], ['2000', BED2.lime]] as const).map(([era, colour]): Thing => ({ id: `bedroom-2-radiator-${era}`, kind: 'radiator', layer: 'first', era, at: [4.18, FRONT], y: F0, yaw: 180, size: [1.4, 0.46], colour, sure: 'photo' })),
    // The alphabet, sitting on the picture rail: A to M from the door to the wardrobe, N to T on the chimney breast, U to Z up to the curtain
    { id: 'letters-a', kind: 'letters', layer: 'first', at: [3.98, 3.87], y: F0 + 1.97, yaw: 0, size: [0.225, 0.281], text: 'ABCDEFGHIJKLM', finish: 'alphabet', sure: 'photo', note: 'Drawn new. The real cards were like this, but not these.' },
    { id: 'letters-n', kind: 'letters', layer: 'first', at: [5.56, 5.44], y: F0 + 1.97, yaw: -90, size: [0.18, 0.225], text: 'NOPQRST', finish: 'alphabet', sure: 'photo' },
    { id: 'letters-u', kind: 'letters', layer: 'first', at: [5.64, FRONT], y: F0 + 1.97, yaw: 180, size: [0.138, 0.1725], text: 'UVWXYZ', finish: 'alphabet', sure: 'photo' },
    // --- Bedroom 3: all pine
    { id: 'bedroom-3-bed', kind: 'pine-bed', layer: 'first', at: [0.5, 4.815], y: F0, yaw: 0, size: [0.96, 1.98], sure: 'photo', solid: [0.48, 0, 1.98, 0.6] },
    { id: 'bedroom-3-wardrobe', kind: 'pine-wardrobe', layer: 'first', at: [HALL_R - 0.005, 6.93], y: F0, yaw: -90, size: [0.9, 1.84], sure: 'photo', solid: [0.46, 0, 0.57, 1.84] },
    { id: 'bedroom-3-chest', kind: 'chest-of-drawers', layer: 'first', at: [HALL_R - 0.02, 6.03], y: F0, yaw: -90, size: [0.84, 0.76], count: 3, sure: 'photo', solid: [0.44, 0, 0.45, 0.76] },
  ],
  finishes: {
    dash: { file: 'pebbledash.webp', size: [1.2, 1.2], average: '#9a9084' },
    alphabet: { file: 'alphabet.webp', size: [1, 1], average: '#ddd1c3', fit: true },
    quilt: { file: 'quilt.webp', size: [1, 1], average: '#b1a6a1', fit: true },
    concrete: { file: 'concrete.webp', size: [2.3, 2.3], average: '#908d83' },
    walling: { file: 'walling.webp', size: [1.32, 0.88], average: '#8b7e6a' },
    dressing: { file: 'dressing.webp', size: [0.9, 0.9], average: '#9e937a' },
    flag: { file: 'drive.webp', size: [1.1, 1.1], average: '#868179' },
    tiles: { file: 'rooftiles.webp', size: [1.8, 1.5], average: '#7a6965' },
    drive: { file: 'drive.webp', size: [1.5, 1.5], average: '#868179' },
    tarmac: { file: 'tarmac.webp', size: [1.5, 1.5], average: '#545455' },
    darkwood: { file: 'darkwood.webp', size: [0.5, 0.9], average: '#674b39' },
    gravel: { file: 'gravel.webp', size: [0.75, 0.75], average: '#847b6c' },
    patio: { file: 'patio.webp', size: [0.9, 0.9], average: '#9d9587' },
    lawn: { file: 'lawn.webp', size: [1.6, 1.6], average: '#5b6932' },
    hedge: { file: 'hedge.webp', size: [1.1, 1.1], average: '#4a5828' },
    fence: { file: 'fence.webp', size: [0.9, 0.9], average: '#8b7e70' },
    ribbed: { file: 'ribbed.webp', size: [0.72, 0.72], average: '#d7d9d9' },
    pine: { file: 'pine.webp', size: [0.62, 0.95], average: '#ba8846' },
    etched: { file: 'glass-etched.webp', size: [1, 1], average: '#e0e6e4', fit: true, glass: true },
    vine: { file: 'glass-vine.webp', size: [1, 1], average: '#c8d0c4', fit: true, glass: true },
    vineLow: { file: 'glass-vine-low.webp', size: [1, 1], average: '#c8d0c4', fit: true, glass: true },
    rippled: { file: 'glass-rippled.webp', size: [1, 1], average: '#e0e6e6', fit: true, glass: true },
    ditsy: { file: 'ditsy.webp', size: [0.26, 0.26], average: '#f2ede7' },
    pile: { file: 'pile.webp', size: [0.6, 0.6], average: '#d8cab3' },
    crazy: { file: 'crazypaving.webp', size: [1.25, 1.25], average: '#7f6e61' },
    chestnut: { file: 'chestnut.webp', size: [0.4, 0.4], average: '#4b2a1b' },
    buffstone: { file: 'buffstone.webp', size: [1.32, 0.88], average: '#b29669' },
    buffslab: { file: 'buffslab.webp', size: [0.7, 0.7], average: '#b79d73' },
    sprigs: { file: 'sprigs.webp', size: [0.8, 0.8], average: '#292f3b' },
    teal: { file: 'teal.webp', size: [0.52, 0.52], average: '#708f93' },
    moor: { file: 'moor.webp', size: [1, 1], average: '#8a8574', fit: true },
    lilies: { file: 'lilies.webp', size: [0.52, 0.52], average: '#3c3f4b' },
    bouquets: { file: 'bouquets.webp', size: [0.52, 0.52], average: '#5e5d5e' },
    stained: { file: 'stained.webp', size: [0.42, 0.62], average: '#99602f' },
    teak: { file: 'teak.webp', size: [0.3, 0.42], average: '#8c5730' },
    beech: { file: 'beech.webp', size: [0.5, 0.7], average: '#be8356' },
    desktop: { file: 'desktop.webp', size: [1, 1], average: '#6d8d86', fit: true, glow: 0.75 },
    lace: { file: 'lace.webp', size: [0.52, 0.52], average: '#7c989a' },
    velvet: { file: 'velvet.webp', size: [0.9, 0.9], average: '#8f938a' },
    tapestry: { file: 'tapestry.webp', size: [0.48, 0.48], average: '#615c4f' },
    ruched: { file: 'ruched.webp', size: [0.6, 0.6], average: '#969a90' },
    fringe: { file: 'fringe.webp', size: [0.5, 0.5], average: '#b9b19a' },
    books: { file: 'books.webp', size: [1, 1], average: '#54443c', fit: true },
    cds: { file: 'cds.webp', size: [1, 1], average: '#584e4a', fit: true },
    videos: { file: 'videos.webp', size: [1, 1], average: '#604f41', fit: true },
    crt: { file: 'crt.webp', size: [1, 1], average: '#2c2e2b', fit: true },
  },
  music: {
    near: ['living', 'bay', 'dining'],
    discs: [
      { id: 'music-to-watch-girls-by', name: 'Music to Watch Girls By', by: 'Various artists', uri: 'spotify:album:02F3n1WpxDOwGNX6fLP6to', colour: 'linear-gradient(135deg, #f0a43a, #d9582e)' },
      { id: 'spice', name: 'Spice', by: 'Spice Girls', uri: 'spotify:album:3x2jF7blR6bFHtk4MccsyJ', colour: 'linear-gradient(135deg, #e9eaee, #9ea2ab)' },
      { id: 'now-34', name: 'Now 34', by: 'Various artists', uri: 'spotify:playlist:717FesP9De3TtttcxyB0qS', colour: 'linear-gradient(135deg, #4a7fe0, #7a3cc0)' },
    ],
  },
  pets: [{
    id: 'kelly', name: 'Kelly', coat: { dark: '#17161a', light: '#ece7dd' }, sure: 'guess', note: 'Black and white is right. Her markings, size, ears and coat are a guess: a medium collie sort of dog.',
    beds: [[4.2, G0, 5.35], [4.35, G0, 1.98], [1.45, G0, 5.2], [1.72, F0, 3.5], [3.7, F0, 5.4], [4.75, F0, 2.7], [1.2, G0, 1.7]],
  }],
  eras: [{ id: '1996', name: '1996' }, { id: '2000', name: '2000' }],
  // Today you're tall enough to look back, but the house you're looking at is the last one the family had
  heights: [
    { id: '1996', year: '1996', label: '4′7″', metres: 1.397, era: '1996' },
    { id: '2000', year: '2000', label: '5′5″', metres: 1.651, era: '2000' },
    { id: 'today', year: 'Today', label: '6′2″', metres: 1.88, era: '2000' },
  ],
  // The second stair from the top crosses the very corner of the kitchen ceiling. Nobody remembers a boxed-in bit, so there isn't one.
  overlaps: [{ room: 'kitchen', x: [0.88, 1.0], y: [2.2, 2.6], z: [2.5, 2.76] }],
  shell: [
    // Stone at the bottom, then pebble-dash. The bay is separate: stone to the ledge, white above, and wall again over the top
    { level: 'ground', y0: LAND, y1: -0.04, finish: 'walling', run: [[5.0882, 7.24], [X, 7.24], [X, -OUT], [-OUT, -OUT], [-OUT, 7.64], [2.41, 7.64], [2.41, 7.24], [3.2318, 7.24]] },
    { level: 'ground', y0: -0.04, y1: 2.68, finish: 'dash', run: [[5.0882, 7.24], [X, 7.24], [X, -OUT], [-OUT, -OUT], [-OUT, 7.64], [2.41, 7.64], [2.41, 7.24], [3.2318, 7.24]] },
    { level: 'ground', y0: LAND, y1: 0.62, finish: 'walling', run: bayRun },
    { level: 'ground', y0: 0.62, y1: 2.3, tone: 'trim', run: bayRun },
    { level: 'ground', y0: 2.3, y1: 2.68, finish: 'dash', run: [[3.2318, 7.24], [5.0882, 7.24]] },
    { level: 'first', y0: 2.68, y1: 4.95, finish: 'dash', run: [...shellUp].reverse().concat([shellUp[shellUp.length - 1]]) },
  ],
  footprint: { ground: [[-OUT, -OUT], [X, -OUT], [X, 7.24], [5.0882, 7.24], [4.56, 7.6], [3.76, 7.6], [3.2318, 7.24], [2.41, 7.24], [2.41, 7.64], [-OUT, 7.64]], first: shellUp },
  pipes,
  roof: { thickness: 0.15, finish: 'tiles', gableFinish: 'dash', edgeColour: '#3f3a37', planes: [...planes, ...planes.map((p) => ({ ...p, points: p.points.map(flip), own: false }))], gables: [gable, gable.map(flip)] },
  ground: {
    y: LAND,
    patches: [
      { outline: rect(-60, -60, 70, 80), tone: 'grass', lift: 0, finish: 'lawn' },
      { outline: [[-4.5, 8], [-1.45, 8], [-1.45, 12.6], [-0.9, 13.3], [-5.4, 13.3]], tone: 'paving', lift: 0.012, finish: 'drive' },
      { outline: [[-1.65, -1.2], [-OUT, -1.2], [-OUT, 7.64], [0.8, 7.64], [0.8, 8.35], [-1.45, 8.35], [-1.65, 8.35]], tone: 'paving', lift: 0.016, finish: 'concrete' },
      // 1996: the path is the same old cracked concrete as the yard between the garage and the garden. 2000: gravel, and a patio from the back wall to the fence, round the side as far as the garage doors
      { outline: path([-3.4, 0]), tone: 'paving', lift: 0.012, finish: 'concrete', era: '1996' },
      { outline: [[-4, 2.95], [-1.65, 2.95], [-1.65, -1.2], [-1.771, -1.2], [-2.28, 0], [-3.28, 0]], tone: 'paving', lift: 0.013, finish: 'concrete', era: '1996' },
      { outline: path([-2.212, -2.8]), tone: 'paving', lift: 0.012, finish: 'gravel', era: '2000' },
      { outline: [[-1.65, 8], [-OUT, 8], [-OUT, -OUT], [6.28, -OUT], [5.64, -2.8], [-2.09, -2.8], [-3.28, 0], [-4.0, 2.95], [-1.65, 2.95]], tone: 'paving', lift: 0.024, finish: 'patio', era: '2000' },
      // Pavement, a strip of grass, the kerb, the road
      { outline: rect(-60, 13.3, 70, 15.1), tone: 'road', lift: 0.01, finish: 'tarmac' },
      { outline: rect(-5.6, 15.1, -0.7, 16.4), tone: 'road', lift: 0.01, finish: 'tarmac' },
      { outline: rect(-60, 16.4, 70, 22.4), tone: 'road', lift: 0.008, finish: 'tarmac' },
    ],
  },
  far,
  start: { at: [-1.7, 14.3], yaw: -17 },
  views: [
    view('front', 'Front of house'), view('hall', 'Hall'), view('kitchen', 'Kitchen'), view('dining', 'Living room, back'), view('through', 'Back to front'),
    view('living', 'Living room, front'), view('landing', 'Landing'), view('bed1', 'Bedroom 1'), view('bed2', 'Bedroom 2'), view('bed3', 'Bedroom 3'), view('back', 'Back garden'),
  ],
}
