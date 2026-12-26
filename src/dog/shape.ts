/**
 * What a dog is made of. Balls and tapers, melted together into one body;
 * the surface of that is found on a fine grid and pulled tight; and every
 * point of it remembers which bones it's near, so the skin follows them.
 * No model file: it's worked out when the page loads (about a fifth of a second).
 *
 * She stands with her nose towards +z, paws at y = 0. Metres.
 */
export type V3 = [number, number, number]
export const BONES = ['pelvis', 'spine', 'chest', 'neck', 'head', 'earL', 'earR', 'tail1', 'tail2', 'tail3', 'upperL', 'foreL', 'pawL', 'upperR', 'foreR', 'pawR', 'thighL', 'shinL', 'hockL', 'toesL', 'thighR', 'shinR', 'hockR', 'toesR'] as const
export type Bone = (typeof BONES)[number]
const B = Object.fromEntries(BONES.map((b, i) => [b, i])) as Record<Bone, number>

/** The joints, as she stands. (The left ones; the right are their mirror image.) */
export const JOINT = {
  pelvis: [0, 0.44, -0.22], spine: [0, 0.45, -0.02], chest: [0, 0.43, 0.18], neck: [0, 0.49, 0.245], head: [0, 0.65, 0.4], nose: [0, 0.622, 0.58],
  ear: [0.043, 0.705, 0.385], tail1: [0, 0.475, -0.315], tail2: [0, 0.385, -0.42], tail3: [0, 0.29, -0.49], tailEnd: [0, 0.225, -0.585],
  shoulder: [0.068, 0.36, 0.205], elbow: [0.076, 0.25, 0.15], wrist: [0.074, 0.085, 0.172], paw: [0.074, 0.018, 0.195],
  hip: [0.06, 0.42, -0.235], stifle: [0.08, 0.275, -0.165], hock: [0.074, 0.145, -0.305], toes: [0.074, 0.022, -0.275],
} satisfies Record<string, V3>

interface Part { bone: number; k: number; far: (p: V3) => number }
const len = (x: number, y: number, z: number) => Math.sqrt(x * x + y * y + z * z)
/** A taper from a (radius ra) to b (radius rb). `flat` squashes it sideways. */
const taper = (bone: number, a: V3, ra: number, b: V3, rb: number, k = 0.03, flat = 1): Part => {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], q = d[0] ** 2 + d[1] ** 2 + d[2] ** 2
  return { bone, k, far: (p) => { const x = p[0] - a[0], y = p[1] - a[1], z = p[2] - a[2], t = Math.min(1, Math.max(0, (x * d[0] + y * d[1] + z * d[2]) / q)); return len((x - d[0] * t) / flat, y - d[1] * t, z - d[2] * t) - (ra + (rb - ra) * t) } }
}
const ball = (bone: number, c: V3, r: V3, k = 0.04): Part => ({ bone, k, far: (p) => { const x = (p[0] - c[0]) / r[0], y = (p[1] - c[1]) / r[1], z = (p[2] - c[2]) / r[2], a = len(x, y, z), g = len(x / r[0], y / r[1], z / r[2]); return a < 1e-6 ? -Math.min(...r) : (a * (a - 1)) / g } })
const flip = (p: V3): V3 => [-p[0], p[1], p[2]]

