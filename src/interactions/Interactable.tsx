import { useEffect, useRef, type ReactNode } from 'react'
import type { Group } from 'three'
import { interactables } from './registry'

/** Wrap any 3D content to make it usable: <Interactable id="kettle" label={() => 'Boil the kettle'} onInteract={boil}>…</Interactable> */
export function Interactable({ id, label, onInteract, reach = 2.2, assist = 12, when = () => true, children }: {
  when?: () => boolean; id: string; label: () => string; onInteract: () => void; reach?: number; assist?: number; children: ReactNode
}) {
  const ref = useRef<Group>(null)
  const latest = useRef({ label, onInteract, when })
  latest.current = { label, onInteract, when }
  useEffect(() => {
    if (!ref.current) return
    interactables.register({ id, reach, assist, object: ref.current, label: () => latest.current.label(), onInteract: () => latest.current.onInteract(), when: () => latest.current.when() })
    return () => interactables.unregister(id)
  }, [id, reach, assist])
  return <group ref={ref}>{children}</group>
}
