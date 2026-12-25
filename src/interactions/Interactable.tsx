import { useEffect, useRef, type ReactNode } from 'react'
import type { Group } from 'three'
import { interactables } from './registry'

/** Wrap any 3D content to make it usable: <Interactable id="kettle" label={() => 'Boil the kettle'} onInteract={boil}>…</Interactable> */
export function Interactable({ id, label, onInteract, reach = 2.2, assist = 12, children }: {
  id: string; label: () => string; onInteract: () => void; reach?: number; assist?: number; children: ReactNode
}) {
  const ref = useRef<Group>(null)
  const latest = useRef({ label, onInteract })
  latest.current = { label, onInteract }
  useEffect(() => {
    if (!ref.current) return
    interactables.register({ id, reach, assist, object: ref.current, label: () => latest.current.label(), onInteract: () => latest.current.onInteract() })
    return () => interactables.unregister(id)
  }, [id, reach, assist])
  return <group ref={ref}>{children}</group>
}
