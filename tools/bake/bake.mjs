/**
 * Works out the light in the house at each time of day, one picture for each.
 *   npm run bake                 all three (about an hour on two cores)
 *   npm run bake -- 400 night    just one of them
 *   npm run bake -- changed      only the rooms that have changed since last time (a few minutes each)
 *   npm run bake -- 16           quick, grainy ones, to check a layout by. They leave the open doors out
 * Then again with each outside door open, saving only what that adds; and once
 * for every other era, saving only the surfaces that look any different.
 * If it's stopped halfway, run it again and it carries on from the last piece it finished.
 * Needs a C compiler: on a Mac, `xcode-select --install` once.
 */
import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { deflateSync, inflateSync } from 'node:zlib'

const here = dirname(fileURLToPath(import.meta.url)), tmp = join(here, 'out'), root = join(here, '../..')
mkdirSync(tmp, { recursive: true }); mkdirSync(join(root, 'public/bake'), { recursive: true })
const changes = process.argv[2] === 'changed', samples = changes ? 400 : Number(process.argv[2] ?? 400), only = process.argv[3]
/** Quick ones are only for looking at, so they're kept out of the way in tools/bake/out/quick. */
const quick = samples < 40; if (quick) mkdirSync(join(tmp, 'quick'), { recursive: true })

for (const [outfile, minify] of [['scene.mjs', false], ['next.mjs', true]]) await build({ entryPoints: [join(here, 'scene.ts')], bundle: true, platform: 'node', format: 'esm', minify, outfile: join(tmp, outfile), logLevel: 'error' })
const next = readFileSync(join(tmp, 'next.mjs'))
const { house, buildHome, triangles, fingerprint, madeOf, TONES, sunDirection, TIMES, lampsAt } = await import(pathToFileURL(join(tmp, 'scene.mjs')).href + `?${Date.now()}`)
const { faces, atlas, doors, movers } = buildHome(house), mesh = triangles(faces, atlas)
const lin = (h) => [1, 3, 5].map((i) => ((parseInt(h.slice(i, i + 2), 16) / 255 + 0.055) / 1.055) ** 2.4)

// Which texels are really on the surface, and where each one is
const texels = [], where = []
const inside = (poly, x, y) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [p, q] = poly[j]; if (b > y !== q > y && x < ((p - a) * (y - b)) / (q - b) + a) c = !c } return c }
// Pleats are so close together that they'd mostly see each other. Curtains are lit from a hand's width in front of the cloth
const cloth = new Map(house.things.filter((t) => t.kind === 'curtain').map((t) => [t.id, [Math.sin((t.yaw * Math.PI) / 180), Math.cos((t.yaw * Math.PI) / 180)]]))
faces.forEach((f, fi) => {
  const c = cloth.get(f.room), off = c ? Math.sign(f.n[0] * c[0] + f.n[2] * c[1]) * 0.07 : 0, away = c ? [c[0] * off, 0, c[1] * off] : [0, 0, 0]
  const [cx, cy, w, h] = f.chart, [x0, y0, x1, y1] = f.box, sx = (x1 - x0) / w, sy = (y1 - y0) / h
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const s = x0 + (i + 0.5) * sx, t = y0 + (j + 0.5) * sy
    if (!f.polys.some((p) => inside(p, s, t))) continue
    texels.push(...[0, 1, 2].map((k) => f.o[k] + f.u[k] * s + f.v[k] * t + away[k]), f.n[0] + (w > 7 && h > 7 && (i | j) & 1 ? 10 : 0), f.n[1], f.n[2], ...f.u.map((q) => q * sx), ...f.v.map((q) => q * sy))
    where.push(fi, cx + i, cy + j)
  }
})
const nx = texels.length / 12

/**
 * Just the changes. last.mjs is the house as it was when the light was last done, so every surface that's still
 * the same can keep the light it had. What's lit again: any room with something different in it, whatever's near
 * its doorways, and at night the garden its windows shine on. The rest still takes part, roughly, because light bounces.
 */
