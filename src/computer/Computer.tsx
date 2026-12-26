import { useMemo, useSyncExternalStore, useEffect } from 'react'
import { BoxGeometry } from 'three'
import { MONITOR } from '../home/monitor'
import { Interactable } from '../interactions/Interactable'
import { hold } from '../player/mouse'
import { walk } from '../player/walk'
import { useStore } from '../store'
import { house } from '../world/model'
import { moving } from '../world/slides'
import { Desktop, SCREEN } from './Desktop'

const desk = house.things.find((t) => t.kind === 'computer-desk')
const shelf = moving.find((m) => m.name === 'keyboard')
const leave = () => { if (shelf) shelf.wants = 0; useStore.getState().set({ at: null }); hold() }
const use = () => { if (shelf) shelf.wants = 1; walk.keys.clear(); document.exitPointerLock?.(); useStore.getState().set({ at: 'computer' }) }

/** How near to lean in, so the monitor's glass fills most of the window; and how big that makes it. */
export function lean(w: number, h: number, fov: number) {
  const high = Math.min(h * 0.86, (w * 0.94 * MONITOR.size[1]) / MONITOR.size[0]), far = (MONITOR.size[1] * h) / (high * 2 * Math.tan((fov * Math.PI) / 360))
  return { high, wide: (high * MONITOR.size[0]) / MONITOR.size[1], far }
}
/** The middle of the glass, and which way it faces. */
export const glass = desk && (() => { const a = (desk.yaw * Math.PI) / 180, [x, y, z] = MONITOR.at; return { at: [desk.at[0] + x * Math.cos(a) + z * Math.sin(a), desk.y + y, desk.at[1] - x * Math.sin(a) + z * Math.cos(a)] as [number, number, number], yaw: a } })()

/** In the room: something to press E on. */
export function Computer() {
  const box = useMemo(() => new BoxGeometry(0.62, 0.62, 0.62), [])
  if (!desk || !glass) return null
  return (
    <Interactable id="computer" label={() => 'Use the computer'} onInteract={use} when={() => !desk.era || walk.era === desk.era} assist={5}>
      <mesh geometry={box} visible={false} position={[glass.at[0] + Math.sin(glass.yaw) * -0.1, glass.at[1] - 0.08, glass.at[2] + Math.cos(glass.yaw) * -0.1]} rotation-y={glass.yaw} />
    </Interactable>
  )
}

const size = () => `${window.innerWidth}x${window.innerHeight}`
/** On the glass: the real thing, laid exactly over the picture of it. */
export function ComputerScreen() {
  const on = useStore((s) => s.at === 'computer')
  const [w, h] = useSyncExternalStore((f) => { window.addEventListener('resize', f); return () => window.removeEventListener('resize', f) }, size).split('x').map(Number)
  useEffect(() => { if (!on) return; const key = (e: KeyboardEvent) => { if (e.key === 'Escape') leave() }; window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key) }, [on])
  if (!on) return null
  const { wide, high } = lean(w, h, h > w ? 78 : 64), scale = wide / SCREEN.w
  return (
    <>
      <div className="crt" style={{ width: wide, height: high, marginLeft: -wide / 2, marginTop: -high / 2 }}><div style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `scale(${scale}, ${high / SCREEN.h})` }}><Desktop scale={scale} onLeave={leave} /></div></div>
      <button className="crt-out" onClick={leave} aria-label="Leave the computer"><kbd>Esc</kbd>Leave</button>
    </>
  )
}
