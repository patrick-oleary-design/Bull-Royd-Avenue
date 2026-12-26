import { useFrame, useLoader } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { BufferAttribute, BufferGeometry, Color, ShapeUtils, TextureLoader, Vector2, type Group, type Mesh, type Texture } from 'three'
import { madeOf, triangles, type Face, type Layer } from '../home/build'
import { TONES } from '../home/tones'
import type { Sure } from '../home/types'
import { solid } from '../interactions/registry'
import { useStore } from '../store'
import { house, lightMatches, model } from './model'
import { finishNames, useFinishes } from './finishes'
import { Mirrors } from './Mirror'
import { plaster } from './surface'
import { eras, firstLight, lightFiles } from './times'

const LAYERS: Layer[] = ['ground', 'groundTop', 'first', 'firstTop', 'roof', 'out']
export const SURE_COLOUR: Record<Sure, string> = { plan: '#e9e5dd', photo: '#8fb4c9', guess: '#e58a4e' }

/** The things that are the same in every era are drawn together; what's particular to one is drawn apart, so it can come and go. */
const belongs = (f: Face, finish: string | undefined, year?: string) => (year ? !!(f.era || f.in) && !!madeOf(f, year) && madeOf(f, year)!.finish === finish : !f.era && !f.in && f.finish === finish)
/** One mesh per layer and finish, so the plan can lift the lid off. Colour is per corner; light comes from the picture. */
function geometry(layer: Layer, finish?: string, year?: string) {
  const m = triangles(model.faces, model.atlas, (f: Face) => f.layer === layer && belongs(f, finish, year))
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(m.position, 3))
  g.setAttribute('uv', new BufferAttribute(m.uv, 2))
  g.setIndex(new BufferAttribute(m.index, 1))
  if (finish) { const { size, fit } = house.finishes[finish]; g.setAttribute('place', new BufferAttribute(fit ? m.fit : m.place.map((v, i) => v / size[i % 2]), 2)) }
  const paint = (of: (f: Face) => string) => {
    const c = new Float32Array(m.face.length * 3), k = new Color()
    m.face.forEach((fi, i) => k.set(of(model.faces[fi])).toArray(c, i * 3))
    return new BufferAttribute(c, 3)
  }
  if (!finish) {
    const own = new Float32Array(m.face.length * 3), dark = new Float32Array(m.face.length), k = new Color()
    m.face.forEach((fi, i) => { const f = model.faces[fi], s = f.glow ?? f.lit; if (s) { k.set(s[0]).multiplyScalar(s[1]).toArray(own, i * 3); dark[i] = f.lit ? 1 : 0 } })
    g.setAttribute('own', new BufferAttribute(own, 3)); g.setAttribute('dark', new BufferAttribute(dark, 1))
  }
  // With no light picture to go by, shade by which way things face
  const colour = (f: Face) => (year ? madeOf(f, year)!.colour : f.colour) ?? TONES[f.tone]
  const plain = (f: Face) => { const k = new Color(colour(f)).multiplyScalar(0.72 + 0.22 * f.n[1] + 0.1 * f.n[2] - 0.05 * f.n[0]); return `#${k.getHexString()}` }
  const tone = paint((f) => (lightMatches ? colour(f) : plain(f)))
  const sure = paint((f) => (f.layer === 'out' ? TONES[f.tone] : SURE_COLOUR[f.sure]))
  g.setAttribute('color', tone)
  return { g, tone, sure }
}

/** The dark tops of the walls when the lid is off. */
function cutTop(level: 'ground' | 'first') {
  const outline = house.footprint[level]
  const y = house.levels.find((l) => l.id === level)!.ceiling - 0.004
  const rooms = house.rooms.filter((r) => r.level === level && r.id !== 'bay').map((r) => r.outline)
  if (level === 'ground') {
    // The bay opens off the living room, so cut them out together
    const living = rooms[rooms.findIndex((_, i) => house.rooms.filter((r) => r.level === level && r.id !== 'bay')[i].id === 'living')]
    const at = living.length - 1
    rooms[rooms.indexOf(living)] = [...living.slice(0, at), [4.97, 7.03], [4.5, 7.44], [3.82, 7.44], [3.35, 7.03], living[at]]
  }
  return lid(outline, rooms, y)
}

function lid(outline: [number, number][], rooms: [number, number][][], y: number) {
  const toV = (p: [number, number][], ccw: boolean) => { const v = p.map((q) => new Vector2(q[0], q[1])); return ShapeUtils.isClockWise(v) === ccw ? v.reverse() : v }
  const shape = toV(outline, true), holes = rooms.map((r) => toV(r, false))
  const tris = ShapeUtils.triangulateShape(shape, holes)
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(new Float32Array([...shape, ...holes.flat()].flatMap((p) => [p.x, y, p.y])), 3))
  g.setIndex(tris.flatMap(([a, b, c]) => [a, c, b, a, b, c]))
  return g
}

export function House() {
  firstLight(useLoader(TextureLoader, lightFiles('day')) as Texture[])
  const plan = useStore((s) => s.plan), sure = useStore((s) => s.sure)
  const names = finishNames, finishes = useFinishes()
  const parts = useMemo(() => [undefined, ...house.eras.map((e) => e.id)].flatMap((year) => LAYERS.flatMap((layer) => [undefined, ...names].filter((n) => model.faces.some((f) => f.layer === layer && belongs(f, n, year)))
    .map((finish) => ({ key: `${layer}-${finish}-${year ?? 'always'}`, layer, finish, year, ...geometry(layer, finish, year), material: plaster(finish ? { finish: finishes[finish], year, glow: house.finishes[finish].glow } : { shines: true, year }) })))), []) // eslint-disable-line
  const cuts = useMemo(() => ({ ground: cutTop('ground'), first: cutTop('first') }), [])
  const nextDoor = useMemo(() => { const b = house.blocks.find((q) => q.id === 'next-door')!; return lid(b.outline, [], b.y1 + 0.02) }, [])
  parts.forEach((p) => { if (p.finish) p.material.uniforms.bare.value = sure ? 1 : 0 })
  const walls = useRef<Group>(null)
  useEffect(() => {
    const mine = walls.current?.children.filter((c) => c.name) ?? []
    mine.forEach((m) => solid.add(m))
    return () => mine.forEach((m) => solid.delete(m))
  }, [])
  useMemo(() => parts.forEach((p) => p.g.setAttribute('color', sure ? p.sure : p.tone)), [parts, sure])
  // Nothing of a year that isn't showing gets drawn, or gets in the way
  const meshes = useRef(new Map<string, Mesh>())
  useFrame(() => { for (const p of parts) if (p.year) { const m = meshes.current.get(p.key), on = eras[p.year].there.value > 0; if (m) { m.visible = on && show(p.layer); if (on) solid.add(m); else solid.delete(m) } } })
  const show = (l: Layer) => {
    if (!plan) return true
    if (plan === 'ground') return l === 'ground' || l === 'out'
    return l !== 'firstTop' && l !== 'roof'
  }
  return (
    <group ref={walls}>
      {parts.map((p) => <mesh key={p.key} name={p.key} geometry={p.g} material={p.material} visible={show(p.layer) && (!p.year || eras[p.year].there.value > 0)} ref={(m) => { if (m) meshes.current.set(p.key, m) }} />)}
      <Mirrors />
      {plan && <mesh geometry={cuts[plan]}><meshBasicMaterial color="#4a4640" /></mesh>}
      {plan && <mesh geometry={nextDoor}><meshBasicMaterial color="#a39d92" /></mesh>}
    </group>
  )
}
