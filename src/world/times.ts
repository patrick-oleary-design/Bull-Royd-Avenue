import { useFrame, useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import { CanvasTexture, Color, Fog, LinearFilter, NoColorSpace, TextureLoader, Vector3, type Texture } from 'three'
import { TIMES, timeCalled, type Time } from '../home/times'
import { sunDirection } from '../home/sun'
import baked from '../homes/bull-royd-avenue/light.json'
import { useStore } from '../store'
import { eraOf, house, LATEST } from './model'

export type TimeId = Time['id']
/** The pictures of the light at one time of day: the house shut up, then what each outside door lets in. (An older era has a patch as well.) */
export const lightFiles = (t: TimeId) => ['', ...baked.doors.map((d) => `-${d}`)].map((d) => `${import.meta.env.BASE_URL}bake/${t}${d}.png`)

/** Two sets of light, and how far it's gone from the first to the second. Every material shares these. */
const slots = () => Array.from({ length: baked.doors.length + 1 }, () => ({ value: null as Texture | null }))
export const light = { from: slots(), to: slots(), blend: { value: 0 } }

/**
 * Which era the house is in, and which it's changing to. While it changes, `there` says how much of each has
 * arrived, so what's different can dissolve; and what's only in one of them is lit by that one's own light.
 */
export const era = { from: LATEST, to: LATEST }
export const eras = Object.fromEntries(house.eras.map((e) => [e.id, { there: { value: e.id === LATEST ? 1 : 0 }, blend: { value: 0 } }]))
function dissolve() {
  const changing = era.from !== era.to
  for (const [id, e] of Object.entries(eras)) {
    // Gone goes below nothing, so not a speck of it is left
    e.there.value = id === era.to ? (changing ? light.blend.value : 1) : id === era.from ? 1 - light.blend.value : 0
    e.blend.value = changing && id === era.to ? 1 : changing && id === era.from ? 0 : light.blend.value
  }
}

const ready = (t: Texture) => { t.colorSpace = NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = LinearFilter; t.needsUpdate = true; return t }
/** What the page opens with. */
export function firstLight(pictures: Texture[]) {
  if (light.from[0].value) return
  pictures.forEach((p, i) => { light.from[i].value = light.to[i].value = ready(p) })
  loaded.set(`day-${LATEST}`, Promise.resolve(pictures))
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
const loaded = new Map<string, Promise<Texture[]>>()
const loader = new TextureLoader()
/** The light for an hour of a year. An older year's is the newest one's with a patch laid over it. */
function fetchLight(t: TimeId, year: string): Promise<Texture[]> {
  const key = `${t}-${year}`, was = loaded.get(key)
  if (was) return was
  const get = year === LATEST ? Promise.all(lightFiles(t).map((f) => loader.loadAsync(f))).then((p) => p.map(ready)) : Promise.all([fetchLight(t, LATEST), loader.loadAsync(`${import.meta.env.BASE_URL}bake/${t}-${year}.png`)]).then(([base, patch]) => {
    const under = base[0].image as HTMLImageElement, c = document.createElement('canvas'), g = c.getContext('2d')!
    c.width = under.width; c.height = under.height; g.drawImage(under, 0, 0); g.drawImage(patch.image as HTMLImageElement, 0, 0); patch.dispose()
    return [ready(new CanvasTexture(c)), ...base.slice(1)]
  })
  loaded.set(key, get); get.catch(() => loaded.delete(key))
  return get
}

/** Watches the clock and the calendar: fetches the light for the time and year you've picked, then lets one fade into the other. */
export function Times() {
  const time = useStore((s) => s.time), year = useStore((s) => eraOf(s.height)), scene = useThree((s) => s.scene), gl = useThree((s) => s.gl)
  useEffect(() => {
    let off = false
    void fetchLight(time, year).then((next) => {
      if (off) return
      if (light.to[0].value === next[0]) return
      // Changed your mind half way: start from whichever it was nearer to
      if (light.blend.value > 0.5) { light.from.forEach((s, i) => { s.value = light.to[i].value }); era.from = era.to }
      next.forEach((p, i) => { gl.initTexture(p); light.to[i].value = p }); light.blend.value = 0; era.to = year; dissolve()
    }).catch(() => { /* offline: stay as we are */ })
    return () => { off = true }
  }, [time, year, gl])
  // The others, once things have settled, so the first change is instant
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) return
    const t = setTimeout(() => void (async () => { for (const q of TIMES) for (const e of [...house.eras].reverse()) await fetchLight(q.id, e.id).catch(() => {}) })(), 4000)
    return () => clearTimeout(t)
  }, [])
  useFrame((_, dt) => {
    if (light.from[0].value !== light.to[0].value) {
      light.blend.value = Math.min(1, light.blend.value + (SECONDS ? dt / SECONDS : 1))
      if (light.blend.value === 1) { light.from.forEach((s, i) => { s.value = light.to[i].value }); light.blend.value = 0; era.from = era.to }
      dissolve()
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