const J = JOINT
const parts: Part[] = [
  ball(B.chest, [0, 0.4, 0.13], [0.098, 0.135, 0.185]), ball(B.spine, [0, 0.43, -0.05], [0.083, 0.095, 0.19], 0.06), ball(B.pelvis, [0, 0.43, -0.215], [0.086, 0.1, 0.115], 0.05),
  ball(B.chest, [0, 0.41, 0.255], [0.066, 0.1, 0.075], 0.04), ball(B.chest, [0, 0.505, 0.15], [0.05, 0.045, 0.1], 0.05),
  taper(B.neck, [0, 0.47, 0.215], 0.09, [0, 0.625, 0.365], 0.06, 0.05), ball(B.neck, [0, 0.5, 0.31], [0.062, 0.085, 0.05], 0.05),
  // The head: skull, brow, cheeks, muzzle, chin
  ball(B.head, [0, 0.672, 0.412], [0.062, 0.055, 0.074], 0.035), ball(B.head, [0, 0.692, 0.445], [0.043, 0.03, 0.04], 0.02), taper(B.head, [-0.03, 0.645, 0.432], 0.03, [0.03, 0.645, 0.432], 0.03, 0.025),
  taper(B.head, [0, 0.653, 0.468], 0.036, [0, 0.638, 0.566], 0.0215, 0.022), taper(B.head, [0, 0.626, 0.45], 0.026, [0, 0.616, 0.55], 0.0155, 0.014),
  taper(B.tail1, J.tail1, 0.027, J.tail2, 0.026, 0.03), taper(B.tail2, J.tail2, 0.026, J.tail3, 0.027, 0.02), taper(B.tail3, J.tail3, 0.027, J.tailEnd, 0.009, 0.02),
]
for (const s of [1, -1]) {
  const m = (p: V3) => (s > 0 ? p : flip(p)), b = (n: string) => B[`${n}${s > 0 ? 'L' : 'R'}` as Bone]
  parts.push(
    ball(b('upper'), m([0.06, 0.365, 0.19]), [0.045, 0.085, 0.065], 0.045), taper(b('upper'), m(J.shoulder), 0.046, m(J.elbow), 0.031, 0.035), taper(b('fore'), m(J.elbow), 0.029, m(J.wrist), 0.0185, 0.02),
    taper(b('paw'), m(J.wrist), 0.0185, m([0.074, 0.03, 0.182]), 0.0175, 0.015), ball(b('paw'), m([0.074, 0.021, 0.2]), [0.0245, 0.021, 0.036], 0.014),
    ball(b('thigh'), m([0.058, 0.37, -0.215]), [0.045, 0.1, 0.088], 0.045), taper(b('thigh'), m([0.062, 0.4, -0.225]), 0.055, m(J.stifle), 0.037, 0.04), taper(b('shin'), m(J.stifle), 0.036, m(J.hock), 0.0185, 0.025),
    taper(b('hock'), m(J.hock), 0.0175, m([0.074, 0.04, -0.292]), 0.0165, 0.013), ball(b('toes'), m([0.074, 0.021, -0.274]), [0.0235, 0.0205, 0.035], 0.014),
  )
}
const near = new Float32Array(parts.length)
/** How far a point is from her skin. */
function skin(p: V3) {
  let d = 1e3
  for (let i = 0; i < parts.length; i++) {
    const e = parts[i].far(p), k = parts[i].k; near[i] = e
    const h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * k * 0.25
  }
  return d
}
function slope(p: V3): V3 { const e = 0.0015, g: V3 = [0, 0, 0]; for (let c = 0; c < 3; c++) { const q = [...p] as V3; q[c] += e; const a = skin(q); q[c] -= 2 * e; g[c] = a - skin(q) } const l = len(...g) || 1; return [g[0] / l, g[1] / l, g[2] / l] }

export interface Coat { dark: string; light: string }
export interface Body { position: Float32Array; normal: Float32Array; colour: Float32Array; /** How long the fur is, in metres. */ fur: Float32Array; bone: Uint8Array; weight: Float32Array; index: Uint32Array; /** Where the eyes and nose go. */ eye: V3; nose: V3 }

