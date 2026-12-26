import { advance } from '@react-three/fiber'
import type { Camera, Scene, WebGLRenderer } from 'three'
import { doors } from './world/hinges'
import { house } from './world/model'
import { dogs } from './dog/Pets'
import { moving } from './world/slides'
import * as walking from './player/walk'
import { useStore } from './store'

/** With ?dev on the address, tests can stand anywhere and take a picture (tools/look.mjs). */
export function exposeForTesting(gl: WebGLRenderer, scene: Scene, camera: Camera, invalidate: () => void) {
  if (!location.search.includes('dev')) return
  Object.assign(window, { home: { gl, scene, camera, invalidate, house, walking, useStore, doors, moving, dogs, settle: () => advance(performance.now()) } })
}
