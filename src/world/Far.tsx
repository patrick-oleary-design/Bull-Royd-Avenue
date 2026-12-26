import { useMemo } from 'react'
import { BufferAttribute, BufferGeometry, Color, CustomBlending, DepthTexture, DoubleSide, HalfFloatType, IcosahedronGeometry, LinearFilter, Mesh, OneFactor, OneMinusSrcAlphaFactor, OrthographicCamera, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, WebGLRenderTarget, type Camera, type WebGLRenderer } from 'three'
import type { P2 } from '../home/types'
import { house } from './model'
import { sky } from './times'

/**
 * What's beyond the garden: the back field's hedges and the houses all round
 * it, as you'd remember them. Plain blocks, no detail, and out of focus.
 *
 * They're drawn on their own at a fraction of the size, smeared, and laid over
 * the sky before anything else is, as The Quiet Places does for its pause
 * screen (haze.ts there): clear nearby, softer the further off, with a breath
 * of mist along the ground. Then the same blocks are drawn again, invisibly,
 * so that whatever's behind them stays behind them.
 */
type V3 = [number, number, number]
const LOW = house.ground.y

/** Triangles with a colour on every corner. A colour over 1 is a lit window. */
function heap() {
  const at: number[] = [], paint: number[] = [], lit: number[] = [], k = new Color()
  const quad = (p: V3[], colour: string, light = 0) => { k.set(colour); for (const i of p.length === 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { at.push(...p[i]); paint.push(k.r, k.g, k.b); lit.push(light) } }
  const done = () => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(at), 3)); g.setAttribute('paint', new BufferAttribute(new Float32Array(paint), 3)); g.setAttribute('lit', new BufferAttribute(new Float32Array(lit), 1)); return g }
  return { quad, done, at, paint, lit }
}
const WALLS = ['#a79c8d', '#b3a794', '#9f978b', '#aca08f'], ROOFS = ['#74676a', '#6b6468', '#7c6d69'], HEDGE = ['#4f6130', '#5a6a38', '#465929'], TREE = ['#56682f', '#4b5e2c', '#687339']

function build() {
  const solid = heap(), { quad } = solid
  house.far.houses.forEach((h, n) => {
    const a = (h.yaw * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), [w, d] = [h.size[0] / 2, h.size[1] / 2], EAVE = LOW + 5.2, TOP = EAVE + d * 0.72, wall = WALLS[n % 4], roof = ROOFS[n % 3], e = 0.35
    const put = (x: number, y: number, z: number): V3 => [h.at[0] + x * c + z * s, y, h.at[1] - x * s + z * c]
    const ring: P2[] = [[-w, -d], [w, -d], [w, d], [-w, d]]
    ring.forEach((p, i) => { const q = ring[(i + 1) % 4]; quad([put(p[0], LOW, p[1]), put(q[0], LOW, q[1]), put(q[0], EAVE, q[1]), put(p[0], EAVE, p[1])], wall) })
    // A hipped roof, like ours
    const o = ring.map(([x, z]): V3 => put(x + Math.sign(x) * e, EAVE - 0.1, z + Math.sign(z) * e)), r = Math.max(0.5, w - d * 0.95), r0 = put(-r, TOP, 0), r1 = put(r, TOP, 0)
    quad([o[0], o[1], r1, r0], roof); quad([o[2], o[3], r0, r1], roof); quad([o[1], o[2], r1], roof); quad([o[3], o[0], r0], roof)
    const chimney = [-0.45, 0.45]; for (const [x0, z0, x1, z1] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) quad([put(x0 * chimney[1], TOP - 0.4, z0 * 0.35), put(x1 * chimney[1], TOP - 0.4, z1 * 0.35), put(x1 * chimney[1], TOP + 1, z1 * 0.35), put(x0 * chimney[1], TOP + 1, z0 * 0.35)], wall)
    // Windows, front and back. Some of them have somebody in at night
    for (const side of [-1, 1]) for (const up of [0, 1]) for (let i = 0; i < 4; i++) {
      const x = -w + ((i + 0.5) / 4) * 2 * w, y = LOW + 1.05 + up * 2.65, z = side * (d + 0.05), on = (n * 7 + i * 5 + up * 3 + (side + 1)) % 5 < 2
      quad([put(x - 0.85, y, z), put(x + 0.85, y, z), put(x + 0.85, y + 1.3, z), put(x - 0.85, y + 1.3, z)], '#56616b', on ? 1 : 0)
    }
  })
  house.far.hedges.forEach((h, n) => {
    const l = Math.hypot(h.to[0] - h.from[0], h.to[1] - h.from[1]), out: P2 = [(h.to[1] - h.from[1]) / l, -(h.to[0] - h.from[0]) / l], N = Math.max(2, Math.round(l / 2.5)), T = 1.1
    const p = (k: number, o: number, y: number): V3 => [h.from[0] + ((h.to[0] - h.from[0]) * k) / N + out[0] * o, y, h.from[1] + ((h.to[1] - h.from[1]) * k) / N + out[1] * o], top = (k: number) => LOW + h.high * (1 + 0.2 * Math.sin(k * 2.7 + n * 1.9))
    for (let k = 0; k < N; k++) { const col = HEDGE[(k + n) % 3]; quad([p(k, 0, LOW), p(k + 1, 0, LOW), p(k + 1, 0, top(k + 1)), p(k, 0, top(k))], col); quad([p(k, T, LOW), p(k + 1, T, LOW), p(k + 1, T, top(k + 1)), p(k, T, top(k))], col); quad([p(k, 0, top(k)), p(k + 1, 0, top(k + 1)), p(k + 1, T, top(k + 1)), p(k, T, top(k))], col) }
  })
  house.far.trees.forEach((t, n) => {
    // A trunk, and a few round lumps of leaves
    const lump = (x0: number, y0: number, z0: number, r: number, tall: number, col: string) => {
      const g = new IcosahedronGeometry(1, 2).getAttribute('position')
      for (let i = 0; i < g.count; i += 3) quad([0, 1, 2].map((k): V3 => { const [x, y, z] = [g.getX(i + k), g.getY(i + k), g.getZ(i + k)], b = 1 + 0.14 * Math.sin(x * 6 + n) * Math.cos(z * 5 + y * 4); return [x0 + x * r * b, y0 + y * tall * b, z0 + z * r * b] }), col)
    }
    const [x, z] = t.at, w = 0.1 * t.r, base = LOW + t.high * 0.32
    for (const [a, b] of [[-w, 0], [0, -w]]) quad([[x + a, LOW, z + b], [x - a, LOW, z - b], [x - a, base + 1, z - b], [x + a, base + 1, z + b]], '#3a3128')
    lump(x, LOW + t.high * 0.64, z, t.r * 0.72, t.high * 0.36, TREE[n % 3])
    for (let i = 0; i < 5; i++) { const a = i * 1.26 + n * 1.7, k = 0.5 + 0.12 * Math.sin(i * 3 + n); lump(x + Math.cos(a) * t.r * 0.55, LOW + t.high * (0.48 + 0.16 * Math.sin(i * 2.3 + n * 1.3)), z + Math.sin(a) * t.r * 0.55, t.r * k, t.high * 0.2, TREE[(n + i) % 3]) }
  })
  return solid.done()
}

