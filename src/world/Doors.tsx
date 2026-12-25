import { useFrame, useLoader } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { BufferAttribute, BufferGeometry, Color, TextureLoader, type Group, type Texture } from 'three'
import { triangles, type Face, type Mesh } from '../home/build'
import { TONES } from '../home/tones'
import { Interactable } from '../interactions/Interactable'
import { useStore } from '../store'
import light from '../homes/bull-royd-avenue/light.json'
import { SURE_COLOUR } from './House'
import { doorLabel, doors, useDoor, type Door } from './hinges'
import { useFinishes } from './finishes'
import { house, model } from './model'
import { daylight, plaster } from './surface'
import { firstLight, lightFiles } from './times'

/** Every door, on its hinges. */
export function Doors() {
  const plan = useStore((s) => s.plan)
  useFrame(() => light.doors.forEach((id, i) => { daylight[i].value = doors.find((d) => d.id === id)?.now ?? 0 }))
  return <>{doors.map((d) => <Leaf key={d.id} door={d} visible={plan !== 'ground' || d.level === 'ground'} />)}</>
}

/** Each thing a door is made of is a mesh: the wood, the brass, the glass. All swing together. */
function Leaf({ door, visible }: { door: Door; visible: boolean }) {
  firstLight(useLoader(TextureLoader, lightFiles('day')) as Texture[])
  const finishes = useFinishes()
  const sure = useStore((s) => s.sure)
  const hinge = useRef<Group>(null)
  const swing = useMemo(() => ({ value: door.now }), [door])
  const parts = useMemo(() => {
    const [from, to] = door.shut, step = door.open[0] - from
    const kinds = [...new Set(model.faces.slice(from, to).map((f) => f.finish))]
    return kinds.map((finish) => {
      const of = (add: number) => { const set = new Set(model.faces.slice(from + add, to + add).filter((f) => f.finish === finish)); return triangles(model.faces, model.atlas, (f) => set.has(f)) }
      const shut = of(0), open = of(step), made = finish ? house.finishes[finish] : undefined
      const g = new BufferGeometry(), set = (name: string, a: Float32Array, n: number) => g.setAttribute(name, new BufferAttribute(a, n))
      // Measured from the hinge, so turning the group swings the door
      const p = shut.position.slice()
      for (let i = 0; i < p.length; i += 3) { p[i] -= door.hinge[0]; p[i + 2] -= door.hinge[1] }
      set('position', p, 3); set('normal', shut.normal, 3); set('uv', shut.uv, 2); set('uvOpen', open.uv, 2)
      g.setIndex(new BufferAttribute(shut.index, 1))
      const paint = (of: (f: Face) => string) => { const k = new Color(), a = new Float32Array(p.length); shut.face.forEach((fi, i) => k.set(of(model.faces[fi])).toArray(a, i * 3)); return new BufferAttribute(a, 3) }
      const tone = paint((f) => f.colour ?? TONES[f.tone]), known = paint((f) => SURE_COLOUR[f.sure])
      g.setAttribute('color', tone)
      if (made?.glass) glaze(g, shut, open, door); else if (made) set('place', shut.place.map((v, i) => v / made.size[i % 2]), 2)
      const material = plaster({ leaf: true, swing, finish: finish ? finishes[finish] : undefined, glass: made?.glass })
      return { finish, g, material, tone, known, glass: !!made?.glass }
    })
  }, [door, swing]) // eslint-disable-line
  useMemo(() => parts.forEach((p) => { p.g.setAttribute('color', sure ? p.known : p.tone); p.material.uniforms.bare.value = sure ? 1 : 0 }), [parts, sure])
  // Which way round it turns: whichever carries the shut leaf's direction away from `out`
  const way = door.along[0] * door.out[1] - door.along[1] * door.out[0] > 0 ? 1 : -1
  useFrame(() => { swing.value = door.now; if (hinge.current) hinge.current.rotation.y = way * door.now * door.swing })
  return (
    <Interactable id={door.id} label={() => doorLabel(door)} onInteract={() => useDoor(door)}>
      <group ref={hinge} position={[door.hinge[0], 0, door.hinge[1]]} rotation-y={way * (door.startsShut ? 0 : door.swing)} visible={visible}>
        {parts.map((p) => <mesh key={p.finish ?? 'paint'} geometry={p.g} material={p.material} renderOrder={p.glass ? 3 : 0} />)}
      </group>
    </Interactable>
  )
}

/** Tells each side of the glass where on the pattern it is, and where the light on its other side is kept. */
function glaze(g: BufferGeometry, shut: Mesh, open: Mesh, door: Door) {
  const n = shut.face.length, place = new Float32Array(n * 2), far = new Float32Array(n * 2), farOpen = new Float32Array(n * 2), dim = new Float32Array(n)
  const along = (i: number) => (shut.position[i * 3] - door.hinge[0]) * door.along[0] + (shut.position[i * 3 + 2] - door.hinge[1]) * door.along[1]
  for (let i = 0; i < n; i++) {
    const mine = [...shut.face.keys()].filter((j) => shut.face[j] === shut.face[i]), s = mine.map(along), y = mine.map((j) => shut.position[j * 3 + 1])
    place[i * 2] = (along(i) - Math.min(...s)) / (Math.max(...s) - Math.min(...s)); place[i * 2 + 1] = (shut.position[i * 3 + 1] - Math.min(...y)) / (Math.max(...y) - Math.min(...y))
    let best = 0, near = Infinity
    for (let j = 0; j < n; j++) if (shut.face[j] !== shut.face[i]) { const d = Math.hypot(...[0, 1, 2].map((k) => shut.position[i * 3 + k] - shut.position[j * 3 + k])); if (d < near) { near = d; best = j } }
    far.set(shut.uv.subarray(best * 2, best * 2 + 2), i * 2); farOpen.set(open.uv.subarray(best * 2, best * 2 + 2), i * 2)
    // Rooms are lit up as an eye would see them from indoors. From the garden they look dark
    dim[i] = model.faces[shut.face[i]].inside ? 1.05 : 0.09
  }
  for (const [name, a, k] of [['place', place, 2], ['uvFar', far, 2], ['uvFarOpen', farOpen, 2], ['dim', dim, 1]] as const) g.setAttribute(name, new BufferAttribute(a, k))
}
