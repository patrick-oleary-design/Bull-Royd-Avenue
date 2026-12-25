import { useFrame, useLoader } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { BufferAttribute, BufferGeometry, Color, TextureLoader, type Group } from 'three'
import { triangles } from '../home/build'
import { TONES } from '../home/tones'
import { Interactable } from '../interactions/Interactable'
import { useStore } from '../store'
import light from '../homes/bull-royd-avenue/light.json'
import { SURE_COLOUR } from './House'
import { doorLabel, doors, useDoor, type Door } from './hinges'
import { model } from './model'
import { daylight, lightFiles, plaster } from './surface'

/** Every door, on its hinges. */
export function Doors() {
  const plan = useStore((s) => s.plan)
  useFrame(() => light.doors.forEach((id, i) => { daylight[i].value = doors.find((d) => d.id === id)?.now ?? 0 }))
  return <>{doors.map((d) => <Leaf key={d.id} door={d} visible={plan !== 'ground' || d.level === 'ground'} />)}</>
}

function Leaf({ door, visible }: { door: Door; visible: boolean }) {
  const pictures = useLoader(TextureLoader, lightFiles)
  const sure = useStore((s) => s.sure)
  const hinge = useRef<Group>(null)
  const { geometry, material, swing, tone, known } = useMemo(() => {
    const of = ([from, to]: [number, number]) => triangles(model.faces, model.atlas, (f) => { const i = model.faces.indexOf(f); return i >= from && i < to })
    const shut = of(door.shut), open = of(door.open)
    const g = new BufferGeometry()
    // Measured from the hinge, so turning the group swings the door
    const p = shut.position.slice()
    for (let i = 0; i < p.length; i += 3) { p[i] -= door.hinge[0]; p[i + 2] -= door.hinge[1] }
    g.setAttribute('position', new BufferAttribute(p, 3))
    g.setAttribute('uv', new BufferAttribute(shut.uv, 2))
    g.setAttribute('uvOpen', new BufferAttribute(open.uv, 2))
    g.setIndex(new BufferAttribute(shut.index, 1))
    const paint = (c: string) => { const k = new Color(c), a = new Float32Array(p.length); for (let i = 0; i < a.length; i += 3) k.toArray(a, i); return new BufferAttribute(a, 3) }
    const f = model.faces[door.shut[0]], tone = paint(TONES[f.tone]), known = paint(SURE_COLOUR[f.sure])
    g.setAttribute('color', tone)
    const swing = { value: door.now }
    return { geometry: g, material: plaster(pictures, { leaf: true, swing }), swing, tone, known }
  }, [door, pictures])
  useMemo(() => geometry.setAttribute('color', sure ? known : tone), [geometry, sure, known, tone])
  // Which way round it turns: whichever carries the shut leaf's direction away from `out`
  const way = door.along[0] * door.out[1] - door.along[1] * door.out[0] > 0 ? 1 : -1
  useFrame(() => { swing.value = door.now; if (hinge.current) hinge.current.rotation.y = way * door.now * door.swing })
  return (
    <Interactable id={door.id} label={() => doorLabel(door)} onInteract={() => useDoor(door)}>
      <group ref={hinge} position={[door.hinge[0], 0, door.hinge[1]]} rotation-y={way * (door.startsShut ? 0 : door.swing)} visible={visible}><mesh geometry={geometry} material={material} /></group>
    </Interactable>
  )
}
