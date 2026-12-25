import { FrontSide, LinearFilter, NoColorSpace, ShaderMaterial, UniformsLib, UniformsUtils, type Texture } from 'three'
import light from '../homes/bull-royd-avenue/light.json'
import { lightMatches } from './model'

export const lightFiles = ['light', ...light.doors].map((n) => `${import.meta.env.BASE_URL}bake/${n}.png`)

/** How far open each outside door is, shared by every material. */
export const daylight = light.doors.map(() => ({ value: 0 }))

/**
 * Plaster: a colour on each corner, times the baked light, plus whatever each
 * outside door lets in as it opens. Door leaves (`leaf`) have two sets of
 * light, shut and open, and blend from one to the other as they swing. With a
 * `finish` it's made of that instead: carpet, stone (Home.finishes).
 * `glass` is a finish you can partly see through. It glows with the light that
 * falls on its far side, which it knows from that side's own patch of the bake.
 */
export function plaster(pictures: Texture[], { leaf = false, swing = { value: 0 }, finish, glass = false }: { leaf?: boolean; swing?: { value: number }; finish?: Texture; glass?: boolean } = {}) {
  for (const t of pictures) {
    t.colorSpace = NoColorSpace // added up as they are, then converted, below
    t.generateMipmaps = false // no smaller versions: they'd blur one patch into the next
    t.minFilter = t.magFilter = LinearFilter
    t.needsUpdate = true
  }
  const extra = light.doors.map((_, i) => i)
  const uniforms: ShaderMaterial['uniforms'] = { ...UniformsUtils.clone(UniformsLib.fog), base: { value: pictures[0] }, swing, made: { value: finish ?? null }, bare: { value: 0 } }
  extra.forEach((i) => { uniforms[`add${i}`] = { value: pictures[i + 1] }; uniforms[`open${i}`] = daylight[i] })
  return new ShaderMaterial({
    uniforms, side: FrontSide, vertexColors: true, fog: true, transparent: glass, depthWrite: !glass,
    vertexShader: `
      #include <fog_pars_vertex>
      varying vec2 a; varying vec2 b; varying vec3 paint;
      ${leaf ? 'attribute vec2 uvOpen;' : ''}
      ${finish ? 'attribute vec2 place; varying vec2 on;' : ''}
      ${glass ? 'attribute vec2 uvFar; attribute vec2 uvFarOpen; attribute float dim; varying vec2 far; varying vec2 farOpen; varying float less; varying float glance;' : ''}
      void main() {
        a = uv; b = ${leaf ? 'uvOpen' : 'uv'}; paint = color; ${finish ? 'on = place;' : ''}
        ${glass ? 'far = uvFar; farOpen = uvFarOpen; less = dim;' : ''}
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        ${glass ? 'glance = 1.0 - abs(dot(normalize(mvPosition.xyz), normalize(normalMatrix * normal)));' : ''}
        #include <fog_vertex>
      }`,
    fragmentShader: `
      #include <common>
      #include <fog_pars_fragment>
      varying vec2 a; varying vec2 b; varying vec3 paint;
      uniform sampler2D base; uniform float swing;
      ${finish ? 'uniform sampler2D made; uniform float bare; varying vec2 on;' : ''}
      ${glass ? 'varying vec2 far; varying vec2 farOpen; varying float less; varying float glance;' : ''}
      ${extra.map((i) => `uniform sampler2D add${i}; uniform float open${i};`).join(' ')}
      vec3 light(vec2 p) { return ${lightMatches ? `min(vec3(1.0), texture2D(base, p).rgb${extra.map((i) => ` + open${i} * texture2D(add${i}, p).rgb`).join('')})` : 'vec3(1.0)'}; }
      vec3 linear(vec3 l) { return mix(pow((l + 0.055) / 1.055, vec3(2.4)), l / 12.92, vec3(lessThanEqual(l, vec3(0.04045)))); }
      void main() {
        vec3 l = linear(${leaf ? 'mix(light(a), light(b), swing)' : 'light(a)'});
        ${glass ? `
        vec4 pane = texture2D(made, on);
        vec3 through = linear(mix(light(far), light(farOpen), swing));
        gl_FragColor = vec4(linear(pane.rgb) * (through * less + l * (less > 0.5 ? 0.16 : 0.05)) + l * 0.25 * pow(glance, 4.0), max(pane.a, 0.7 * pow(glance, 5.0)));
        if (bare > 0.5) gl_FragColor = vec4(l * paint, 0.85);` : `gl_FragColor = vec4(l * ${finish ? 'mix(texture2D(made, on).rgb, paint, bare)' : 'paint'}, 1.0);`}
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  })
}
