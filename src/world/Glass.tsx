import { useMemo } from 'react'
import { BufferAttribute, BufferGeometry, DoubleSide, ShaderMaterial } from 'three'
import { useStore } from '../store'
import { model } from './model'
import { sky } from './times'

/**
 * Window glass. From indoors it's barely there: a faint sheen, more as you look
 * along it. From the garden it's the other way about, the way it is by day:
 * dark, with the sky in it, and just a hint of the room behind. At night that
 * turns round, and you can see straight in.
 */
export function Glass() {
  const plan = useStore((s) => s.plan)
  const parts = useMemo(() => (['ground', 'first'] as const).map((layer) => {
    const position: number[] = [], out: number[] = [], frost: number[] = [], index: number[] = []
    for (const p of model.panes) if (p.layer === layer) {
      const b = position.length / 3
      p.points.forEach((q) => { position.push(...q); out.push(...p.out); frost.push(p.frosted ? 1 : 0) })
      index.push(b, b + 1, b + 2, b, b + 2, b + 3)
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(position), 3)); g.setAttribute('out3', new BufferAttribute(new Float32Array(out), 3)); g.setAttribute('frost', new BufferAttribute(new Float32Array(frost), 1)); g.setIndex(index)
    return { layer, g }
  }), [])
  const material = useMemo(() => new ShaderMaterial({
    transparent: true, depthWrite: false, side: DoubleSide,
    uniforms: sky,
    vertexShader: 'attribute vec3 out3; attribute float frost; varying vec3 n; varying vec3 at; varying float f; void main(){ n = out3; at = position; f = frost; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      varying vec3 n; varying vec3 at; varying float f; uniform vec3 horizon, zenith, sun, sunCol, frostIn, frostOut; uniform float seeIn, bright, glow;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float noise(vec2 p) { vec2 i = floor(p), u = fract(p); u = u * u * (3.0 - 2.0 * u); return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y); }
      void main() {
        vec3 see = normalize(at - cameraPosition), face = normalize(n);
        float outside = step(0.0, dot(-see, face));
        float glance = pow(1.0 - abs(dot(see, face)), 4.0);
        // Old panes aren't quite flat, so what's in them wobbles
        vec3 r = reflect(see, normalize(face + 0.012 * (vec3(noise(at.zy * 3.0 + at.x), noise(at.xy * 3.0), noise(at.xz * 3.0 + at.y)) - 0.5)));
        vec3 sky = mix(horizon, zenith, pow(max(r.y, 0.0), 0.55)) + sunCol * glow * (pow(max(dot(r, sun), 0.0), 6.0) * 0.2 + pow(max(dot(r, sun), 0.0), 400.0) * 3.0) + 0.16 * bright * smoothstep(0.45, 0.8, noise(r.xz / max(0.15, r.y + 0.25) * 2.2)) * smoothstep(0.0, 0.3, r.y);
        // Below the horizon you see hedges and the houses opposite
        sky = mix(vec3(0.075, 0.085, 0.07) * bright, sky, smoothstep(-0.05, 0.05, r.y + 0.05 * noise(r.xz * 9.0)));
        vec3 day = mix(vec3(0.018, 0.024, 0.028) * bright, sky, 0.3 + 0.6 * glance);
        vec4 c = outside > 0.5 ? vec4(day, seeIn + (0.94 - seeIn) * glance) : vec4(sky, 0.035 + 0.35 * glance);
        // Bathroom glass: light comes through, shapes don't
        float grain = 0.93 + 0.14 * noise(at.zy * 60.0 + at.xy * 45.0);
        if (f > 0.5) c = outside > 0.5 ? vec4(frostOut * grain, 0.95) : vec4(frostIn * grain, 0.93);
        gl_FragColor = c;
        #include <colorspace_fragment>
      }`,
  }), [])
  return <>{parts.map((p) => <mesh key={p.layer} geometry={p.g} material={material} visible={!plan || p.layer === 'ground' || plan === 'first'} renderOrder={2} />)}</>
}
