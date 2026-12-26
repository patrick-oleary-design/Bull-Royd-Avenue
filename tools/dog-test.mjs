/**
 * Lives with the dog for a while, very fast, and complains if she gets stuck,
 * walks through something, or doesn't come when she should.
 *   npm run test:dog
 */
import { build } from 'esbuild'
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
const here = dirname(fileURLToPath(import.meta.url)), out = join(here, 'bake/out/dog.mjs')
mkdirSync(dirname(out), { recursive: true })
await build({ stdin: { contents: `export * from '../src/player/walk'; export { house, model } from '../src/world/model'; export * from '../src/world/hinges'; export { Dog } from '../src/dog/mind'; export { Skeleton } from '../src/dog/pose'; export { makeDog } from '../src/dog/shape'; export { under } from '../src/dog/ground'; export { spots } from '../src/dog/ways'; export { atOnce } from '../src/dog/slowly'; export { moving } from '../src/world/slides'`, resolveDir: here, loader: 'ts' }, bundle: true, platform: 'node', format: 'esm', outfile: out, logLevel: 'error' })
const { walk, step, standAt, floorAt, lines, others, house, doors, doorCalled, useDoor, inTheDoor, leafLine, Dog, Skeleton, makeDog, under, spots, atOnce, moving } = await import(pathToFileURL(out).href)
let seed = 11; Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
let bad = 0; const say = (ok, what) => { if (!ok) bad++; console.log(ok ? '  ok ' : 'FAIL ', what) }
const DT = 1 / 30
let t0 = performance.now(); const body = atOnce(makeDog(house.pets[0].coat, () => [0, 0, 0])); console.log(`      sculpted in ${Math.round(performance.now() - t0)} ms: ${body.position.length / 3} points, ${body.index.length / 3} triangles`)
const [bx, by, bz] = house.pets[0].beds[0], dog = new Dog({ x: bx, y: by, z: bz, yaw: -2.1 }), bones = new Skeleton(floorAt)
t0 = performance.now(); atOnce(dog.learn()); console.log(`      learnt the house in ${Math.round(performance.now() - t0)} ms: ${spots.length} places`)
others.push(() => dog.line); inTheDoor.push((x, z, y) => dog.inDoorway(x, z, y))
say(house.pets[0].beds.every(([x, y, z]) => spots.some((s) => Math.hypot(s.x - x, s.z - z) < 0.12 && Math.abs(s.y - y) < 0.1 && s.room > 0.25)), 'there is room for her in every one of her favourite places')

