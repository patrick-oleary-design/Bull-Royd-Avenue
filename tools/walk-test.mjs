/**
 * Walks through the whole house with the real walking code, holding real keys,
 * and complains if it can't get somewhere, or gets somewhere it shouldn't.
 *   npm run test:walk
 */
import { build } from 'esbuild'
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
const here = dirname(fileURLToPath(import.meta.url)), out = join(here, 'bake/out/walk.mjs')
mkdirSync(dirname(out), { recursive: true })
await build({ stdin: { contents: `export * from '../src/player/walk'; export { house } from '../src/world/model'`, resolveDir: here, loader: 'ts' }, bundle: true, platform: 'node', format: 'esm', outfile: out, logLevel: 'error' })
const { walk, step, roomAt, standAt, floorAt, house } = await import(pathToFileURL(out).href)
const DT = 1 / 60
/** Head for a point until you're there or stuck. */
function go(x, z, near = 0.16) {
  let best = 1e9, stuck = 0
  walk.keys.add('KeyW')
  for (let i = 0; i < 1500; i++) {
    const d = Math.hypot(x - walk.x, z - walk.z)
    if (d < near) { walk.keys.clear(); return true }
    if (d < best - 0.002) { best = d; stuck = 0 } else if (++stuck > 90) break
    walk.lookYaw = walk.yaw = Math.atan2(-(x - walk.x), -(z - walk.z)); step(DT)
  }
  walk.keys.clear(); return false
}
let bad = 0
const say = (ok, what) => { if (!ok) bad++; console.log(ok ? '  ok ' : 'FAIL ', what, ok ? '' : `(stopped at ${walk.x.toFixed(2)}, ${walk.z.toFixed(2)}, up ${walk.y.toFixed(2)})`) }
const tour = (name, points, room, y) => { const got = points.every(([x, z]) => go(x, z)); say(got && (roomAt()?.id ?? 'outside') === room && Math.abs(walk.y - y) < 0.02, name) }
const UP = house.levels[1].floor, IN = house.levels[0].floor, OUT = house.ground.y
standAt(house.start.at[0], OUT, house.start.at[1], 0)
tour('drive to the front steps', [[-1.3, 11.5], [0.3, 9], [0.5, 8.05]], 'outside', OUT)
tour('up the steps and into the porch', [[1.7, 8.0], [1.66, 7.0]], 'porch', IN)
tour('into the hall', [[1.66, 5.6]], 'hall', IN)
tour('dining room', [[1.7, 3.35], [2.9, 3.33]], 'dining', IN)
tour('through the arch to the living room', [[4, 3.4], [4, 5.5]], 'living', IN)
tour('stand in the bay', [[4.15, 7.3]], 'bay', IN)
tour('back round to the kitchen', [[4, 5], [3.6, 3.3], [1.6, 3.33], [1.28, 2.95], [1.28, 1.6]], 'kitchen', IN)
tour('back to the foot of the stairs', [[1.28, 3.2], [1.5, 5.6], [0.4, 5.6]], 'hall', IN)
tour('up the stairs, round the corner, onto the landing', [[0.4, 3.5], [0.33, 2.98], [0.85, 2.95], [1.7, 3.0]], 'landing', UP)
tour('bathroom', [[1.72, 2.0], [1.72, 1.0]], 'bathroom', UP)
tour('toilet', [[1.72, 2.02], [0.9, 2.02]], 'toilet', UP)
tour('bedroom 1', [[1.74, 2.28], [3.2, 2.3]], 'bedroom-1', UP)
tour('bedroom 2', [[1.74, 2.3], [1.74, 4.28], [3.2, 4.4], [4, 5.5]], 'bedroom-2', UP)
tour('bedroom 3', [[2.7, 4.28], [1.72, 4.25], [1.66, 5.6]], 'bedroom-3', UP)
tour('back down to the hall', [[1.66, 4.3], [1.6, 3.0], [0.85, 2.95], [0.33, 2.98], [0.4, 3.6], [0.4, 5.6]], 'hall', IN)
tour('out, and round the side to the back garden', [[1.5, 5.9], [1.66, 6.6], [1.66, 8.0], [0.4, 8.6], [-0.95, 8.6], [-0.95, -0.8], [2.5, -5]], 'outside', OUT)
// Things you mustn't be able to do
const blocked = (name, from, to, up) => { standAt(from[0], floorAt(from[0], from[1], up + 0.1), from[1], 0); say(!go(...to, 0.12), name) }
blocked('can’t walk through the front wall', [3, 9], [3, 6], OUT)
blocked('can’t walk through the bay window', [4.15, 7.1], [4.15, 9], IN)
blocked('can’t step off the landing', [1.6, 4.0], [0.6, 4.0], UP)
blocked('can’t get into the stairs from the side', [1.5, 4.2], [0.4, 4.2], IN)
blocked('can’t leave the stairs through the outside wall', [0.4, 3.0], [-1, 3.0], 1.9)
blocked('can’t walk through the garden fence', [3, -5], [7, -5], OUT)
// Lots of wandering at random: never through a floor, never into a wall
let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647
let lost = 0
for (let i = 0; i < 60; i++) {
  standAt(1.6, i % 2 ? UP : IN, i % 2 ? 3.6 : 5, rnd() * 6)
  walk.keys.add('KeyW'); if (i % 3 === 0) walk.keys.add('ShiftLeft')
  for (let k = 0; k < 1800; k++) { if (k % 50 === 0) walk.lookYaw += (rnd() - 0.5) * 3; step(DT); const inHouse = walk.x > 0 && walk.x < 6.06 && walk.z > 0 && walk.z < 7; if (inHouse && walk.y < IN - 0.01) { lost++; break } }
  walk.keys.clear()
}
say(lost === 0, '30 minutes of wandering without falling through anything')
process.exit(bad ? 1 : 0)
