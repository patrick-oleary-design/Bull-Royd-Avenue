import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { NoToneMapping } from 'three'
import { Player } from './player/Player'
import { Hud } from './ui/Hud'
import { Stick } from './ui/Stick'
import { InteractionManager } from './interactions/InteractionManager'
import { Doors } from './world/Doors'
import { Glass } from './world/Glass'
import { Pets } from './dog/Pets'
import { House } from './world/House'
import { MovingThings } from './world/Moving'
import { Sky } from './world/Sky'
import { Times } from './world/times'
import { exposeForTesting } from './dev'

export function App() {
  return (
    <>
      <Canvas
        gl={{ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: location.search.includes('dev') }}
        dpr={[1, 2]}
        flat
        camera={{ near: 0.04, far: 160, fov: 64 }}
        onCreated={({ gl, scene, camera, invalidate }) => { gl.toneMapping = NoToneMapping; exposeForTesting(gl, scene, camera, invalidate) }}
        frameloop={location.search.includes('still') ? 'never' : 'always'}
      >
        <Sky />
        <Times />
        <Suspense fallback={null}><House /><Doors /><MovingThings /><Glass /><Pets /></Suspense>
        <InteractionManager />
        <Player />
      </Canvas>
      <Stick />
      <Hud />
    </>
  )
}
