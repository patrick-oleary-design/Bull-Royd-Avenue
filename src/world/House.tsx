import { useLoader, useThree } from '@react-three/fiber'
import { useMemo } from 'react'
import { BufferAttribute, BufferGeometry, Color, FrontSide, MeshBasicMaterial, NoColorSpace, ShapeUtils, SRGBColorSpace, TextureLoader, Vector2 } from 'three'
import { triangles, type Face, type Layer } from '../home/build'
import { TONES } from '../home/tones'
import type { Sure } from '../home/types'
import { useStore } from '../store'
import { house, lightMatches, model } from './model'

const LAYERS: Layer[] = ['ground', 'groundTop', 'first', 'firstTop', 'roof', 'out']
export const SURE_COLOUR: Record<Sure, string> = { plan: '#e9e5dd', photo: '#8fb4c9', guess: '#e58a4e' }

/** One mesh per layer, so the plan can lift the lid off. Colour is per corner; light comes from the picture. */
function geometry(layer: Layer) {
  const m = triangles(model.faces, model.atlas, (f: Face) => f.layer === layer)
  const g = new BufferGeometry()
  g.setAttribute('position', new BufferAttribute(m.position, 3))
  g.setAttribute('uv', new BufferAttribute(m.uv, 2))
  g.setIndex(new BufferAttribute(m.index, 1))
  const paint = (of: (f: Face) => string) => {
    const c = new Float32Array(m.face.length * 3), k = new Color()
    m.face.forEach((fi, i) => k.set(of(model.faces[fi])).toArray(c, i * 3))
    return new BufferAttribute(c, 3)
  }
  // With no light picture to go by, shade by which way things face
  const plain = (f: Face) => { const k = new Color(TONES[f.tone]).multiplyScalar(0.72 + 0.22 * f.n[1] + 0.1 * f.n[2] - 0.05 * f.n[0]); return `#${k.getHexString()}` }
  const tone = paint((f) => (lightMatches ? TONES[f.tone] : plain(f)))
  const sure = paint((f) => (f.layer === 'out' ? TONES[f.tone] : SURE_COLOUR[f.sure]))
  g.setAttribute('color', tone)
  return { g, tone, sure }
}

/** The dark tops of the walls when the lid is off. */
function cutTop(level: 'ground' | 'first') {
  const outline = house.shell.find((s) => s.level === level)!.outline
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
  const texture = useLoader(TextureLoader, `${import.meta.env.BASE_URL}bake/light.png`)
  const max = useThree((s) => s.gl.capabilities.getMaxAnisotropy())
  const plan = useStore((s) => s.plan), sure = useStore((s) => s.sure)
  const parts = useMemo(() => LAYERS.map((l) => ({ layer: l, ...geometry(l) })), [])
  const cuts = useMemo(() => ({ ground: cutTop('ground'), first: cutTop('first') }), [])
  const nextDoor = useMemo(() => { const b = house.blocks.find((q) => q.id === 'next-door')!; return lid(b.outline, [], b.y1 + 0.02) }, [])
  const material = useMemo(() => {
    texture.colorSpace = lightMatches ? SRGBColorSpace : NoColorSpace
    texture.generateMipmaps = false
    texture.minFilter = texture.magFilter // no smaller versions: they'd blur one patch into the next
    texture.anisotropy = max
    return new MeshBasicMaterial({ map: lightMatches ? texture : null, vertexColors: true, side: FrontSide })
  }, [texture, max])
  useMemo(() => parts.forEach((p) => p.g.setAttribute('color', sure ? p.sure : p.tone)), [parts, sure])
  const show = (l: Layer) => {
    if (!plan) return true
    if (plan === 'ground') return l === 'ground' || l === 'out'
    return l !== 'firstTop' && l !== 'roof'
  }
  return (
    <group>
      {parts.map((p) => <mesh key={p.layer} geometry={p.g} material={material} visible={show(p.layer)} />)}
      {plan && <mesh geometry={cuts[plan]}><meshBasicMaterial color="#4a4640" /></mesh>}
      {plan && <mesh geometry={nextDoor}><meshBasicMaterial color="#a39d92" /></mesh>}
    </group>
  )
}
