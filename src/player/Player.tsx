import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { Vector3, type PerspectiveCamera } from 'three'
import { useStore } from '../store'
import { house } from '../world/model'
import { eyeOf, look, roomAt, step, walk } from './walk'

const plan = { turn: 0, tilt: 0.62, far: 15 }
const middle = new Vector3(3, 0, 3.6)

/** Your eyes, or the view down onto the plan. */
export function Player() {
  const camera = useThree((s) => s.camera) as PerspectiveCamera
  const el = useThree((s) => s.gl.domElement)
  const size = useThree((s) => s.size)
  const drag = useRef<{ id: number; x: number; y: number } | null>(null)

  useEffect(() => {
    const down = (e: KeyboardEvent) => { if (!e.metaKey && !e.ctrlKey && !e.altKey) walk.keys.add(e.code) }
    const up = (e: KeyboardEvent) => walk.keys.delete(e.code)
    const clear = () => walk.keys.clear()
    const move = (dx: number, dy: number, speed?: number) => {
      const s = useStore.getState()
      if (!s.started) return
      if (s.plan) { plan.turn -= dx * 0.006; plan.tilt = Math.min(1.25, Math.max(0.02, plan.tilt - dy * 0.005)) } else look(dx, dy, speed)
    }
    const mouse = (e: MouseEvent) => { if (document.pointerLockElement === el) move(e.movementX, e.movementY) }
    const press = (e: PointerEvent) => {
      const s = useStore.getState()
      if (!s.started) return
      drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
      // Take hold of the mouse where the browser allows it; dragging works everywhere
      if (e.pointerType === 'mouse' && !s.plan && document.pointerLockElement !== el) { try { void Promise.resolve(el.requestPointerLock?.()).catch(() => {}) } catch { /* drag instead */ } }
    }
    const shift = (e: PointerEvent) => {
      const d = drag.current
      if (!d || d.id !== e.pointerId || document.pointerLockElement === el) return
      move(e.clientX - d.x, e.clientY - d.y, e.pointerType === 'mouse' ? 0.0035 : 0.0052)
      d.x = e.clientX; d.y = e.clientY
    }
    const lift = (e: PointerEvent) => { if (drag.current?.id === e.pointerId) drag.current = null }
    const wheel = (e: WheelEvent) => { if (useStore.getState().plan) plan.far = Math.min(30, Math.max(6, plan.far * (1 + e.deltaY * 0.001))) }
    window.addEventListener('keydown', down); window.addEventListener('keyup', up); window.addEventListener('blur', clear)
    document.addEventListener('mousemove', mouse)
    el.addEventListener('pointerdown', press); window.addEventListener('pointermove', shift); window.addEventListener('pointerup', lift); window.addEventListener('pointercancel', lift)
    el.addEventListener('wheel', wheel, { passive: true })
    return () => {
      window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); window.removeEventListener('blur', clear)
      document.removeEventListener('mousemove', mouse)
      el.removeEventListener('pointerdown', press); window.removeEventListener('pointermove', shift); window.removeEventListener('pointerup', lift); window.removeEventListener('pointercancel', lift)
      el.removeEventListener('wheel', wheel)
    }
  }, [el])

  useFrame((_, dt) => {
    const s = useStore.getState()
    const tall = size.height > size.width
    if (s.plan) {
      const y = house.levels.find((l) => l.id === s.plan)!.floor, far = plan.far * (tall ? 1.5 : 1)
      camera.position.set(middle.x + Math.sin(plan.turn) * Math.sin(plan.tilt) * far, y + Math.cos(plan.tilt) * far, middle.z + Math.cos(plan.turn) * Math.sin(plan.tilt) * far)
      camera.up.set(0, 1, 0)
      camera.lookAt(middle.x, y, middle.z)
      if (camera.fov !== 42) { camera.fov = 42; camera.updateProjectionMatrix() }
      return
    }
    walk.grow = eyeOf(house.heights.find((h) => h.id === s.height)!.metres)
    if (s.started) step(Math.min(dt, 0.05))
    else { walk.tall = walk.grow; walk.eye = walk.y + walk.tall }
    const fov = tall ? 78 : 64
    if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix() }
    camera.position.set(walk.x, walk.eye, walk.z)
    camera.rotation.set(walk.pitch, walk.yaw, 0, 'YXZ')
    const id = roomAt()?.id ?? null
    if (id !== s.room) s.set({ room: id })
  })
  return null
}
