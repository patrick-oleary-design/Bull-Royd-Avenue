import { useMemo } from 'react'
import { BackSide, Color, ShaderMaterial } from 'three'
import { useStore } from '../store'

export const HORIZON = '#d5dade'
export const ZENITH = '#9fb6c9'

/** A pale morning. The far ground fades into the same colour, so the street has no hard edge. */
export function Sky() {
  const plan = useStore((s) => s.plan)
  const material = useMemo(() => new ShaderMaterial({
    side: BackSide, depthWrite: false, fog: false,
    uniforms: { low: { value: new Color(HORIZON) }, high: { value: new Color(ZENITH) } },
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); }', // always the same distance off, wherever you stand
    fragmentShader: `varying vec3 d; uniform vec3 low; uniform vec3 high;
      void main(){
        gl_FragColor = vec4(mix(low, high, smoothstep(0.0, 0.7, normalize(d).y)), 1.0);
        #include <colorspace_fragment>
      }`,
  }), [])
  return (
    <>
      <fog attach="fog" args={[HORIZON, plan ? 60 : 22, plan ? 150 : 62]} />
      <mesh material={material} renderOrder={-1} frustumCulled={false}><sphereGeometry args={[150, 24, 16]} /></mesh>
    </>
  )
}