/** Black on top, white underneath: a blaze and muzzle, a bib and collar, white feet and the tip of the tail. 0 is dark, 1 is light. */
function marking(p: V3, wob: number): number {
  const [x, y, z] = [Math.abs(p[0]), p[1], p[2]], on = (v: number, soft = 0.006) => Math.min(1, Math.max(0, 0.5 + v / soft / 2))
  let w = 0
  if (z > 0.33 && y > 0.575) { // the face
    const down = Math.min(1, Math.max(0, (z - 0.44) / 0.09))
    w = Math.max(w, on(0.008 + 0.034 * down ** 1.6 - x + wob * 0.5), on(0.632 - y + (z - 0.47) * 0.35 + wob * 0.5) * on(z - 0.43))
  }
  // Bib, and round the neck
  if (z > 0.1 && y < 0.62) w = Math.max(w, on(z - 0.235 - Math.max(0, y - 0.4) * 0.42 + wob - x * 0.35) * on(y - 0.2, 0.02), on(0.335 - y + wob) * on(0.055 - x + wob, 0.01))
  if (z > 0.16 && z < 0.42 && y > 0.45) { const s = (z - 0.245) * 0.68 + (y - 0.52) * 0.73; w = Math.max(w, on(0.024 - Math.abs(s - 0.012) + wob * 1.2 - Math.max(0, y - 0.6) * 0.3)) }
  if (z > 0 && y < 0.27 && x > 0.03) w = Math.max(w, on(0.235 - y + wob * 1.6)) // front legs
  if (z < -0.1 && z > -0.36 && y < 0.2) w = Math.max(w, on(0.1 - y + wob)) // back feet
  if (z < -0.5) w = Math.max(w, on(-0.538 - z + wob, 0.02))
  return w
}

