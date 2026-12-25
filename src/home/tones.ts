import type { Tone } from './types'

/** The model's colours: bare plaster, a shade apart so the shapes read. Eras will replace these. */
export const TONES: Record<Tone, string> = {
  wall: '#e9e5dd', ceiling: '#f1eee8', floor: '#cbc5ba', trim: '#f4f2ed', stair: '#d3cdc2', fitting: '#dcd7cd', dark: '#2b2927',
  outer: '#d9d3c7', roof: '#a9a59d', grass: '#b3b5a2', paving: '#bdb8ae', road: '#a5a29b', neighbour: '#c6c0b5',
}
