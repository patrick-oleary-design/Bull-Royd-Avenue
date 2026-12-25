import type { Thing } from './types'

type V3 = [number, number, number]
/** One flat surface of a thing, in its own space: x to its right, y up from what it stands on, z out of its front. */
export interface Facet { points: V3[]; facing: V3; colour?: string; finish?: string }

/** A box with a different size front and back, which is most of what a television is. */
function hull(z0: number, z1: number, a: [number, number, number, number], b: [number, number, number, number], colour: string, ends = true): Facet[] {
  const ring = ([x0, y0, x1, y1]: typeof a, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  const f = ring(a, z0), k = ring(b, z1), out: V3[] = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]]
  const sides = out.map((facing, i): Facet => ({ points: [f[i], f[(i + 1) % 4], k[(i + 1) % 4], k[i]], facing, colour }))
  return ends ? [...sides, { points: f, facing: [0, 0, 1], colour }, { points: k, facing: [0, 0, -1], colour }] : sides
}

/** A 21-inch set from the middle of the nineties: black plastic, square shoulders, and a great deal of back. Switched off. */
function tv1990s(): Facet[] {
  const CASE = '#2f2d2c', TRIM = '#232221', W = 0.265, H = 0.455, S = { x: 0.213, y0: 0.112, y1: 0.432 }
  const deep = -0.014
  const front: Facet[] = [
    // The face, around the screen
    { points: [[-W, 0.012, 0], [W, 0.012, 0], [W, S.y0, 0], [-W, S.y0, 0]], facing: [0, 0, 1], colour: TRIM },
    { points: [[-W, S.y1, 0], [W, S.y1, 0], [W, H, 0], [-W, H, 0]], facing: [0, 0, 1], colour: TRIM },
    { points: [[-W, S.y0, 0], [-S.x, S.y0, 0], [-S.x, S.y1, 0], [-W, S.y1, 0]], facing: [0, 0, 1], colour: TRIM },
    { points: [[S.x, S.y0, 0], [W, S.y0, 0], [W, S.y1, 0], [S.x, S.y1, 0]], facing: [0, 0, 1], colour: TRIM },
    // The slope down to the glass, and the glass
    { points: [[-S.x, S.y0, 0], [S.x, S.y0, 0], [S.x - 0.012, S.y0 + 0.01, deep], [-S.x + 0.012, S.y0 + 0.01, deep]], facing: [0, 1, 1], colour: CASE },
    { points: [[-S.x, S.y1, 0], [S.x, S.y1, 0], [S.x - 0.012, S.y1 - 0.01, deep], [-S.x + 0.012, S.y1 - 0.01, deep]], facing: [0, -1, 1], colour: CASE },
    { points: [[-S.x, S.y0, 0], [-S.x, S.y1, 0], [-S.x + 0.012, S.y1 - 0.01, deep], [-S.x + 0.012, S.y0 + 0.01, deep]], facing: [1, 0, 1], colour: CASE },
    { points: [[S.x, S.y0, 0], [S.x, S.y1, 0], [S.x - 0.012, S.y1 - 0.01, deep], [S.x - 0.012, S.y0 + 0.01, deep]], facing: [-1, 0, 1], colour: CASE },
    { points: [[-S.x + 0.012, S.y0 + 0.01, deep], [S.x - 0.012, S.y0 + 0.01, deep], [S.x - 0.012, S.y1 - 0.01, deep], [-S.x + 0.012, S.y1 - 0.01, deep]], facing: [0, 0, 1], finish: 'crt' },
  ]
  const box = (x0: number, y0: number, x1: number, y1: number, out: number, colour: string) => hull(out, 0, [x0, y0, x1, y1], [x0, y0, x1, y1], colour).slice(0, 5)
  // Speaker slots either side, a row of buttons, the standby light
  const slots = [-1, 1].flatMap((side) => Array.from({ length: 5 }, (_, i) => box(side * 0.235 - 0.02, 0.034 + i * 0.013, side * 0.235 + 0.02, 0.039 + i * 0.013, 0.003, '#454240'))).flat()
  const buttons = Array.from({ length: 5 }, (_, i) => box(0.02 + i * 0.026, 0.052, 0.038 + i * 0.026, 0.06, 0.004, '#56524e')).flat()
  return [
    ...front, ...hull(0, -0.15, [-W, 0.012, W, H], [-W, 0.012, W, H], CASE, false),
    ...hull(-0.15, -0.4, [-W, 0.012, W, H], [-0.17, 0.03, 0.17, 0.36], CASE),
    ...hull(-0.4, -0.45, [-0.11, 0.06, 0.11, 0.26], [-0.09, 0.07, 0.09, 0.24], TRIM),
    ...hull(-0.02, -0.34, [-0.2, 0, 0.2, 0.012], [-0.15, 0, 0.15, 0.012], TRIM),
    ...slots, ...buttons, ...box(-0.155, 0.05, -0.105, 0.064, 0.005, '#4a4643'), ...box(-0.085, 0.054, -0.079, 0.06, 0.003, '#8c2f26'),
  ]
}

export const THINGS: Record<Thing['kind'], () => Facet[]> = { 'tv-1990s': tv1990s }