/** It stops for breath now and then (`yield`), so the page can carry on in between: see slowly.ts. */
export function* makeDog(coat: Coat, hex: (h: string) => [number, number, number]): Generator<void, Body> {
  const S = 0.0115, lo: V3 = [-0.15, -0.012, -0.63], n = [27, 66, 109].map((v) => v) as V3, [nx, ny, nz] = n, at = (i: number, j: number, k: number) => i + nx * (j + ny * k)
  const field = new Float32Array(nx * ny * nz)
  for (let k = 0; k < nz; k++, yield) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) field[at(i, j, k)] = skin([lo[0] + i * S, lo[1] + j * S, lo[2] + k * S])
  // One point in every cell the surface passes through; a square across every edge that crosses it
  const cell = new Int32Array(nx * ny * nz).fill(-1), pts: V3[] = [], index: number[] = []
  for (let k = 0; k + 1 < nz; k++) for (let j = 0; j + 1 < ny; j++) for (let i = 0; i + 1 < nx; i++) {
    const c: V3 = [0, 0, 0]; let m = 0
    for (let e = 0; e < 12; e++) {
      const ax = e >> 2, u = e & 1, v = (e >> 1) & 1, a: V3 = [0, 0, 0]; a[(ax + 1) % 3] = u; a[(ax + 2) % 3] = v
      const b = [...a] as V3; b[ax] = 1
      const f = field[at(i + a[0], j + a[1], k + a[2])], g = field[at(i + b[0], j + b[1], k + b[2])]
      if (f < 0 === g < 0) continue
      const t = f / (f - g); for (let q = 0; q < 3; q++) c[q] += a[q] + (b[q] - a[q]) * t; m++
    }
    if (!m) continue
    cell[at(i, j, k)] = pts.length; pts.push([lo[0] + (i + c[0] / m) * S, lo[1] + (j + c[1] / m) * S, lo[2] + (k + c[2] / m) * S])
  }
  for (let k = 1; k + 1 < nz; k++) for (let j = 1; j + 1 < ny; j++) for (let i = 1; i + 1 < nx; i++) {
    const f = field[at(i, j, k)] < 0
    const quad = (a: number, b: number, c: number, d: number, turn: boolean) => { if (turn) index.push(a, b, c, a, c, d); else index.push(a, c, b, a, d, c) }
    if (f !== field[at(i + 1, j, k)] < 0) quad(cell[at(i, j - 1, k - 1)], cell[at(i, j, k - 1)], cell[at(i, j, k)], cell[at(i, j - 1, k)], f)
    if (f !== field[at(i, j + 1, k)] < 0) quad(cell[at(i - 1, j, k - 1)], cell[at(i - 1, j, k)], cell[at(i, j, k)], cell[at(i, j, k - 1)], f)
    if (f !== field[at(i, j, k + 1)] < 0) quad(cell[at(i - 1, j - 1, k)], cell[at(i, j - 1, k)], cell[at(i, j, k)], cell[at(i - 1, j, k)], f)
  }
  let count = 0
  for (const p of pts) { if (++count % 40 === 0) yield; for (let r = 0; r < 2; r++) { const g = slope(p), d = skin(p); for (let c = 0; c < 3; c++) p[c] -= g[c] * d } }

  const pos: number[] = [], nor: number[] = [], col: number[] = [], fur: number[] = [], bone: number[] = [], weight: number[] = [], dark = hex(coat.dark), light = hex(coat.light)
  const noise = (p: V3, f: number) => Math.sin(p[0] * f * 1.1 + Math.sin(p[2] * f * 0.7) * 1.7) * Math.sin(p[1] * f + Math.sin(p[0] * f * 0.9) * 1.3) * Math.sin(p[2] * f * 1.2 + Math.sin(p[1] * f * 0.8) * 1.9)
  const add = (p: V3, g: V3, long: number, w: [number, number][], tint?: number) => {
    const white = tint ?? marking(p, noise(p, 90) * 0.011 + noise(p, 210) * 0.005), shade = 1 + noise(p, 60) * 0.12
    pos.push(...p); nor.push(...g); for (let c = 0; c < 3; c++) col.push((dark[c] + (light[c] - dark[c]) * white) * shade)
    fur.push(long); for (let q = 0; q < 4; q++) { bone.push(w[q]?.[0] ?? 0); weight.push(w[q]?.[1] ?? 0) }
  }
  for (const p of pts) {
    if (++count % 40 === 0) yield
    const g = slope(p); skin(p)
    const best = new Map<number, number>(); parts.forEach((q, i) => best.set(q.bone, Math.min(best.get(q.bone) ?? 1e3, near[i])))
    const least = Math.min(...best.values()), w = [...best].map(([b, d]): [number, number] => [b, Math.exp(-(d - least) / 0.017)]).sort((a, b) => b[1] - a[1]).slice(0, 4), sum = w.reduce((s, q) => s + q[1], 0)
    // Short on the face and legs; long at the throat, along the belly, down the backs of the legs and on the tail
    const [, y, z] = p, legs = y < 0.3 && !(z < -0.36), back = Math.max(0, -g[2])
    let long = 0.016
    if (z > 0.35 && y > 0.57) long = 0.0045 + 0.009 * Math.min(1, Math.max(0, (0.45 - z) / 0.08))
    else if (z < -0.33 && y > 0.2) long = 0.02 + 0.03 * Math.min(1, (-0.33 - z) / 0.12) * (z < -0.56 ? 0.8 : 1)
    else if (legs) long = 0.005 + back * (z < 0 ? 0.012 : 0.02) * Math.min(1, Math.max(0, (y - 0.06) / 0.08))
    else if (z > 0.18 && y < 0.6) long = 0.024 + 0.012 * Math.max(0, g[2])
    else if (z < -0.2) long = 0.018 + 0.016 * back
    if (y < 0.05) long = 0.0036
    add(p, g, long, w.map(([b, v]) => [b, v / sum]))
  }
  // Ears: cupped, open to the front and a little outwards, up for half their length and folded over at the tip
  for (const s of [1, -1]) {
    const N = 10, M = 8, base = pos.length / 3, b = B[s > 0 ? 'earL' : 'earR'], grid: V3[] = [], open = 0.62, ahead: V3 = [Math.sin(open), 0, Math.cos(open)], wide: V3 = [Math.cos(open), 0, -Math.sin(open)], L = 0.088
    const spine: { at: V3; out: V3 }[] = []; let p: V3 = [J.ear[0] + 0.002, J.ear[1] - 0.022, J.ear[2]]
    for (let i = 0; i <= N; i++) {
      const t = i / N, over = Math.max(0, t - 0.5) / 0.5, a = 0.05 + 2.15 * over ** 0.8, up = Math.cos(a), fwd = Math.sin(a), dir: V3 = [ahead[0] * fwd + 0.22 * up, up, ahead[2] * fwd]
      spine.push({ at: [...p], out: [ahead[0] * up, -fwd, ahead[2] * up] }); p = [p[0] + (dir[0] * L) / N, p[1] + (dir[1] * L) / N, p[2] + (dir[2] * L) / N]
    }
    for (const side of [0, 1]) for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) {
      const t = i / N, u = (j / M) * 2 - 1, half = 0.031 * (1 - t ** 2.1) * (0.82 + 0.5 * t) + 0.0015, cup = (u * u - 0.4) * half * 0.55 * (1 - t * 0.6), thick = (side ? -0.0032 : 0.0) * (1 - t * 0.5), q = spine[i], c = (k: number) => q.at[k] + wide[k] * u * half + q.out[k] * (cup + thick)
      grid.push([s * c(0), c(1), c(2)])
    }
    for (const side of [0, 1]) for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) {
      const g = (a: number, c: number) => grid[side * (N + 1) * (M + 1) + Math.min(N, Math.max(0, a)) * (M + 1) + Math.min(M, Math.max(0, c))], a = g(i + 1, j), c = g(i - 1, j), d = g(i, j + 1), e = g(i, j - 1), u = [a[0] - c[0], a[1] - c[1], a[2] - c[2]], v = [d[0] - e[0], d[1] - e[1], d[2] - e[2]]
      let q: V3 = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = len(...q) || 1, f = ((side ? 1 : -1) * s) / l; q = [q[0] * f, q[1] * f, q[2] * f]
      add(grid[side * (N + 1) * (M + 1) + i * (M + 1) + j], q, side ? 0.008 : 0.0045, [[b, 0.85 - 0.6 * (1 - Math.min(1, i / 1.5))], [B.head, 0.15 + 0.6 * (1 - Math.min(1, i / 1.5))]], 0)
      if (i < N && j < M) { const o = base + side * (N + 1) * (M + 1) + i * (M + 1) + j, k = [o, o + 1, o + M + 2, o + M + 1]; if ((side === 1) === (s > 0)) index.push(k[0], k[2], k[1], k[0], k[3], k[2]); else index.push(k[0], k[1], k[2], k[0], k[2], k[3]) }
    }
  }
  // Every triangle faces the way its corners do
  for (let i = 0; i < index.length; i += 3) {
    const [a, b, c] = [index[i] * 3, index[i + 1] * 3, index[i + 2] * 3], u = [pos[b] - pos[a], pos[b + 1] - pos[a + 1], pos[b + 2] - pos[a + 2]], v = [pos[c] - pos[a], pos[c + 1] - pos[a + 1], pos[c + 2] - pos[a + 2]]
    if ((u[1] * v[2] - u[2] * v[1]) * nor[a] + (u[2] * v[0] - u[0] * v[2]) * nor[a + 1] + (u[0] * v[1] - u[1] * v[0]) * nor[a + 2] < 0) [index[i + 1], index[i + 2]] = [index[i + 2], index[i + 1]]
  }
  const settle = (p: V3): V3 => { for (let r = 0; r < 5; r++) { const g = slope(p), d = skin(p); p = [p[0] - g[0] * d, p[1] - g[1] * d, p[2] - g[2] * d] } return p }
  return { position: new Float32Array(pos), normal: new Float32Array(nor), colour: new Float32Array(col), fur: new Float32Array(fur), bone: new Uint8Array(bone), weight: new Float32Array(weight), index: new Uint32Array(index), eye: settle([0.034, 0.682, 0.488]), nose: settle([0, 0.648, 0.6]) }
}
