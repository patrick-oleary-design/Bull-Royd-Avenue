import type { Leaf } from './types'

/**
 * Doors lots of British houses have. A home file picks one and says what it's
 * made of. Measured, as fractions, off the doors in this house's tour.
 */
type Style = Pick<Leaf, 'panels' | 'lights' | 'proud'>
const LEFT: [number, number] = [0.14, 0.44], RIGHT: [number, number] = [0.56, 0.86]

/** 1980s and 90s pine: two tall panes over two fielded panels. */
export const glazed = (glass: string): Style => ({ lights: [{ x: LEFT, y: [0.455, 0.945], glass }, { x: RIGHT, y: [0.455, 0.945], glass }], panels: [{ x: LEFT, y: [0.1, 0.405], raised: true }, { x: RIGHT, y: [0.1, 0.405], raised: true }] })
/** 1930s: one big panel over two or three narrow ones. */
export const oneOver = (n: 1 | 2 | 3): Style => {
  const gap = 0.075, w = (0.72 - gap * (n - 1)) / n
  return { panels: [{ x: [0.14, 0.86], y: [0.635, 0.945] }, ...Array.from({ length: n }, (_, i) => ({ x: [0.14 + i * (w + gap), 0.14 + i * (w + gap) + w] as [number, number], y: [0.095, 0.525] as [number, number] }))] }
}
/** Two small, two tall, two middling. */
export const sixPanel: Style = { panels: ([[0.8, 0.94], [0.44, 0.75], [0.1, 0.36]] as [number, number][]).flatMap((y) => [LEFT, RIGHT].map((x) => ({ x, y, raised: true }))) }
/** Plastic, with a curved window and a square one. */
export const arched = (high: string, low: string): Style => ({ proud: true, lights: [{ x: [0.27, 0.73], y: [0.5, 0.79], arch: 0.05, glass: high }, { x: [0.27, 0.73], y: [0.17, 0.33], glass: low }] })
/** Plastic, window above, moulded panel below. */
export const halfGlazed = (glass: string): Style => ({ proud: true, lights: [{ x: [0.15, 0.85], y: [0.46, 0.93], glass }], panels: [{ x: [0.17, 0.83], y: [0.09, 0.37], mouldings: 3 }] })
