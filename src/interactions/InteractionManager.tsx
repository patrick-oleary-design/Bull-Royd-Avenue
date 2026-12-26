import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { Box3, Raycaster, Vector2, Vector3 } from 'three'
import { useStore } from '../store'
import { findInteractableId, interactables, solid } from './registry'

const CENTRE = new Vector2(0, 0)

/**
 * Lives inside the <Canvas>. Finds what you're looking at, puts it in the store
 * for the prompt, and uses it when you press E. On a phone you tap the thing itself.
 * Unlike the one in 28B, walls get in the way: no opening a door from the next room.
 */
export function InteractionManager() {
  const camera = useThree((s) => s.camera), el = useThree((s) => s.gl.domElement)
  const ray = useMemo(() => new Raycaster(), [])
  const tick = useRef(0)

  const under = useMemo(() => {
    const eye = new Vector3(), ahead = new Vector3(), to = new Vector3(), box = new Box3()
    const clear = (far: number) => { ray.far = far; const hit = ray.intersectObjects([...solid], false)[0]; ray.far = Infinity; return !hit || hit.distance > far - 0.05 }
    return (at: Vector2, assist: boolean): string | null => {
      ray.setFromCamera(at, camera)
      for (const hit of ray.intersectObjects(interactables.objects(), true)) {
        const e = interactables.get(findInteractableId(hit.object) ?? '')
        if (e && !e.when()) continue
        if (e && hit.distance <= e.reach && clear(hit.distance)) return e.id
        break
      }
      if (!assist) return null
      // Nothing right under the dot: the nearest thing to it that you could reach
      eye.setFromMatrixPosition(camera.matrixWorld); camera.getWorldDirection(ahead)
      let best: string | null = null, least = 1
      for (const e of interactables.all()) {
        if (!e.when()) continue
        box.setFromObject(e.object)
        box.clampPoint(eye, to).sub(eye)
        if (to.length() > e.reach) continue
        box.getCenter(to); to.y = Math.min(box.max.y, Math.max(box.min.y, eye.y)); to.sub(eye)
        const far = to.length(), off = Math.acos(Math.min(1, ahead.dot(to) / far)) / (e.assist * Math.PI / 180)
        if (off >= least) continue
        ray.set(eye, to.normalize())
        if (clear(far)) { least = off; best = e.id }
      }
      return best
    }
  }, [camera, ray])

  useFrame(() => {
    if (tick.current++ % 3) return
    const s = useStore.getState()
    const id = s.started && !s.plan && !s.at ? under(CENTRE, true) : null
    const label = id ? interactables.get(id)!.label() : null
    if (s.using?.id !== id || (s.using?.label ?? null) !== label) s.set({ using: id ? { id, label: label! } : null })
  })

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.code !== 'KeyE' || e.repeat || e.metaKey || e.ctrlKey) return
      const s = useStore.getState()
      if (s.started && !s.at && s.using) interactables.get(s.using.id)?.onInteract()
    }
    let from: { x: number; y: number; t: number } | null = null
    const press = (e: PointerEvent) => { from = { x: e.clientX, y: e.clientY, t: performance.now() } }
    const lift = (e: PointerEvent) => {
      const s = useStore.getState()
      const tap = from && Math.hypot(e.clientX - from.x, e.clientY - from.y) < 8 && performance.now() - from.t < 350
      from = null
      if (!tap || !s.started || s.plan || s.at || e.pointerType === 'mouse') return
      const r = el.getBoundingClientRect()
      const id = under(new Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), false)
      if (id) interactables.get(id)?.onInteract()
    }
    window.addEventListener('keydown', key); el.addEventListener('pointerdown', press); el.addEventListener('pointerup', lift)
    return () => { window.removeEventListener('keydown', key); el.removeEventListener('pointerdown', press); el.removeEventListener('pointerup', lift) }
  }, [el, under])
  return null
}
