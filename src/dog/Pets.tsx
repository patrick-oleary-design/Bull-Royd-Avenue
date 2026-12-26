import { useFrame, useLoader } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import { BoxGeometry, BufferAttribute, BufferGeometry, Color, PlaneGeometry, ShaderMaterial, SphereGeometry, TextureLoader, UniformsLib, UniformsUtils, Vector2, type Mesh, type Texture } from 'three'
import type { Pet } from '../home/types'
import { Interactable } from '../interactions/Interactable'
import { floorAt, others } from '../player/walk'
import { useStore } from '../store'
import { comingIn, inTheDoor } from '../world/hinges'
import { house } from '../world/model'
import { LIGHT, lightUniforms } from '../world/surface'
import { firstLight, lightFiles, sky } from '../world/times'
import { under, type Under } from './ground'
import { Dog } from './mind'
import { Skeleton } from './pose'
import { BONES, makeDog, type Body } from './shape'
import { atOnce, slowly } from './slowly'

/** Every pet in the house, as they are right now. */
export const dogs = new Map<string, Dog>()
const small = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches
const still = typeof location !== 'undefined' && location.search.includes('still')

export function Pets() { return <>{house.pets.map((p) => <OneDog key={p.id} pet={p} />)}</> }

/** Made a little at a time once the page is up, so she never holds up the front door. */
function OneDog({ pet }: { pet: Pet }) {
  const [body, setBody] = useState<Body | null>(null)
  useEffect(() => {
    const job = makeDog(pet.coat, (h) => { const c = new Color(h); return [c.r, c.g, c.b] })
    if (still) { setBody(atOnce(job)); return }
    return slowly(job, setBody)
  }, [pet])
  return body && <Shown pet={pet} body={body} />
}

/** The coat is the skin drawn again and again, a little further out each time, with fewer and fewer specks left in. */
function coat(b: Body, layers: number) {
  const n = b.position.length / 3, g = new BufferGeometry(), many = <T extends Float32Array | Uint8Array>(a: T, make: (l: number) => T) => { const o = make(a.length * (layers + 1)); for (let i = 0; i <= layers; i++) o.set(a, i * a.length); return o }
  const f = (a: Float32Array) => many(a, (l) => new Float32Array(l)), layer = new Float32Array(n * (layers + 1)), index = new Uint32Array(b.index.length * (layers + 1))
  for (let i = 0; i <= layers; i++) { layer.fill(i / layers, i * n, (i + 1) * n); for (let k = 0; k < b.index.length; k++) index[i * b.index.length + k] = b.index[k] + i * n }
  g.setAttribute('position', new BufferAttribute(f(b.position), 3)); g.setAttribute('normal', new BufferAttribute(f(b.normal), 3)); g.setAttribute('color', new BufferAttribute(f(b.colour), 3)); g.setAttribute('fur', new BufferAttribute(f(b.fur), 1)); g.setAttribute('layer', new BufferAttribute(layer, 1))
  g.setAttribute('bone', new BufferAttribute(many(b.bone, (l) => new Uint8Array(l)), 4)); g.setAttribute('weight', new BufferAttribute(f(b.weight), 4)); g.setIndex(new BufferAttribute(index, 1))
  return g
}

