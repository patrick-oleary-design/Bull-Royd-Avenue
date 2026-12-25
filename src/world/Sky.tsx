import { useMemo } from 'react'
import { BackSide, ShaderMaterial } from 'three'
import { useStore } from '../store'
import { sky } from './times'

/**
 * The sky, from Stuck in 28B, seen from underneath for once: a gradient, the
 * sun (or moon) with a glow round it, a few high clouds, and stars at night.
 * The far ground fades into the horizon's colour, so the street has no hard edge.
 */
export function Sky() {
  const plan = useStore((s) => s.plan)
  const material = useMemo(() => new ShaderMaterial({
    side: BackSide, depthWrite: false, fog: false, uniforms: sky,
    // Always the same distance off, wherever you stand
    vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); }',
    fragmentShader: `
      varying vec3 d; uniform vec3 zenith, horizon, cloud, shade, sunCol, sun; uniform float clouds, glow, stars;
      float h(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
      float ns(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, 0.6, -0.6, 0.8); for (int i = 0; i < 5; i++) { s += a * ns(p); p = r * p * 2.03; a *= 0.5; } return s; }
      void main() {
        vec3 v = normalize(d); float up = max(v.y, 0.0), s = max(dot(v, sun), 0.0);
        vec3 c = mix(horizon, zenith, pow(up, 0.55));
        // Towards the sun the horizon burns; behind you it's quieter
        c += sunCol * glow * (pow(s, 6.0) * 0.16 + pow(s, 40.0) * 0.3) * (1.0 - 0.5 * up);
        if (v.y > 0.02) {
          vec2 p = v.xz / (v.y + 0.12) * 0.9; float n = fbm(p * vec2(0.7, 1.5) + 3.1), m = smoothstep(0.5, 0.78, n) * smoothstep(0.02, 0.2, v.y) * clouds;
          float lit = clamp(0.55 + (n - fbm(p * vec2(0.7, 1.5) + 3.1 + normalize(sun.xz + 1e-4) * 0.14)) * 3.0, 0.0, 1.0);
          c = mix(c, mix(shade, cloud, lit) + sunCol * pow(s, 8.0) * glow * 0.2, m);
          if (stars > 0.01) { vec3 q = v * 190.0; vec2 g = abs(v.y) > 0.6 ? q.xz : vec2(atan(v.x, v.z) * 190.0, q.y); vec2 id = floor(g); float r = h(id); vec2 o = vec2(h(id + 7.0), h(id + 13.0)) * 0.6 + 0.2;
            c += vec3(0.85, 0.9, 1.0) * stars * (1.0 - m) * step(0.988, r) * smoothstep(0.24, 0.0, length(fract(g) - o)) * (r - 0.985) * 75.0 * smoothstep(0.05, 0.4, v.y); }
        }
        c += sunCol * (pow(s, 1800.0) * 3.0 + pow(s, 300.0) * 0.35) * min(1.0, glow + 0.75);
        c = c / (1.0 + max(vec3(0.0), c - 0.9)); // the brightest part rolls off instead of clipping
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
        gl_FragColor.rgb += (h(gl_FragCoord.xy * 0.017) - 0.5) / 255.0;
      }`,
  }), [])
  return (
    <>
      <fog attach="fog" args={['#dbe6ef', plan ? 60 : 22, plan ? 150 : 62]} />
      <mesh material={material} renderOrder={-1} frustumCulled={false}><sphereGeometry args={[150, 32, 24]} /></mesh>
    </>
  )
}
