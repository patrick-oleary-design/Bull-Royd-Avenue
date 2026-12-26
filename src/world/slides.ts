import type { Mover } from '../home/build'
import { model } from './model'

/** Curtains, the shelf with the keyboard on it: things that slide from one place to another. Plain values, like the doors. */
export interface Moving { name: string; use?: [string, string]; night: boolean; seconds: number; parts: Mover[]; wants: 0 | 1; at: number; now: number }
export const moving: Moving[] = []
for (const m of model.movers) {
  const with_ = moving.find((q) => q.name === m.name)
  if (with_) with_.parts.push(m); else moving.push({ name: m.name, use: m.use, night: m.night, seconds: m.seconds, parts: [m], wants: 0, at: 0, now: 0 })
}
const still = typeof location !== 'undefined' && location.search.includes('still')
export function moveThings(dt: number) {
  for (const m of moving) {
    if (m.at === m.wants) continue
    const step = still ? 1 : dt / m.seconds
    m.at = m.wants ? Math.min(1, m.at + step) : Math.max(0, m.at - step)
    m.now = m.at * m.at * (3 - 2 * m.at)
  }
}
/** Somebody draws the curtains when it gets dark, and opens them in the morning. */
export const drawFor = (dark: boolean) => { for (const m of moving) if (m.night) m.wants = dark ? 1 : 0 }
