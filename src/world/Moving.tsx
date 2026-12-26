import { useFrame, useLoader } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { Box3, BufferAttribute, BufferGeometry, Color, Sphere, TextureLoader, Vector3, type Group, type Intersection, type Mesh, type Object3D, type Raycaster, type Texture } from 'three'
import { triangles, type Mover } from '../home/build'
import { timeCalled } from '../home/times'
import { TONES } from '../home/tones'
import { Interactable } from '../interactions/Interactable'
import { useStore } from '../store'
import { useFinishes } from './finishes'
import { SURE_COLOUR } from './House'
import { house, model } from './model'
import { drawFor, moveThings, moving, type Moving } from './slides'
import { plaster } from './surface'
import { eras, firstLight, lightFiles } from './times'

/** Everything that slides, and somebody to draw the curtains at night. */
export function MovingThings() {
  const time = useStore((s) => s.time)
  useEffect(() => drawFor(timeCalled(time).lamps), [time])
  useFrame((_, dt) => moveThings(Math.min(dt, 0.1)))
  return <>{moving.map((m) => <One key={m.name} it={m} />)}</>
}

function One({ it }: { it: Moving }) {
  firstLight(useLoader(TextureLoader, lightFiles('day')) as Texture[])
  const finishes = useFinishes(), sure = useStore((s) => s.sure), plan = useStore((s) => s.plan), year = it.parts[0].era
  const swing = useMemo(() => ({ value: it.now }), [it]), group = useRef<Group>(null)
  const parts = useMemo(() => it.parts.flatMap((m) => pieces(m).map((p) => ({ ...p, material: plaster({ moves: true, swing, finish: p.finish ? finishes[p.finish] : undefined, year: m.era }) }))), [it, swing]) // eslint-disable-line
  parts.forEach((p) => { p.g.setAttribute('color', sure ? p.known : p.tone); p.material.uniforms.bare.value = sure ? 1 : 0 })
  // A year that isn't showing has nothing in it to use
  useFrame(() => { swing.value = it.now; if (group.current) group.current.visible = (!year || eras[year].there.value > 0) && plan !== 'first' })
  const there = () => !year || eras[year].there.value > 0.5
  return (
    <Interactable id={it.name} label={() => it.use[it.wants]} onInteract={() => { it.wants = it.wants ? 0 : 1 }} when={there} assist={5}>
      <group ref={group}>{parts.map((p) => <mesh key={p.key} geometry={p.g} material={p.material} raycast={anywhere} />)}</group>
    </Interactable>
  )
}

/** Point anywhere in the space it can take up, and that's it you're pointing at: the whole window, for curtains. */
function anywhere(this: Object3D, ray: Raycaster, hits: Intersection[]) {
  const at = ray.ray.intersectBox((this as Mesh).geometry.boundingBox!, new Vector3())
  if (at) hits.push({ distance: ray.ray.origin.distanceTo(at), point: at, object: this })
}

/** One mesh for each thing it's made of. Every corner knows where it is and where it's going. */
function pieces(m: Mover) {
  const [from, to] = m.rest, step = m.moved[0] - from
  return [...new Set(model.faces.slice(from, to).map((f) => f.finish))].map((finish) => {
    const of = (add: number) => { const set = new Set(model.faces.slice(from + add, to + add).filter((f) => f.finish === finish)); return triangles(model.faces, model.atlas, (f) => set.has(f)) }
    const a = of(0), b = of(step), g = new BufferGeometry(), set = (name: string, v: Float32Array, n: number) => g.setAttribute(name, new BufferAttribute(v, n))
    set('position', a.position, 3); set('moved', b.position, 3); set('uv', a.uv, 2); set('uvOpen', b.uv, 2); g.setIndex(new BufferAttribute(a.index, 1))
    if (finish) set('place', a.place.map((v, i) => v / house.finishes[finish].size[i % 2]), 2)
    const paint = (c: (fi: number) => string) => { const k = new Color(), out = new Float32Array(a.position.length); a.face.forEach((fi, i) => k.set(c(fi)).toArray(out, i * 3)); return new BufferAttribute(out, 3) }
    // Big enough for both, so it isn't lost at the edge of the view
    const box = new Box3().setFromArray(a.position).union(new Box3().setFromArray(b.position)); g.boundingSphere = box.getBoundingSphere(new Sphere(new Vector3())); g.boundingBox = box; box.max.y += m.above
    return { key: `${m.id}-${finish}`, finish, g, tone: paint((fi) => model.faces[fi].colour ?? TONES[model.faces[fi].tone]), known: paint((fi) => SURE_COLOUR[model.faces[fi].sure]) }
  })
}
