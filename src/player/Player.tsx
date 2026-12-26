import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { Vector3, type PerspectiveCamera } from 'three'
import { glass, lean } from '../computer/Computer'
import { useStore } from '../store'
import { eraOf, house } from '../world/model'
import { held, hold, mouse as pointer } from './mouse'
import { eyeOf, inDoorway, look, roomAt, step, walk } from './walk'

const plan = { turn: 0, tilt: 0.62, far: 15 }
const middle = new Vector3(3, 0, 3.6)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

/** Your eyes, or the view down onto the plan. */
export function Player() {
  const camera = useThree((s) => s.camera) as PerspectiveCamera
  const el = useThree((s) => s.gl.domElement)
  const size = useThree((s) => s.size)
  /** Without hold of the mouse: which way it's leaning on the edge of the window, -1 to 1. */
  const edge = useRef(0)
  /** How far you've leant in to the computer, 0 to 1. */
  const near = useRef(0)
  const drag = useRef<{ id: number; x: number; y: number } | null>(null)

  useEffect(() => {
    const down = (e: KeyboardEvent) => { if (!e.metaKey && !e.ctrlKey && !e.altKey && !useStore.getState().at) walk.keys.add(e.code) }
    const up = (e: KeyboardEvent) => walk.keys.delete(e.code)
    const clear = () => walk.keys.clear()
    const move = (dx: number, dy: number, speed?: number) => {
      const s = useStore.getState()
      if (!s.started || s.at) return
      if (s.plan) { plan.turn -= dx * 0.006; plan.tilt = Math.min(1.25, Math.max(0.02, plan.tilt - dy * 0.005)) } else look(dx, dy, speed)
    }
    const spike = (v: number) => Math.max(-150, Math.min(150, v))
    const mouse = (e: MouseEvent) => {
      const s = useStore.getState(), x = e.clientX / window.innerWidth, y = e.clientY / window.innerHeight
      edge.current = 0
      if (held()) return move(spike(e.movementX), spike(e.movementY))
      if (matchMedia('(pointer: coarse)').matches || s.plan || pointer.away || drag.current) return
      // On the title page, looking about: the view leans the way the pointer goes
      if (!s.started) { walk.lookYaw = (house.start.yaw * Math.PI) / 180 - (x - 0.5) * 1.1; walk.lookPitch = 0.07 + (0.5 - y) * 0.45; return }
      if (e.target !== el) return
      move(spike(e.movementX), spike(e.movementY), 0.0042)
      edge.current = x < 0.08 ? -(1 - x / 0.08) : x > 0.92 ? (x - 0.92) / 0.08 : 0
    }
    const leave = () => { edge.current = 0 }
    const press = (e: PointerEvent) => {
      const s = useStore.getState()
      if (!s.started || s.at) return
      drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
      if (e.pointerType === 'mouse' && !s.plan) hold()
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
    document.addEventListener('mousemove', mouse); document.documentElement.addEventListener('mouseleave', leave)
    el.addEventListener('pointerdown', press); window.addEventListener('pointermove', shift); window.addEventListener('pointerup', lift); window.addEventListener('pointercancel', lift)
    el.addEventListener('wheel', wheel, { passive: true })
    return () => {
      window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); window.removeEventListener('blur', clear)
      document.removeEventListener('mousemove', mouse); document.documentElement.removeEventListener('mouseleave', leave)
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
    walk.era = eraOf(s.height)
    walk.metres = house.heights.find((h) => h.id === s.height)!.metres; walk.grow = eyeOf(walk.metres)
    if (!!walk.seat !== s.sitting) s.set({ sitting: !!walk.seat })
    if (edge.current && s.started && !held()) look(edge.current * dt * 700, 0)
    if (s.started) step(Math.min(dt, 0.05))
    else { const k = 1 - Math.exp(-dt * 5); walk.yaw += (walk.lookYaw - walk.yaw) * k; walk.pitch += (walk.lookPitch - walk.pitch) * k; walk.tall = walk.grow; walk.eye = walk.y + walk.tall }
    const fov = tall ? 78 : 64
    if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix() }
    // Leaning in to the computer, and back out again
    near.current += ((s.at === 'computer' ? 1 : 0) - near.current) * (1 - Math.exp(-dt * 7)); if (near.current < 0.002) near.current = 0
    const q = near.current, far = q && glass ? lean(size.width, size.height, fov).far : 0, to = Math.atan2(Math.sin((glass?.yaw ?? 0) - walk.yaw), Math.cos((glass?.yaw ?? 0) - walk.yaw))
    if (q && glass) camera.position.set(mix(walk.x, glass.at[0] + Math.sin(glass.yaw) * far, q), mix(walk.eye, glass.at[1], q), mix(walk.z, glass.at[2] + Math.cos(glass.yaw) * far, q))
    else camera.position.set(walk.x, walk.eye, walk.z)
    camera.rotation.set(walk.pitch * (1 - q), walk.yaw + to * q, 0, 'YXZ')
    const id = roomAt()?.id ?? (inDoorway() ? s.room : null)
    if (id !== s.room) s.set({ room: id })
  })
  return null
}