const wanted = new Uint8Array(faces.length).fill(1), before = new Array(faces.length).fill(null); let old = null
if (changes) {
  const was = await import(pathToFileURL(join(here, 'last.mjs')).href), then = was.buildHome(was.house)
  const key = (f, made, home) => [f.layer, f.part, f.room, f.inside, f.tone, ...[...f.o, ...f.u, ...f.v, ...f.box, ...f.polys.flat(2)].map((v) => Math.round(v * 5000)), ...home.eras.map((e) => { const m = made(f, e.id); return m ? `${m.finish ? home.finishes[m.finish].average : m.colour}` : '-' })].join()
  const had = new Map(then.faces.map((f) => [key(f, was.madeOf, was.house), f])), have = new Set()
  faces.forEach((f, i) => { const k = key(f, madeOf, house); have.add(k); before[i] = had.get(k) ?? null })
  const centre = (f) => { const s = (f.box[0] + f.box[2]) / 2, t = (f.box[1] + f.box[3]) / 2; return [0, 1, 2].map((k) => f.o[k] + f.u[k] * s + f.v[k] * t) }
  const reach = (f, p) => { const s = Math.min(f.box[2], Math.max(f.box[0], [0, 1, 2].reduce((a, k) => a + (p[k] - f.o[k]) * f.u[k], 0))), t = Math.min(f.box[3], Math.max(f.box[1], [0, 1, 2].reduce((a, k) => a + (p[k] - f.o[k]) * f.v[k], 0))); return Math.hypot(...[0, 1, 2].map((k) => f.o[k] + f.u[k] * s + f.v[k] * t - p[k])) }
  /** Which rooms a surface is in, or on the edge of. */
  const roomsOf = (f) => {
    if (house.rooms.some((r) => r.id === f.room)) return [f.room]
    if (f.layer === 'out' || f.layer === 'roof') return []
    const c = centre(f), level = /^(ground|first)/.exec(f.layer)?.[0] ?? (c[1] > house.levels[1].floor - 0.05 ? 'first' : 'ground')
    return house.rooms.filter((r) => r.level === level && [0.06, 0, -0.06].some((d) => inside(r.outline, c[0] + f.n[0] * d, c[2] + f.n[2] * d))).map((r) => r.id)
  }
  const rooms = new Set(), loose = []
  for (const f of [...faces.filter((_, i) => !before[i]), ...then.faces.filter((f) => !have.has(key(f, was.madeOf, was.house)))]) { const r = roomsOf(f); r.forEach((q) => rooms.add(q)); if (!r.length && (f.layer === 'out' || f.layer === 'roof')) loose.push(centre(f)) }
  const near = [], windows = []
  for (const o of house.openings) { const m = [0, 1].map((k) => (o.near[0][k] + o.near[1][k] + o.far[0][k] + o.far[1][k]) / 4), p = [m[0], o.y[0] + 0.9, m[1]], touches = house.rooms.some((r) => rooms.has(r.id) && r.level === o.level && [0.35, -0.35].some((d) => { const l = Math.hypot(o.near[1][0] - o.near[0][0], o.near[1][1] - o.near[0][1]), n = [-(o.near[1][1] - o.near[0][1]) / l, (o.near[1][0] - o.near[0][0]) / l]; return inside(r.outline, m[0] + n[0] * d, m[1] + n[1] * d) })); if (touches) (o.kind === 'window' ? windows : near).push(p) }
  old = { atlas: then.atlas, rooms }
  faces.forEach((f, i) => { if (before[i] && !roomsOf(f).some((r) => rooms.has(r)) && !near.some((p) => reach(f, p) < 1.3) && !loose.some((p) => reach(f, p) < 1.5)) wanted[i] = 0 })
  /** At night, what the windows shine on as well. */
  old.night = wanted.map((w, i) => (w || (!faces[i].inside && windows.some((p) => reach(faces[i], p) < 7)) ? 1 : 0))
  console.log(`changed: ${[...rooms].join(', ') || 'nothing indoors'}. Lighting ${wanted.reduce((a, b) => a + b)} of ${faces.length} surfaces again`)
}
const [W, H] = atlas
const spot = new Int32Array(nx), charts = new Int32Array(W * H).fill(-1)
for (let i = 0; i < nx; i++) spot[i] = where[i * 3 + 2] * W + where[i * 3 + 1]
faces.forEach((f, fi) => { const [cx, cy, w, h] = f.chart; for (let j = 0; j < h; j++) charts.fill(fi, (cy + j) * W + cx, (cy + j) * W + cx + w) })
// Doors don't cast shadows (they move), except the ones to the outside, which keep the daylight out until they're opened
const lost = new Set()
for (const q of house.overlaps) for (let i = 0; i < nx; i++) {
  const [x, y, z] = [texels[i * 12], texels[i * 12 + 1], texels[i * 12 + 2]]
  if (faces[where[i * 3]].room === q.room && x > q.x[0] && x < q.x[1] && y > q.y[0] && y < q.y[1] && z > q.z[0] && z < q.z[1]) lost.add(i)
}
execFileSync(process.env.CC ?? 'cc', ['-O3', '-march=native', '-ffast-math', join(here, 'light.c'), '-o', join(tmp, 'light'), '-lm', '-lpthread'])
console.log(`${faces.length} surfaces, ${nx} texels, ${samples} samples`)

