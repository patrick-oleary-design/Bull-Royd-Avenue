import { create } from 'zustand'

/** What the page is showing. Anything that changes every frame lives in player/walk.ts instead. */
interface State {
  started: boolean
  /** Looking down on the plan rather than standing in the house. */
  plan: false | 'ground' | 'first'
  /** Colour every surface by how we know it. */
  sure: boolean
  room: string | null
  set: (s: Partial<Omit<State, 'set'>>) => void
}
export const useStore = create<State>((set) => ({ started: false, plan: false, sure: false, room: null, set }))
