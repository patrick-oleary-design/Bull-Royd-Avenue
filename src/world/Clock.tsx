import { useFrame, useLoader } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { BufferAttribute, BufferGeometry, Color, TextureLoader, type Group, type Texture } from 'three'
import { clockTime, timeCalled } from '../home/times'
import type { Thing } from '../home/types'
import { useStore } from '../store'
import { house, model } from './model'
import { plaster } from './surface'
import { firstLight, lightFiles } from './times'

const SECONDS = location.search.includes('still') ? 0 : 2.6
/** The hands of every clock. Change the time of day and they sweep round to it, forwards, the long way if need be. */
export function Clocks() { return <>{house.things.filter((t) => t.kind === 'clock').map((t) => <Hands key={t.id} clock={t} />)}</> }

function Hands({ clock }: { clock: Thing }) {
  firstLight(useLoader(TextureLoader, lightFiles('day')) as Texture[])
  const hour = useRef<Group>(null), minute = useRef<Group>(null), time = useStore((s) => s.time)
  const at = useRef({ from: clockTime(timeCalled(time)), to: clockTime(timeCalled(time)), t: 1 })
  const { short, long, material } = useMemo(() => {
    // Lit by whatever falls on the face behind them
    const face = model.faces.filter((f) => f.room === clock.id && f.n[1] === 0).sort((a, b) => b.chart[2] * b.chart[3] - a.chart[2] * a.chart[3])[0], [x, y, w, h] = face.chart, uv = [(x + w / 2) / model.atlas[0], (y + h / 2) / model.atlas[1]], ink = new Color('#1c1a18')
    const hand = (l: number, wide: number, z: number) => {
      const p = [[-wide, -0.02], [wide, -0.02], [wide * 0.4, l], [-wide * 0.4, l]], g = new BufferGeometry()
      g.setAttribute('position', new BufferAttribute(new Float32Array(p.flatMap(([a, b]) => [a, b, z])), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(p.flatMap(() => uv)), 2)); g.setAttribute('color', new BufferAttribute(new Float32Array(p.flatMap(() => ink.toArray())), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g
    }
    return { short: hand(0.05, 0.005, 0.02), long: hand(0.082, 0.0035, 0.022), material: plaster() }
  }, [clock])
  useFrame((_, dt) => {
    const a = at.current, to = clockTime(timeCalled(useStore.getState().time))
    if ((((to - a.to) % 720) + 720) % 720 > 1e-6) { const now = a.from + (a.to - a.from) * ease(a.t); a.from = now; a.to = now + ((((to - now) % 720) + 720) % 720); a.t = 0 }
    a.t = SECONDS ? Math.min(1, a.t + dt / SECONDS) : 1
    const m = a.from + (a.to - a.from) * ease(a.t)
    if (hour.current) hour.current.rotation.z = -(m / 720) * 2 * Math.PI
    if (minute.current) minute.current.rotation.z = -(m / 60) * 2 * Math.PI
  })
  return (
    <group position={[clock.at[0], clock.y, clock.at[1]]} rotation-y={(clock.yaw * Math.PI) / 180}>
      <group ref={hour}><mesh geometry={short} material={material} /></group><group ref={minute}><mesh geometry={long} material={material} /></group>
    </group>
  )
}
const ease = (t: number) => t * t * (3 - 2 * t)