const PLAIN = 'varying vec2 on; void main() { on = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }'
const target = (depth = false) => new WebGLRenderTarget(4, 4, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: depth })

function make() {
  const shape = build(), scene = new Scene(), flat = new OrthographicCamera(-1, 1, 1, -1, 0, 1), page = new Scene(), time = { value: 0 }
  const { horizon, zenith, sunCol, sun, glow, lamps } = sky
  const blocks = new ShaderMaterial({
    side: DoubleSide, uniforms: { horizon, zenith, sunCol, sun, glow, lamps, time, low: { value: LOW } },
    vertexShader: 'attribute vec3 paint; attribute float lit; varying vec3 at, col; varying float on; void main() { at = position; col = paint; on = lit; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      varying vec3 at, col; varying float on; uniform vec3 horizon, zenith, sunCol, sun; uniform float glow, lamps, time, low;
      float h(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
      float ns(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main() {
        vec3 n = normalize(cross(dFdx(at), dFdy(at))); vec3 to = cameraPosition - at; if (dot(n, to) < 0.0) n = -n;
        vec3 air = mix(horizon, zenith, 0.35);
        vec3 c = col * (air * (0.62 + 0.28 * n.y) + sunCol * min(glow, 1.0) * max(dot(n, sun), 0.0) * 0.62);
        c = mix(c, vec3(1.0, 0.56, 0.2) * 0.8, on * lamps);
        // Further off, paler; and a little mist lying on the ground, drifting
        float d = length(to), a = atan(to.x, to.z), mist = ns(vec2(a * 5.0 + time * 0.012, at.y * 0.5 - time * 0.02)) * exp(-max(at.y - low, 0.0) * 0.33);
        float far = min(0.9, 1.0 - exp(-pow(d / 78.0, 1.15)) + mist * 0.34 * smoothstep(12.0, 40.0, d));
        gl_FragColor = vec4(mix(c, horizon, far * (1.0 - on * lamps * 0.45)), 1.0);
      }`,
  })
  const mesh = new Mesh(shape, blocks); mesh.frustumCulled = false; scene.add(mesh)
  // Grass under it all, so that what's smeared into the foot of a hedge is more grass and not sky. (The real lawn goes over the top.)
  const grass = new Mesh(new PlaneGeometry(400, 400).rotateX(-Math.PI / 2).translate(0, LOW, 0), new ShaderMaterial({
    uniforms: { horizon, zenith, sunCol, sun, glow }, vertexShader: 'varying vec3 at; void main() { at = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      varying vec3 at; uniform vec3 horizon, zenith, sunCol, sun; uniform float glow;
      void main() {
        vec3 c = vec3(0.105, 0.141, 0.032) * (mix(horizon, zenith, 0.35) * 0.55 + sunCol * min(glow, 1.0) * max(sun.y, 0.0) * 0.5);
        gl_FragColor = vec4(mix(c, horizon * horizon, 0.75 * smoothstep(22.0, 90.0, length(cameraPosition - at))), 1.0);
      }`,
  })); grass.frustumCulled = false; scene.add(grass)
  // The smear: along, then down, three times over, each wider than the last
  const smear = new ShaderMaterial({ vertexShader: PLAIN, depthTest: false, depthWrite: false, uniforms: { from: { value: null }, by: { value: new Vector2() } }, fragmentShader: `
      varying vec2 on; uniform sampler2D from; uniform vec2 by;
      void main() {
        vec4 c = texture2D(from, on) * 0.1964;
        c += (texture2D(from, on + by * 1.4118) + texture2D(from, on - by * 1.4118)) * 0.2969;
        c += (texture2D(from, on + by * 3.2941) + texture2D(from, on - by * 3.2941)) * 0.0945;
        c += (texture2D(from, on + by * 5.1765) + texture2D(from, on - by * 5.1765)) * 0.0104;
        gl_FragColor = c;
      }` })
  const sheet = new Mesh(new PlaneGeometry(2, 2), smear); sheet.frustumCulled = false; page.add(sheet)
  const sharp = target(true), deep = (sharp.depthTexture = new DepthTexture(4, 4)), a = target(), b = target(), c = target(), e = target(), size = new Vector2()
  const over = new ShaderMaterial({
    vertexShader: PLAIN, depthTest: false, depthWrite: false, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, uniforms: { soft: { value: a.texture }, clear: { value: e.texture }, deep: { value: deep }, ends: { value: new Vector2() } },
    fragmentShader: `
      varying vec2 on; uniform sampler2D soft, clear, deep; uniform vec2 ends;
      // How far off it is says how soft it is
      void main() { float d = ends.x * ends.y / (ends.y - texture2D(deep, on).r * (ends.y - ends.x)); vec4 c = mix(texture2D(clear, on), texture2D(soft, on), smoothstep(2.0, 30.0, d)); if (c.a < 0.004) discard; gl_FragColor = vec4(c.rgb / c.a, 1.0);
        #include <colorspace_fragment>
        gl_FragColor = vec4(gl_FragColor.rgb * c.a, c.a); }`,
  })
  const veil = new Mesh(new PlaneGeometry(2, 2), over); veil.frustumCulled = false; veil.renderOrder = -0.9; veil.raycast = () => {}
  // It's made afresh just before it's needed, so whoever's looking (you, or a mirror) sees it from where they are
  veil.onBeforeRender = (gl: WebGLRenderer, _s, camera: Camera) => {
    const was = gl.getRenderTarget(), auto = gl.autoClear, clear = new Color(), alpha = gl.getClearAlpha(); gl.getClearColor(clear)
    if (was) size.set(was.width, was.height); else gl.getDrawingBufferSize(size)
    const H = Math.min(360, Math.round(size.y / 2)), W = Math.round((H * size.x) / size.y)
    if (sharp.width !== W || sharp.height !== H) { for (const t of [sharp, c, e]) t.setSize(W, H); a.setSize(W >> 1, H >> 1); b.setSize(W >> 1, H >> 1) }
    time.value = performance.now() / 1000
    const go = (from: WebGLRenderTarget, to: WebGLRenderTarget, x: number, y: number) => { smear.uniforms.from.value = from.texture; smear.uniforms.by.value.set(x / to.width, y / to.height); gl.setRenderTarget(to); gl.render(page, flat) }
    gl.setClearColor(0, 0); gl.autoClear = true
    // Narrow lens, wide lens: the same softness on the page, whatever the window's shape
    const k = camera instanceof PerspectiveCamera ? H / 360 : 1
    over.uniforms.ends.value.set((camera as PerspectiveCamera).near, (camera as PerspectiveCamera).far)
    gl.setRenderTarget(sharp); gl.render(scene, camera)
    go(sharp, c, 0.75 * k, 0); go(c, e, 0, 0.75 * k) // just enough to be out of focus, for what's close by
    go(sharp, a, 0.7 * k, 0); go(a, b, 0, 0.7 * k); go(b, a, 1.0 * k, 0); go(a, b, 0, 1.0 * k); go(b, a, 0.01, 0)
    gl.setRenderTarget(was); gl.autoClear = auto; gl.setClearColor(clear, alpha)
  }
  const hold = new Mesh(shape, new ShaderMaterial({ side: DoubleSide, colorWrite: false, vertexShader: 'void main() { gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }', fragmentShader: 'void main() { gl_FragColor = vec4(1.0); }' }))
  hold.frustumCulled = false; hold.renderOrder = -0.8; hold.raycast = () => {}
  return { veil, hold }
}

export function Far() {
  const { veil, hold } = useMemo(make, [])
  return <><primitive object={veil} /><primitive object={hold} /></>
}
