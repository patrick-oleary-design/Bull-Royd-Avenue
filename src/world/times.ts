import { useFrame, useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import { Color, Fog, LinearFilter, NoColorSpace, TextureLoader, Vector3, type Texture } from 'three'
import { TIMES, timeCalled, type Time } from '../home/times'
import { sunDirection } from '../home/sun'
import baked from '../homes/bull-royd-avenue/light.json'
import { useStore } from '../store'
import { house } from './model'

export type TimeId = Time['id']
/** The pictures of the light at one time of day: the house shut up, then what each outside door lets in. */
export const lightFiles = (t: TimeId) => ['', ...baked.doors.map((d) => `-${d}`)].map((d) => `${import.meta.env.BASE_URL}bake/${t}${d}.png`)

/** Two sets of light, and how far it's gone from the first to the second. Every material shares these. */
const slots = () => Array.from({ length: baked.doors.length + 1 }, () => ({ value: null as Texture | null }))
export const light = { from: slots(), to: slots(), blend: { value: 0 } }

const ready = (t: Texture) => { t.colorSpace = NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = LinearFilter; t.needsUpdate = true; return t }
/** What the page opens with. */
export function firstLight(pictures: Texture[]) {
  if (!light.from[0].value) pictures.forEach((p, i) => { light.from[i].value = light.to[i].value = ready(p) })
}

// --- everything else that changes with the hour ------------------------------------
const v3 = (a: number[]) => new Vector3(...(a as [number, number, number]))
function look(t: Time) {
  return {
    zenith: new Color(t.sky.zenith), horizon: new Color(t.sky.horizon), cloud: new Color(t.sky.cloud), shade: new Color(t.sky.shade), sunCol: new Color(t.sky.sun),
    sun: v3(t.moon ?? sunDirection(house.place, t.day, t.hours)).normalize(), frostIn: v3(t.glass.frostIn), frostOut: v3(t.glass.frostOut),
    clouds: t.sky.clouds, glow: t.sky.glow, stars: t.sky.stars, seeIn: t.glass.seeIn, bright: t.glass.bright, door: t.glass.door, lamps: t.lamps ? 1 : 0,
  }
}
type Look = ReturnType<typeof look>
const LOOKS = Object.fromEntries(TIMES.map((t) => [t.id, look(t)])) as Record<TimeId, Look>
const keys = Object.keys(LOOKS.day) as (keyof Look)[]
/** As it is this moment, as uniforms. */
export const sky = Object.fromEntries(keys.map((k) => { const v = LOOKS.day[k]; return [k, { value: typeof v === 'number' ? v : v.clone() }] })) as { [K in keyof Look]: { value: Look[K] } }

const SECONDS = location.search.includes('still') ? 0 : 2.6
const loaded = new Map<TimeId, Texture[]>()
const fetchTime = async (t: TimeId) => { if (!loaded.has(t)) loaded.set(t, (await Promise.all(lightFiles(t).map((f) => new TextureLoader().loadAsync(f)))).map(ready)); return loaded.get(t)! }

/** Watches the clock: fetches the light for the time you've picked, then lets one fade into the other. */
export function Times() {
  const time = useStore((s) => s.time), scene = useThree((s) => s.scene), gl = useThree((s) => s.gl)
  useEffect(() => {
    let off = false
    void fetchTime(time).then((next) => {
      if (off) return
      if (light.to[0].value === next[0]) return
      // Changed your mind half way: start from whichever it was nearer to
      if (light.blend.value > 0.5) light.from.forEach((s, i) => { s.value = light.to[i].value })
      next.forEach((p, i) => { gl.initTexture(p); light.to[i].value = p }); light.blend.value = 0
    }).catch(() => { /* offline: stay as we are */ })
    return () => { off = true }
  }, [time, gl])
  // The other two, once things have settled, so the first change is instant
  useEffect(() => { if (matchMedia('(pointer: coarse)').matches) return; const t = setTimeout(() => TIMES.forEach((q) => void fetchTime(q.id).catch(() => {})), 4000); return () => clearTimeout(t) }, [])
  useFrame((_, dt) => {
    if (light.from[0].value !== light.to[0].value) {
      light.blend.value = Math.min(1, light.blend.value + (SECONDS ? dt / SECONDS : 1))
      if (light.blend.value === 1) { light.from.forEach((s, i) => { s.value = light.to[i].value }); light.blend.value = 0 }
    }
    const to = LOOKS[time], k = SECONDS ? 1 - Math.exp((-dt * 3.2) / SECONDS) : 1
    for (const key of keys) {
      const u = sky[key] as { value: unknown }, b = to[key]
      if (typeof b === 'number') u.value = (u.value as number) + (b - (u.value as number)) * k
      else (u.value as Vector3).lerp(b as Vector3, k)
    }
    if (scene.fog instanceof Fog) scene.fog.color.copy(sky.horizon.value)
  })
  return null
}
export { timeCalled }
