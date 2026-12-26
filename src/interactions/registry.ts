import type { Object3D } from 'three'

/**
 * Things you can use, from Stuck in 28B: they register themselves here, and
 * InteractionManager finds the one you're looking at. Live 3D objects and
 * callbacks, so not in the store.
 */
export interface InteractableEntry {
  id: string
  /** What pressing E would do, right now. */
  label: () => string
  object: Object3D
  onInteract: () => void
  /** How far away you can use it, in metres. */
  reach: number
  /** Degrees off centre at which it still answers, if there's nothing under the dot itself. */
  assist: number
  /** False while it isn't there to be used. */
  when: () => boolean
}

const entries = new Map<string, InteractableEntry>()

export const interactables = {
  register(e: InteractableEntry) { e.object.userData.interactableId = e.id; entries.set(e.id, e) },
  unregister(id: string) { entries.delete(id) },
  get: (id: string) => entries.get(id),
  all: () => entries.values(),
  objects: (): Object3D[] => Array.from(entries.values(), (e) => e.object),
}

/** Things that get in the way of reaching: walls, mostly. */
export const solid = new Set<Object3D>()

/** Walk up from a hit mesh to the Interactable that owns it. */
export function findInteractableId(object: Object3D | null): string | null {
  for (let o = object; o; o = o.parent) if (o.userData.interactableId) return o.userData.interactableId as string
  return null
}
