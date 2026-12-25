import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import { PlaneGeometry } from 'three'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import { MIRROR_FRAME } from '../home/things'
import { useStore } from '../store'
import { house } from './model'

/** Rooms you could see it from. Anywhere else it isn't drawn: a mirror means drawing the house twice. */
const FROM = new Set(['living', 'bay', 'dining'])

/** The glass in every mirror. (You aren't in it. Nobody's home yet.) */
export function Mirrors() {
  const all = useMemo(() => house.things.filter((t) => t.kind === 'mirror').map((t) => {
    const [w, h] = t.size!.map((v) => v - 2 * MIRROR_FRAME), a = (t.yaw * Math.PI) / 180, small = matchMedia('(pointer: coarse)').matches
    const m = new Reflector(new PlaneGeometry(w, h), { textureWidth: small ? 512 : 1024, textureHeight: Math.round((small ? 512 : 1024) * (h / w)), clipBias: 0.002, color: 0x7b7d7c, multisample: 4 })
    m.position.set(t.at[0] + Math.sin(a) * 0.007, t.y + t.size![1] / 2, t.at[1] + Math.cos(a) * 0.007); m.rotation.y = a
    return m
  }), [])
  useEffect(() => () => all.forEach((m) => m.dispose()), [all])
  useFrame(() => { const s = useStore.getState(), on = !s.plan && !s.sure && FROM.has(s.room ?? ''); all.forEach((m) => { m.visible = on }) })
  return <>{all.map((m) => <primitive key={m.uuid} object={m} />)}</>
}
