import { useLoader, useThree } from '@react-three/fiber'
import { NoColorSpace, RepeatWrapping, SRGBColorSpace, TextureLoader, type Texture } from 'three'
import { house } from './model'

export const finishNames = Object.keys(house.finishes)
const files = finishNames.map((n) => `${import.meta.env.BASE_URL}textures/${house.finishes[n].file}`)

/** The pictures of what things are made of, by name. */
export function useFinishes(): Record<string, Texture> {
  const pictures = useLoader(TextureLoader, files), max = useThree((s) => s.gl.capabilities.getMaxAnisotropy())
  return Object.fromEntries(finishNames.map((n, i) => {
    const t = pictures[i]
    if (t.anisotropy !== max) { t.colorSpace = house.finishes[n].glass ? NoColorSpace : SRGBColorSpace; t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = max; t.needsUpdate = true }
    return [n, t]
  }))
}