function Shown({ pet, body }: { pet: Pet; body: Body }) {
  firstLight(useLoader(TextureLoader, lightFiles('day')) as Texture[])
  const dog = useMemo(() => { const [x, y, z] = pet.beds[0], d = new Dog({ x, y, z, yaw: -2.1 }); dogs.set(pet.id, d); return d }, [pet])
  const skeleton = useMemo(() => new Skeleton(floorAt), [])
  const plan = useStore((s) => s.plan)
  const { g, hair, bits, shadow, uniforms } = useMemo(() => {
    const uniforms = { ...UniformsUtils.clone(UniformsLib.fog), ...lightUniforms(), bones: { value: skeleton.bones }, hereA: { value: [0, 1, 2, 3].map(() => new Vector2()) }, hereB: { value: [0, 1, 2, 3].map(() => new Vector2()) }, moved: { value: 1 }, sun: sky.sun, outdoors: { value: 0 } }
    const shared = `
      ${LIGHT}
      uniform vec2 hereA[4]; uniform vec2 hereB[4]; uniform float moved; uniform vec3 sun; uniform float outdoors;
      vec3 around(vec2 h[4]) { return (linear(light(h[0])) + linear(light(h[1])) + linear(light(h[2])) + linear(light(h[3]))) * 0.25; }`
    const hair = new ShaderMaterial({
      uniforms, vertexColors: true, fog: true,
      vertexShader: `
        #include <fog_pars_vertex>
        ${shared}
        attribute float fur; attribute float layer; attribute vec4 bone; attribute vec4 weight;
        uniform mat4 bones[${BONES.length}];
        varying vec3 paint; varying vec3 way; varying vec3 at; varying float up; varying float hairy; varying vec3 here; varying vec3 to; varying vec3 side;
        void main() {
          mat4 m = bones[int(bone.x)] * weight.x + bones[int(bone.y)] * weight.y + bones[int(bone.z)] * weight.z + bones[int(bone.w)] * weight.w;
          vec3 n = normalize(mat3(m) * normal);
          // Fur lies back along her, and hangs
          vec3 comb = normalize(vec3(0.0, -0.55, -0.85) - normal * dot(normal, vec3(0.0, -0.55, -0.85)) + vec3(0.0, 0.0, -1e-3));
          vec3 p = (m * vec4(position + (normal * 0.62 * layer + comb * 0.75 * layer * layer) * fur, 1.0)).xyz;
          p.y -= fur * layer * layer * 0.25;
          paint = color; way = n; side = normal; up = layer; hairy = fur; at = position + comb * layer * fur * -0.3; to = p - cameraPosition;
          here = mix(around(hereA), around(hereB), moved);
          vec4 mvPosition = viewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader: `
        #include <common>
        #include <fog_pars_fragment>
        varying vec3 paint; varying vec3 way; varying vec3 at; varying float up; varying float hairy; varying vec3 here; varying vec3 to; varying vec3 side;
        uniform vec3 sun; uniform float outdoors;
        float speck(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        void main() {
          vec3 n = normalize(way), s = abs(side);
          vec2 q = s.x > s.y && s.x > s.z ? at.zy : s.y > s.z ? at.xz : at.xy;
          // Hairs get coarser with distance, so they never boil
          float far = length(to), size = 640.0 / max(1.0, exp2(floor(log2(max(far, 0.5) / 0.9)) )); 
          vec2 c = q * vec2(size, size * 0.62); float h = speck(floor(c)), r = length(fract(c) - 0.5);
          if (up > 0.0 && (hairy < 0.0032 || h < up * 0.96 || r > 0.78 - up * 0.42)) discard;
          float key = 0.5 + 0.5 * dot(n, mix(vec3(0.0, 1.0, 0.0), sun, outdoors * 0.7)), rim = pow(1.0 - abs(dot(n, normalize(to))), 3.0);
          float clump = 0.86 + 0.28 * speck(floor(q * 95.0));
          vec3 col = paint * clump * mix(0.55, 1.12, up) * (0.42 + 0.72 * key) + vec3(0.05) * rim * up + vec3(0.02) * pow(key, 5.0) * h;
          // Too fine for the shape: the lines between her toes, and her mouth
          float foot = at.z > 0.0 ? 0.2 : -0.274, toe = abs(fract((abs(at.x) - 0.074) / 0.0125) - 0.5);
          if (at.y < 0.034 && at.y > 0.004) col *= 1.0 - 0.62 * smoothstep(0.17, 0.05, toe) * smoothstep(foot + 0.004, foot + 0.02, at.z);
          if (at.z > 0.46 && at.y > 0.55) col *= 1.0 - 0.72 * smoothstep(0.0026, 0.0008, abs(at.y - 0.6262 - (at.z - 0.5) * 0.03 - 0.35 * max(0.0, 0.49 - at.z))) * smoothstep(0.468, 0.482, at.z);
          gl_FragColor = vec4(here * col, 1.0);
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`,
    })
    const bits = new ShaderMaterial({ // eyes and nose
      uniforms, vertexColors: true,
      vertexShader: `${shared}
        varying vec3 n; varying vec3 to; varying vec3 paint; varying vec3 here;
        void main() { vec4 p = modelMatrix * vec4(position, 1.0); n = normalize(mat3(modelMatrix) * normal); to = p.xyz - cameraPosition; paint = color; here = mix(around(hereA), around(hereB), moved); gl_Position = projectionMatrix * viewMatrix * p; }`,
      fragmentShader: `
        varying vec3 n; varying vec3 to; varying vec3 paint; varying vec3 here;
        void main() { vec3 m = normalize(n), r = reflect(normalize(to), m); float shine = smoothstep(0.80, 0.93, r.y + 0.35 * r.x) + 0.12 * max(0.0, r.y); gl_FragColor = vec4(here * (paint * (0.6 + 0.4 * m.y) + shine * 0.75), 1.0);
          #include <colorspace_fragment>
        }`,
    })
    const shadow = new ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, uniforms: { dark: { value: 0.5 } }, vertexShader: 'varying vec2 p; void main() { p = position.xy * 2.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'varying vec2 p; uniform float dark; void main() { float d = dot(p, p); gl_FragColor = vec4(0.0, 0.0, 0.0, dark * pow(max(0.0, 1.0 - d), 1.4)); }' })
    return { g: coat(body, small ? 5 : 11), hair, bits, shadow, uniforms }
  }, [body, skeleton])

  const eyes = useMemo(() => {
    const paint = (q: BufferGeometry, c: string) => { const k = new Color(c), a = new Float32Array(q.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) k.toArray(a, i); q.setAttribute('color', new BufferAttribute(a, 3)); return q }
    const [x, y, z] = body.eye
    return { left: paint(new SphereGeometry(0.0122, 18, 14), '#1d0f07').translate(x - 0.002, y - 0.001, z - 0.0035), right: paint(new SphereGeometry(0.0122, 18, 14), '#1d0f07').translate(-x + 0.002, y - 0.001, z - 0.0035), nose: paint(new SphereGeometry(0.0145, 18, 12).scale(1.1, 0.82, 0.8), '#0a0909').translate(body.nose[0], body.nose[1] - 0.001, body.nose[2] - 0.004) }
  }, [body])

  const handle = useRef<Mesh>(null), blob = useRef<Mesh>(null), eyeL = useRef<Mesh>(null), eyeR = useRef<Mesh>(null), nose = useRef<Mesh>(null), fur = useRef<Mesh>(null), last = useRef<Under | null>(null), blink = useRef(2)
  const box = useMemo(() => new BoxGeometry(1, 1, 1), []), flat = useMemo(() => new PlaneGeometry(1, 1), [])
  useEffect(() => {
    const line = () => dog.line, door = (x: number, z: number, y: number) => dog.inDoorway(x, z, y); const late = () => dog.onHerWay; others.push(line); inTheDoor.push(door); comingIn.push(late)
    const stop = still ? (atOnce(dog.learn()), () => {}) : slowly(dog.learn(), () => {})
    return () => { stop(); others.splice(others.indexOf(line), 1); inTheDoor.splice(inTheDoor.indexOf(door), 1); comingIn.splice(comingIn.indexOf(late), 1) }
  }, [dog])

  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05); const s = dog.s
    if (useStore.getState().started || still) dog.step(dt)
    skeleton.update(s, dt)
    // The light where she is: four looks at the floor beneath her
    const m = dog.middle, down = under(m.x, (s.y + s.hy) / 2, m.z), a = uniforms.hereA.value as Vector2[], b = uniforms.hereB.value as Vector2[]
    if (down) {
      if (last.current && last.current.face !== down.face) { b.forEach((q, i) => a[i].copy(q)); uniforms.moved.value = 0 }
      ;[[0.16, 0.1], [-0.16, 0.1], [0.1, -0.16], [-0.1, -0.16]].forEach(([ox, oz], i) => { const q = under(m.x + ox, (s.y + s.hy) / 2, m.z + oz), use = q && q.face === down.face ? q : down; b[i].set(use.u, use.v) })
      uniforms.outdoors.value = down.face.inside ? 0 : 1; last.current = down
    }
    uniforms.moved.value = Math.min(1, uniforms.moved.value + dt / 0.35)
    blink.current -= dt; if (blink.current < -0.13) blink.current = 1.5 + Math.random() * 5
    const open = s.doze > 0.45 || blink.current < 0 ? 0.001 : 1
    const level = !plan || (plan === 'first' ? s.y > 1.9 : s.y < 1.9)
    for (const [r, eye] of [[eyeL, true], [eyeR, true], [nose, false]] as const) if (r.current) { r.current.matrix.copy(skeleton.head); r.current.matrixWorldNeedsUpdate = true; r.current.visible = level && (!eye || open === 1) }
    if (fur.current) fur.current.visible = level
    const yaw = Math.atan2(s.x - s.hx, s.z - s.hz), lie = s.down
    handle.current?.position.set(m.x, (s.y + s.hy) / 2 + 0.3 - lie * 0.12, m.z); handle.current?.scale.set(0.34, 0.6 - lie * 0.22, 1.05); handle.current?.rotation.set(0, yaw, 0)
    if (blob.current) { blob.current.visible = level && Math.abs(s.y - s.hy) < 0.1; blob.current.position.set(m.x, Math.max(s.y, s.hy) + 0.004, m.z); blob.current.rotation.set(-Math.PI / 2, 0, yaw); blob.current.scale.set(0.42 + lie * 0.06, 0.98 + lie * 0.1, 1); (blob.current.material as ShaderMaterial).uniforms.dark.value = 0.5 + 0.28 * lie }
  })
  return (
    <>
      <mesh ref={fur} geometry={g} material={hair} frustumCulled={false} />
      <mesh ref={eyeL} geometry={eyes.left} material={bits} matrixAutoUpdate={false} frustumCulled={false} />
      <mesh ref={eyeR} geometry={eyes.right} material={bits} matrixAutoUpdate={false} frustumCulled={false} />
      <mesh ref={nose} geometry={eyes.nose} material={bits} matrixAutoUpdate={false} frustumCulled={false} />
      <mesh ref={blob} geometry={flat} material={shadow} renderOrder={1} />
      <Interactable id={pet.id} label={() => `Stroke ${pet.name}`} onInteract={() => dog.stroke()} reach={2.1} assist={16}>
        <mesh ref={handle} geometry={box} visible={false} />
      </Interactable>
    </>
  )
}
