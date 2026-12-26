import { create } from 'zustand'
import type { Time } from './home/times'

/** What the page is showing. Anything that changes every frame lives in player/walk.ts instead. */
interface State {
  started: boolean
  /** Looking down on the plan rather than standing in the house. */
  plan: false | 'ground' | 'first'
  /** Colour every surface by how we know it. */
  sure: boolean
  room: string | null
  /** What you'd use if you pressed E, and what that would do. */
  using: { id: string; label: string } | null
  /** Which of the house's heights you are, which is also the year you've come to (Home.heights). */
  height: string
  time: Time['id']
  sitting: boolean
  /** What you're using that takes up the whole screen, if anything. */
  at: null | 'computer' | 'hifi'
  set: (s: Partial<Omit<State, 'set'>>) => void
}
export const useStore = create<State>((set) => ({ started: false, plan: false, sure: false, room: null, using: null, height: 'today', time: 'day', sitting: false, at: null, set }))