// The house as it is by default is the newest one. The others are patches on it
const LATEST = house.eras[house.eras.length - 1].id
/** Things that move are there twice. Which one is there at this time of day: 'rest' or 'moved'? */
const twin = new Map()
for (const m of movers) for (const w of ['rest', 'moved']) for (let i = m[w][0]; i < m[w][1]; i++) twin.set(i, { night: m.night, moved: w === 'moved' })
const standing = (fi, time) => { const t = twin.get(fi); return !t || t.moved === (t.night && time.lamps) }

/** Relighting only the changes reads last time's pictures, so none of them may be written over until the end. */
const atTheEnd = []
/** The slow part. Each piece is kept until all of them are done, so if the computer stops halfway you can start again and carry on. */
const kept = join(tmp, 'kept'); let pieces = 0; mkdirSync(kept, { recursive: true })
function trace(rays) {
  const to = join(kept, `${createHash('sha1').update(readFileSync(join(tmp, 'scene.bin'))).update(readFileSync(join(here, 'light.c'))).update(String(rays)).digest('hex')}.bin`), start = Date.now(), again = existsSync(to)
  if (!again) { execFileSync(join(tmp, 'light'), [join(tmp, 'scene.bin'), join(tmp, 'light.bin'), String(rays)], { stdio: 'inherit' }); renameSync(join(tmp, 'light.bin'), to) }
  console.log(`  piece ${++pieces}: ${again ? 'had it already' : `${Math.round((Date.now() - start) / 1000)} s`}, ${new Date().toTimeString().slice(0, 5)}`)
  return readFileSync(to)
}
for (const time of TIMES.filter((t) => !only || changes || t.id === only)) {
const want = old && time.lamps ? old.night : wanted
const sun = time.moon ?? sunDirection(house.place, time.day, time.hours), bulbs = lampsAt(house, time, LATEST)
const env = [...sun, ...time.bake.sun, ...time.bake.low, ...time.bake.high, ...time.bake.glow]
console.log(`${time.name}: ${time.moon ? 'moon' : 'sun'} ${sun.map((v) => v.toFixed(2))}, ${bulbs.length} lamps`)
/** The whole atlas, lit, with one outside door open or none. `other`: with everything that moves the other way about. */
function shine(openDoor, { era = LATEST, other = false, rays = samples } = {}) {
const at = new Map(faces.map((f, i) => [f, i])), there = (fi) => !!madeOf(faces[fi], era) && standing(fi, time) !== (other && twin.has(fi)), bulbs = lampsAt(house, time, era)
const seen = texels.slice(); for (let i = 0; i < nx; i++) { if (!there(where[i * 3])) seen[i * 12 + 3] = 20; else if (!want[where[i * 3]]) seen[i * 12 + 4] += 10 }
const solid = triangles(faces, atlas, (f) => there(at.get(f)) && f.part !== 'glass' && !f.lit && f.layer !== 'open' && (f.layer !== 'shut' || doors.some((d) => d.outside && d.id === f.room && d.id !== openDoor)))
const nt = solid.index.length / 3, head = new Int32Array([nt, nx, W, H]), tris = new Float32Array(nt * 18)
for (let t = 0; t < nt; t++) {
  for (let k = 0; k < 3; k++) {
    const i = solid.index[t * 3 + k]
    for (let c = 0; c < 3; c++) tris[t * 18 + k * 3 + c] = solid.position[i * 3 + c]
    tris[t * 18 + 12 + k * 2] = solid.uv[i * 2] * W; tris[t * 18 + 13 + k * 2] = solid.uv[i * 2 + 1] * H
  }
  const f = faces[solid.face[solid.index[t * 3]]], m = madeOf(f, era)
  tris.set(lin(m.finish ? house.finishes[m.finish].average : m.colour ?? TONES[f.tone]), t * 18 + 9)
}
writeFileSync(join(tmp, 'scene.bin'), Buffer.concat([head, new Float32Array(env), new Int32Array([bulbs.length]), new Float32Array(bulbs.flat()), tris, new Float32Array(seen), spot, charts].map((a) => Buffer.from(a.buffer))))
const raw = trace(rays), light = new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4)
const bounce = new Float32Array(W * H * 3), lamp = new Float32Array(W * H * 3), direct = new Float32Array(W * H), ok = new Uint8Array(W * H)
for (let i = 0; i < nx; i++) {
  if (seen[i * 12 + 3] > 15) continue
  const p = spot[i], sampled = texels[i * 12 + 3] < 5
  if (lost.has(i) || (sampled && !light[p * 8 + 4])) continue // it's inside something: nobody will see it, and it would darken its neighbours
  ok[p] = sampled ? 1 : 2; direct[p] = light[p * 8 + 3]
  for (let c = 0; c < 3; c++) { bounce[p * 3 + c] = light[p * 8 + c]; lamp[p * 3 + c] = light[p * 8 + 5 + c] }
}
// Smooth the bounced light inside each patch (never across an edge), then fill the gaps and the border
const film = (v) => { const a = v * (v + 0.0245786) - 0.000090537, b = v * (0.983729 * v + 0.432951) + 0.238081; return Math.min(1, Math.max(0, a / b)) }
const px = new Uint8Array(W * H * 3)
for (const [fi, f] of faces.entries()) {
  if (!want[fi]) continue
  const [cx, cy, w, h] = f.chart, n = w * h
  let a = new Float32Array(n * 3), good = new Uint8Array(n)
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const p = (cy + j) * W + cx + i, q = j * w + i; good[q] = ok[p]; for (let c = 0; c < 3; c++) a[q * 3 + c] = bounce[p * 3 + c] }
  { // the in-between texels: from whichever neighbours were worked out
    const b = a.slice(), g2 = good.slice()
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const q = j * w + i; if (good[q] !== 2) continue
      let m = 0; const s = [0, 0, 0]
      for (let r = 1; r < 4 && !m; r++) for (let y = Math.max(0, j - r); y <= Math.min(h - 1, j + r); y++) for (let x = Math.max(0, i - r); x <= Math.min(w - 1, i + r); x++) if (good[y * w + x] === 1) { m++; for (let c = 0; c < 3; c++) s[c] += a[(y * w + x) * 3 + c] }
      if (m) { g2[q] = 1; for (let c = 0; c < 3; c++) b[q * 3 + c] = s[c] / m } else g2[q] = 0
    }
    a = b; good = g2
  }
  { // A stray ray that happened on a lamp or a lit window makes a speck. No texel may outshine its neighbours by much
    const b = a.slice()
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const q = j * w + i, near = []; if (!good[q]) continue
      for (let y = Math.max(0, j - 3); y <= Math.min(h - 1, j + 3); y++) for (let x = Math.max(0, i - 3); x <= Math.min(w - 1, i + 3); x++) if (good[y * w + x]) near.push(a[(y * w + x) * 3 + 1])
      if (near.length < 9) continue
      const top = near.sort((x, y) => x - y)[Math.floor(near.length * 0.6)] * 1.5 + 1e-4, g = a[q * 3 + 1]
      if (g > top) for (let c = 0; c < 3; c++) b[q * 3 + c] = a[q * 3 + c] * (top / g)
    }
    a = b
  }
  for (const step of [1, 2, 1]) for (const [dx, dy] of [[1, 0], [0, 1]]) {
    const b = new Float32Array(n * 3)
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const q = j * w + i; if (!good[q]) continue
      const l0 = a[q * 3 + 1]; let sum = 0, r = 0, g = 0, bl = 0
      for (let k = -2; k <= 2; k++) {
        const x = i + k * step * dx, y = j + k * step * dy; if (x < 0 || y < 0 || x >= w || y >= h) continue
        const m = y * w + x; if (!good[m]) continue
        const d = (a[m * 3 + 1] - l0) / (l0 * 0.3 + 1e-4), wt = [0.38, 0.25, 0.06][Math.abs(k)] * Math.exp(-d * d)
        sum += wt; r += a[m * 3] * wt; g += a[m * 3 + 1] * wt; bl += a[m * 3 + 2] * wt
      }
      b[q * 3] = r / sum; b[q * 3 + 1] = g / sum; b[q * 3 + 2] = bl / sum
    }
    a = b
  }
  const E = new Float32Array(n * 3)
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = j * w + i; if (good[q]) { const at = (cy + j) * W + cx + i, s = direct[at]; for (let c = 0; c < 3; c++) E[q * 3 + c] = a[q * 3 + c] + lamp[at * 3 + c] + s * env[3 + c] } }
  for (let pass = 0, left = true; left && pass < 600; pass++) {
    left = false; const now = good.slice(); let any = false
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const q = j * w + i; if (good[q]) continue
      let m = 0; const s = [0, 0, 0]
      for (const [x, y] of [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]]) { if (x < 0 || y < 0 || x >= w || y >= h || !good[y * w + x]) continue; m++; for (let c = 0; c < 3; c++) s[c] += E[(y * w + x) * 3 + c] }
      if (m) { now[q] = 1; any = true; for (let c = 0; c < 3; c++) E[q * 3 + c] = s[c] / m } else left = true
    }
    good = now; if (!any) break
  }
  // Outside is exposed for what's out there. Inside opens up the shadows, as your eyes would, and
  // your eyes also get used to the colour of the light: `settle` takes that much of the tint away
  const x = time.expose, expose = f.inside ? (e) => x.inside * (Math.max(0, e) + x.floor) ** 0.56 : (e) => x.outside * (Math.max(0, e) + x.lift) ** x.curve
  if (f.inside) for (let q = 0; q < n; q++) { const l = E[q * 3] * 0.3 + E[q * 3 + 1] * 0.55 + E[q * 3 + 2] * 0.15; for (let c = 0; c < 3; c++) E[q * 3 + c] += (l - E[q * 3 + c]) * x.settle }
  for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++) {
    const q = Math.min(h - 1, Math.max(0, j)) * w + Math.min(w - 1, Math.max(0, i)), p = (cy + j) * W + cx + i
    for (let c = 0; c < 3; c++) {
      const y = film(expose(E[q * 3 + c])), srgb = y <= 0.0031308 ? y * 12.92 : 1.055 * y ** (1 / 2.4) - 0.055
      px[p * 3 + c] = Math.min(255, Math.max(0, Math.floor(srgb * 255 + ((i * 37 + j * 71 + c * 17) % 16 + 16) % 16 / 16)))
    }
  }
}
return px
}

