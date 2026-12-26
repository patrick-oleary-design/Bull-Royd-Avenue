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
await build({ stdin: { contents: `export * from '../src/player/walk'; export { house } from '../src/world/model'; export * from '../src/world/hinges'; export { moving } from '../src/world/slides'; export { seatsOf } from '../src/home/seats'`, resolveDir: here, loader: 'ts' }, bundle: true, platform: 'node', format: 'esm', outfile: out, logLevel: 'error' })
const { walk, step, roomAt, standAt, floorAt, eyeOf, house, doors, doorCalled, useDoor, doorLabel, moving, seatsOf, sitDown } = await import(pathToFileURL(out).href)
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
/** Stand still while the doors move. */
const wait = (s) => { for (let i = 0; i < s * 60; i++) step(DT) }
const set = (id, open) => { const d = doorCalled(id); if (!!d.wants !== open) useDoor(d); wait(1) }
let bad = 0
const say = (ok, what) => { if (!ok) bad++; console.log(ok ? '  ok ' : 'FAIL ', what, ok ? '' : `(stopped at ${walk.x.toFixed(2)}, ${walk.z.toFixed(2)}, up ${walk.y.toFixed(2)})`) }
const tour = (name, points, room, y) => { const got = points.every(([x, z]) => go(x, z)); say(got && (roomAt()?.id ?? 'outside') === room && Math.abs(walk.y - y) < 0.02, name) }
const UP = house.levels[1].floor, IN = house.levels[0].floor, OUT = house.ground.y
standAt(house.start.at[0], OUT, house.start.at[1], 0)
tour('drive to the front steps', [[-1.3, 11.5], [0.3, 9], [0.5, 8.05]], 'outside', OUT)
say(go(1.7, 8.0) && !go(1.66, 7.0), 'the front door is shut when you arrive')
say(doorLabel(doorCalled('front-door')) === 'Open the front door', 'and says so')
set('front-door', true)
tour('open it, and into the porch', [[1.66, 7.0]], 'porch', IN)
tour('into the hall', [[1.66, 5.6]], 'hall', IN); wait(1.5)
say(!doorCalled('front-door').wants && doorCalled('front-door').at === 0, 'and the front door shuts itself behind you')
tour('dining room', [[1.7, 3.35], [2.9, 3.33]], 'dining', IN)
tour('through the arch to the living room', [[4, 3.4], [4, 5.5]], 'living', IN)
tour('up to the bay, beside the armchair', [[4, 3.4], [3.3, 5.6], [3.2, 6.6]], 'living', IN)
tour('round the sofa to the table and the computer', [[3.6, 5.6], [4, 3.45], [2.75, 3.4], [2.68, 2.4], [3, 2.02], [4.4, 1.95], [4.5, 0.6]], 'dining', IN)
tour('back round to the kitchen', [[4.4, 1.95], [3, 2.02], [2.68, 2.4], [2.8, 3.33], [1.6, 3.33], [1.28, 2.95], [1.28, 1.6]], 'kitchen', IN)
tour('back to the foot of the stairs', [[1.28, 3.2], [1.5, 5.6], [0.4, 5.6]], 'hall', IN)
tour('up the stairs, round the corner, onto the landing', [[0.4, 3.5], [0.33, 2.98], [0.85, 2.95], [1.7, 3.0]], 'landing', UP)
tour('bathroom', [[1.72, 2.0], [1.72, 1.0]], 'bathroom', UP)
tour('toilet', [[1.72, 2.02], [0.9, 2.02]], 'toilet', UP)
tour('bedroom 1, round the bed to the window', [[1.72, 2.02], [1.74, 3.25], [2.9, 3.2], [4.85, 2.2], [4.9, 0.6], [4.85, 2.2], [2.9, 3.2]], 'bedroom-1', UP)
tour('bedroom 2', [[1.74, 2.3], [1.74, 4.28], [3.2, 4.4], [4, 5.5]], 'bedroom-2', UP)
tour('bedroom 3', [[2.7, 4.28], [1.72, 4.25], [1.66, 5.6]], 'bedroom-3', UP)
tour('back down to the hall', [[1.66, 4.3], [1.6, 3.0], [0.85, 2.95], [0.33, 2.98], [0.4, 3.6], [0.4, 5.6]], 'hall', IN)
set('front-door', true)
tour('out again', [[1.5, 5.9], [1.66, 6.6], [1.66, 8.0], [0.4, 8.6], [-0.95, 8.6]], 'outside', OUT)
const gate = (name, open) => { const m = moving.find((q) => q.name === name); m.at = m.now = m.wants = open ? 1 : 0 }
say(!go(-0.95, 6.5), 'the side gate is shut'); gate('side-gate', true)
tour('open it, and round the side to the back garden', [[-0.95, 8.0], [-0.95, -0.8], [2.5, -5]], 'outside', OUT)
tour('down the path', [[-1.6, -2.4], [-0.6, -5.8], [1.05, -10.2]], 'outside', OUT)
say(!go(1.1, -11.5), 'the bottom gate is shut'); gate('garden-gate', true); say(go(1.1, -10.2) && go(1.12, -11.6), 'and opens')
say(go(8, -20) && go(30, -40), 'out across the back field'); say(!go(30, -60) && !go(60, -30), 'as far as the hedges'); go(30, -40); go(8, -20); go(1.12, -11.6)
// Every door: through it both ways from all sorts of angles when it's open, and never when it's shut
{
  let tried = 0, through = 0; const worst = []
  for (const d of doors) {
    const o = house.openings.find((q) => q.id === d.id), [a, b] = o.near, [e, f] = o.far, w = Math.hypot(b[0] - a[0], b[1] - a[1])
    const c = [(a[0] + b[0] + e[0] + f[0]) / 4, (a[1] + b[1] + e[1] + f[1]) / 4], al = [(b[0] - a[0]) / w, (b[1] - a[1]) / w], th = [-al[1], al[0]]
    set(d.id, true)
    let mine = 0, n = 0
    for (const side of [1, -1]) for (const off of [-0.3, -0.15, 0, 0.15, 0.3]) for (const deg of [-25, 0, 25]) {
      const x = c[0] + th[0] * side * 0.62 + al[0] * off, z = c[1] + th[1] * side * 0.62 + al[1] * off
      const y = floorAt(x, z, o.y[0] + 0.05), head = Math.atan2(th[0] * side, th[1] * side) + (deg * Math.PI) / 180
      const lands = off - side * 0.62 * Math.tan((deg * Math.PI) / 180) * (al[0] * Math.cos(Math.atan2(th[0] * side, th[1] * side)) - al[1] * Math.sin(Math.atan2(th[0] * side, th[1] * side))) * side
      if (Math.abs(lands) > w / 2 - 0.02) continue // that's aimed at the wall
      // Can you stand there at all? (Some doors have a wall or worktop close by.)
      standAt(x, y, z, head); step(DT); if (Math.hypot(walk.x - x, walk.z - z) > 0.05) continue
      n++; walk.keys.add('KeyW'); let got = false
      for (let i = 0; i < 150 && !got; i++) { step(DT); got = ((walk.x - c[0]) * th[0] + (walk.z - c[1]) * th[1]) * side < -0.25 }
      walk.keys.clear(); if (got) mine++; else if (process.env.WHY) console.log('   ', d.id, 'side', side, 'off', off, 'deg', deg, 'lands', lands.toFixed(2), 'stopped', walk.x.toFixed(2), walk.z.toFixed(2))
    }
    tried += n; through += mine; if (mine < n) worst.push(`${d.id} ${mine}/${n}`)
    set(d.id, false)
    standAt(c[0] + th[0] * 0.5, floorAt(c[0] + th[0] * 0.5, c[1] + th[1] * 0.5, o.y[0] + 0.05), c[1] + th[1] * 0.5, 0)
    say(!go(c[0] - th[0] * 0.5, c[1] - th[1] * 0.5, 0.12), `${d.name}: shut means shut`)
    set(d.id, !d.startsShut)
  }
  say(through / tried > 0.95, `through doorways at an angle: ${through} of ${tried}${worst.length ? ` (${worst.join(', ')})` : ''}`)
}
// Shutting a door on yourself nudges you, and never leaves you in the wall
{
  let odd = 0
  for (const d of doors) for (const t of [0.2, 0.5, 0.8]) for (const s of [-0.15, 0.1, 0.3]) {
    set(d.id, true)
    const o = house.openings.find((q) => q.id === d.id)
    const x = d.hinge[0] + d.along[0] * d.width * t - d.out[0] * s, z = d.hinge[1] + d.along[1] * d.width * t - d.out[1] * s, y = floorAt(x, z, o.y[0] + 0.05)
    standAt(x, y, z, 0); set(d.id, false); wait(0.5)
    if (Math.hypot(walk.x - x, walk.z - z) > 0.9 || walk.y < y - 0.4) { odd++; console.log('   ', d.id, t, s, walk.x - x, walk.z - z) }
  }
  say(odd === 0, 'shutting any door on yourself is harmless')
  for (const d of doors) set(d.id, true)
}
// Three heights
for (const h of house.heights) { walk.grow = eyeOf(h.metres); standAt(4, IN, 5, 0); wait(3); say(Math.abs(walk.eye - eyeOf(h.metres)) < 0.01, `${h.year}, ${h.label}: eyes at ${walk.eye.toFixed(2)} m`) }
// Sitting down, in everything there is to sit in, and getting up again where you were
for (const s of seatsOf(house.things)) { const d = /sofa|armchair/.test(s.id) ? -0.9 : 0.9 /* in front, or behind if there's a table there */, x = s.at[0] + d * Math.sin(s.yaw), z = s.at[1] + d * Math.cos(s.yaw); standAt(x, IN, z, 0); wait(0.1); const from = [walk.x, walk.z]; sitDown(s); wait(2); const down = Math.hypot(walk.x - s.at[0], walk.z - s.at[1]) < 0.02 && walk.eye < 1.35; walk.keys.add('KeyW'); step(DT); walk.keys.clear(); wait(1); if (!down || walk.seat || Math.hypot(walk.x - from[0], walk.z - from[1]) > 0.1) say(false, s.id) }
say(true, `${seatsOf(house.things).length} places to sit`); wait(1)
// Things you mustn't be able to do
const blocked = (name, from, to, up) => { standAt(from[0], floorAt(from[0], from[1], up + 0.1), from[1], 0); say(!go(...to, 0.12), name) }
blocked('no way under the stairs any more', [0.4, 1.9], [0.4, 2.9], IN)
blocked('can’t climb through the hatch', [2.7, 0.4], [2.0, 0.4], IN)
blocked('can’t walk through the front wall', [3, 9], [3, 6], OUT)
blocked('can’t walk through the bay window', [3.55, 6.9], [3.55, 9], IN)
blocked('can’t step off the landing', [1.6, 4.0], [0.6, 4.0], UP)
blocked('can’t get into the stairs from the side', [1.5, 4.2], [0.4, 4.2], IN)
blocked('can’t leave the stairs through the outside wall', [0.4, 3.0], [-1, 3.0], 1.9)
blocked('can’t walk through the garden fence', [3, -5], [7, -5], OUT)
// What's only there one year is only in the way that year
for (const [era, want] of [['2000', false], ['1996', true]]) { walk.era = era; standAt(4.6, IN, 0.5, 0); say(go(5.8, 0.5, 0.12) === want, `${era}: ${want ? 'nothing in the alcove by the back window' : 'the computer is in the way'}`) }
walk.era = '2000'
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