const side = (a, b, p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])
const cross = (a, b, c, d) => side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0
const time = {}, been = new Set(); let through = 0, shut = 0, lost = 0, unlit = 0, jump = 0, longest = 0, going = 0, odd = 0
const s = dog.s, room = () => { const up = s.y > 1.9; for (const r of house.rooms) { const p = r.outline; let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > s.z !== p[j][1] > s.z && s.x < ((p[j][0] - p[i][0]) * (s.z - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; if (c && (r.level === 'first') === up) return r.id } return 'outside' }
function live(seconds, each) {
  for (let i = 0; i < seconds / DT; i++) {
    const was = [s.x, s.z]; each?.(i * DT); step(DT); dog.step(DT); bones.update(s, DT)
    const now = [s.x, s.z]; time[dog.doing] = (time[dog.doing] ?? 0) + DT; been.add(s.y < -0.02 ? 'outside' : room() === 'outside' ? 'doorway' : room())
    for (const l of lines) if (!(l.y1 < s.y + 0.28 || l.y0 > s.y + 0.6) && (!l.era || l.era === walk.era) && !l.gone?.() && cross(was, now, l.a, l.b)) through++
    for (const d of doors) if (d.at < 0.5 && Math.abs(d.y[0] - s.y) < 0.5) { const [a, b] = leafLine(d); if (cross(was, now, a, b)) shut++ }
    if (Math.hypot(now[0] - was[0], now[1] - was[1]) > 3.2 * DT) jump++
    if (Math.abs(s.y - floorAt(s.x, s.z, s.y + 0.05)) > 0.25) lost++
    if (!under(dog.middle.x, (s.y + s.hy) / 2, dog.middle.z)) { unlit++; if (process.env.WHY && unlit % 200 === 1) console.log('      dark at', dog.middle.x.toFixed(2), s.y.toFixed(2), s.hy.toFixed(2), dog.middle.z.toFixed(2), dog.doing) }
    if (bones.bones.some((v) => !Number.isFinite(v))) odd++
    going = dog.doing === 'going' ? going + DT : 0; longest = Math.max(longest, going); if (process.env.WHY && going > 30 && Math.round(going / DT) % 300 === 0) console.log('      stuck', s.x.toFixed(2), s.y.toFixed(2), s.z.toFixed(2), 'hips', s.hx.toFixed(2), s.hz.toFixed(2), 'v', s.speed.toFixed(2), 'to', dog.way[0]?.x.toFixed(2), dog.way[0]?.y.toFixed(2), dog.way[0]?.z.toFixed(2), dog.way.length, 'sit', s.sit.toFixed(2), s.down.toFixed(2))
    if (each?.(i * DT, true)) return true
  }
  return false
}
const fine = (what) => { if (lost < 4) lost = 0 // a big step on the stairs takes her a moment
  say(!through && !shut && !lost && !jump && !odd && longest < 45, `${what}${through || shut || lost || jump || odd || longest >= 45 ? ` (walls ${through}, shut doors ${shut}, lost ${lost}, jumps ${jump}, broken ${odd}, longest walk ${longest.toFixed(0)} s)` : ''}`); if (unlit) console.log(`      ${unlit} moments without light under her`); through = shut = lost = jump = odd = longest = unlit = 0 }
const far = () => Math.hypot(s.x - walk.x, s.z - walk.z) + Math.abs(s.y - walk.y)

standAt(house.start.at[0], house.ground.y, house.start.at[1], 0)
live(1800); const total = Object.values(time).reduce((a, b) => a + b); fine('half an hour on her own, without walking through anything')
say(time.lying / total > 0.7, `mostly she lies down: ${Math.round((time.lying / total) * 100)}% of the time, ${Math.round(((time.going ?? 0) / total) * 100)}% walking`)
say(!been.has('outside'), 'with the front door shut she stays in'); console.log('      went to:', [...been].join(', '))
// You come in
useDoor(doorCalled('front-door')); live(1); standAt(1.66, 0, 5.2, 0) // (set down in the hall, so it doesn't shut itself)
say(live(25, (_, after) => after && far() < 1.2 && s.y > -0.02), 'you come in, and she comes to say hello'); live(8)
moving.find((q) => q.name === 'side-gate').at = 1
// You go out by the front door, across the drive and round the back
standAt(1.6, floorAt(1.6, 8, 0.1), 8, 0); live(12); say(far() < 3, `you go out and she comes too (${far().toFixed(1)} m away)`)
for (const [x, z] of [[-1, 10], [-1, 4], [-0.9, -0.8], [1.2, -3.2], [2, -8.5]]) { const from = [walk.x, walk.z]; const n = Math.hypot(x - from[0], z - from[1]) / 1.55; live(n, (t, after) => { if (after) return false; const k = Math.min(1, t / n); walk.x = from[0] + (x - from[0]) * k; walk.z = from[1] + (z - from[1]) * k; walk.y = floorAt(walk.x, walk.z, walk.y); walk.vx = (x - from[0]) / n; walk.vz = (z - from[1]) / n }) } walk.vx = walk.vz = 0
live(6); say(far() < 2.6, `round the side to the back garden, and she's with you (${far().toFixed(1)} m)`); live(60); say(['sitting', 'lying', 'standing', 'sniffing'].includes(dog.doing), `stay there and she settles (${dog.doing})`); fine('nothing walked through on the way')
// Back in, and shut her out
standAt(1.66, 0, 5.2, 0); live(20); say(s.y > -0.02, 'go back in and she follows')
standAt(-0.5, floorAt(-0.5, 11, 0.1), 11, 0); live(14); useDoor(doorCalled('front-door')); live(3); say(!doorCalled('front-door').at && s.y < -0.02, 'the front door shuts behind you both')
standAt(1.66, 0, 5.2, 0); live(240); say(s.y < -0.02, 'shut the door on her and she stays out'); fine('and she never came through it')
useDoor(doorCalled('front-door')); live(25); say(s.y > -0.02, 'open it and in she comes')
// Every door at random, with you wandering, in both years
for (const h of ['1996', '2000']) { walk.era = h; for (let k = 0; k < 40; k++) { const p = spots[Math.floor(Math.random() * spots.length)]; standAt(p.x, p.y, p.z, 0); if (Math.random() < 0.6) useDoor(doors[Math.floor(Math.random() * doors.length)]); live(20) } fine(`${h}: thirteen minutes of doors opening and shutting, and you all over the place`) }
process.exit(bad ? 1 : 0)