// PNG, the short way. Row 0 is the bottom of the atlas, so write it upside down.
const crcT = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0 })
const crc = (b) => { let c = ~0; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0 }
const chunk = (t, d) => { const b = Buffer.concat([Buffer.from(t), d]), o = Buffer.alloc(8); o.writeUInt32BE(d.length); o.writeUInt32BE(crc(b), 4); return Buffer.concat([o.subarray(0, 4), b, o.subarray(4)]) }
function save(name, px, n = 3) {
  const rows = Buffer.alloc((W * n + 1) * H)
  for (let y = 0; y < H; y++) {
    const at = y * (W * n + 1), s = (H - 1 - y) * W * n; rows[at] = 1
    for (let x = 0; x < W * n; x++) rows[at + 1 + x] = (px[s + x] - (x >= n ? px[s + x - n] : 0)) & 255
  }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = n === 4 ? 6 : 2
  const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(rows, { level: 9 })), chunk('IEND', Buffer.alloc(0))])
  writeFileSync(join(quick ? join(tmp, 'quick') : join(root, 'public/bake'), `${name}.png`), png)
  console.log(`${name}.png  ${W}×${H}  ${(png.length / 1e6).toFixed(2)} MB`)
}
/** A picture from last time. (They're all ours, so there's only one way they can be written.) */
function read(name, n = 3) {
  const file = readFileSync(join(root, `public/bake/${name}.png`)), [w, h] = old.atlas, parts = []
  for (let p = 8; p < file.length;) { const l = file.readUInt32BE(p); if (file.toString('ascii', p + 4, p + 8) === 'IDAT') parts.push(file.subarray(p + 8, p + 8 + l)); p += l + 12 }
  const rows = inflateSync(Buffer.concat(parts)), out = new Uint8Array(w * h * n)
  for (let y = 0; y < h; y++) { const at = y * (w * n + 1) + 1, s = (h - 1 - y) * w * n; for (let x = 0; x < w * n; x++) out[s + x] = (rows[at + x] + (x >= n ? out[s + x - n] : 0)) & 255 }
  return out
}
/** Give the surfaces that weren't lit again the light they had. */
function keep(px, name, n = 3) {
  if (!old) return px
  const was = read(name, n), w0 = old.atlas[0]
  faces.forEach((f, fi) => { if (want[fi]) return; const [cx, cy, w, h] = f.chart, [ox, oy, ow, oh] = before[fi].chart, at = (k, a, b) => (k < 0 ? -1 : k >= a ? b : Math.min(b - 1, Math.floor(((k + 0.5) * b) / a)))
    for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++) for (let c = 0; c < n; c++) px[((cy + j) * W + cx + i) * n + c] = was[((oy + at(j, h, oh)) * w0 + ox + at(i, w, ow)) * n + c] })
  return px
}
/** Whether an open door made any difference to the rooms we're lighting again. */
function reaches(name) { const was = read(name), then = new Set(); before.forEach((f, i) => { if (f && want[i]) then.add(f) }); let sum = 0, n = 0; for (const f of then) { const [cx, cy, w, h] = f.chart; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { sum += was[((cy + j) * old.atlas[0] + cx + i) * 3 + 1]; n++ } } return sum / n > 0.35 }
console.time(time.id)
const pictures = []
const patch = (fi, put) => { const [cx, cy, w, h] = faces[fi].chart; for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++) put((cy + j) * W + cx + i) }
const shut = shine(null)
if ([...twin.keys()].some((fi) => want[fi])) { const other = shine(null, { other: true, rays: Math.min(samples, 100) }); for (const fi of twin.keys()) if (want[fi] && !standing(fi, time)) patch(fi, (p) => { for (let c = 0; c < 3; c++) shut[p * 3 + c] = other[p * 3 + c] }) }
const outside = doors.filter((d) => d.outside).map((d) => d.id)
for (const id of samples < 40 ? [] : outside) {
  // Opening a door only ever adds light. Keep the addition; it's mostly nothing, so it's a small file
  const name = `${time.id}-${id}`, open = old && !reaches(name) ? shut : shine(id)
  pictures.push([name, keep(open.map((v, i) => { const d = v - shut[i]; return d > 1 ? d : 0 }), name)])
}
for (const { id } of house.eras) if (id !== LATEST) {
  const then = shine(null, { era: id }), out = new Uint8Array(W * H * 4); let n = 0
  faces.forEach((f, fi) => {
    if (!want[fi] || !madeOf(f, id) || !standing(fi, time)) return
    let sum = 0, far = 0, all = 0; patch(fi, (p) => { const d = Math.abs(then[p * 3 + 1] - shut[p * 3 + 1]); sum += d; if (d > 6) far++; all++ })
    if (f.era || f.in || sum / all > 1 || far / all > 0.01) { n++; patch(fi, (p) => { for (let c = 0; c < 3; c++) out[p * 4 + c] = then[p * 3 + c]; out[p * 4 + 3] = 255 }) }
  })
  console.log(`${id}: ${n} of ${faces.length} surfaces look different`); pictures.push([`${time.id}-${id}`, keep(out, `${time.id}-${id}`, 4), 4])
}
pictures.push([time.id, keep(shut, time.id)])
const write = () => {
for (const p of pictures) save(...p)
console.timeEnd(time.id)
// Each time remembers which house it was made for
const note = join(root, 'src/homes/bull-royd-avenue/light.json'), was = existsSync(note) ? JSON.parse(readFileSync(note)) : {}
if (!quick) writeFileSync(note, JSON.stringify({ doors: outside, eras: house.eras.slice(0, -1).map((e) => e.id), times: { ...was.times, [time.id]: { house: fingerprint(mesh), samples } } }) + '\n')
}
if (old) atTheEnd.push(write); else write()
}
for (const w of atTheEnd) w()
rmSync(kept, { recursive: true })
// The house as it is now, for next time. (Only once every hour of the day has been done for it.)
{ const j = JSON.parse(readFileSync(join(root, 'src/homes/bull-royd-avenue/light.json'))), now = fingerprint(mesh); if (samples >= 400 && TIMES.every((t) => j.times[t.id]?.house === now && j.times[t.id].samples >= 400)) writeFileSync(join(here, 'last.mjs'), next) }
