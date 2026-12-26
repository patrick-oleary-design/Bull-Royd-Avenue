import { floorAt, roomAt, walk } from '../player/walk'
import { house } from '../world/model'
import type { Stance } from './pose'
import { findWays, free, keepOff, nearestSpot, shut, smooth, spots, spotUnder, wayTo, type Spot } from './ways'

/**
 * What she's up to. Mostly nothing: she finds somewhere to lie down and dozes.
 * Now and then she gets up, has a sniff about, and lies down somewhere else.
 * She says hello when you come in, comes with you when you go out, and never
 * goes through a door that isn't open. Plain values, moved along every frame.
 */
type Doing = 'lying' | 'sitting' | 'standing' | 'sniffing' | 'going'
const BODY = 0.4, STROLL = 0.72, TROT = 2.1
const rnd = (a: number, b: number) => a + Math.random() * (b - a)
const near = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt))
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a))

export class Dog {
  doing: Doing = 'lying'
  s: Stance
  /** She's worked out where everything is. */
  ready = false
  private left = 20; private asleep = true; private way: Spot[] = []; private after: Doing = 'lying'; private pace = STROLL
  private stroked = 0; private crowded = 0; private met = false; private out = false; private thought = 0; private aim = { x: 0, z: 0 }; private stood = 0
  private look = { turn: 0, lift: 0 }; private glance = 0; private yaw = 0; private tired = 0

  constructor(private home: { x: number; z: number; y: number; yaw: number }) {
    const c = Math.cos(home.yaw), n = Math.sin(home.yaw); this.yaw = home.yaw
    this.s = { x: home.x, z: home.z, y: home.y, hx: home.x - n * BODY, hz: home.z - c * BODY, hy: home.y, speed: 0, sit: 1, down: 1, doze: 1, sniff: 0, turn: 0, lift: 0, tilt: 0, tail: 0, wag: 0, ears: 0.3, puff: 0 }
  }
  *learn(): Generator<void, void> { yield* findWays(this.home); this.ready = spots.length > 0 }
  get asleepNow() { return this.doing === 'lying' && this.asleep }
  /** Where you'd stroke her. */
  get middle() { return { x: (this.s.x + this.s.hx) / 2, y: this.s.y, z: (this.s.z + this.s.hz) / 2 } }

  stroke() { this.stroked = 4.5; if (this.doing === 'going') { this.way = []; this.stop('standing', 5) } else if (this.doing === 'lying') this.asleep = false; else this.left = Math.max(this.left, 5) }

  private stop(what: Doing, seconds: number) { this.doing = what; this.left = seconds; this.asleep = false }
  private go(to: { x: number; y: number; z: number }, pace: number, after: Doing, within = 0.12): number {
    const here = spotUnder(this.s.x, this.s.z, this.s.y, walk.era); if (here < 0) return Infinity
    const { way, short } = wayTo(here, to, walk.era, within)
    if (way.length < 2) return short
    this.way = smooth(way, walk.era).slice(1); this.pace = pace; this.after = after; this.doing = 'going'
    return short
  }
  /** Somewhere to lie down: room to stretch out, not in a doorway or on the stairs. */
  private somewhere(): Spot | null {
    const up = this.s.y > 1.9, beds = house.pets[0].beds
    if (Math.random() < 0.6) { const b = beds[Math.floor(Math.random() * beds.length)], n = nearestSpot(b[0], b[2], b[1], 0.5); if (n >= 0 && free(spots[n], walk.era)) return spots[n] }
    for (let i = 0; i < 60; i++) { const s = spots[Math.floor(Math.random() * spots.length)]; if (s.room > 0.36 && !s.door && s.y > -0.01 && free(s, walk.era) && ((s.y > 1.9) === up || Math.random() < 0.25)) return s }
    return null
  }
  /** Is there floor there, with nothing on it? */
  private clear(x: number, z: number) { const n = nearestSpot(x, z, this.s.y, 0.12); return n >= 0 && Math.abs(spots[n].y - this.s.y) < 0.03 && free(spots[n], walk.era) }
  /** Which way round to lie, so she fits. */
  private settleYaw() {
    let best = this.yaw, score = -1
    for (let k = 0; k < 12; k++) { const a = this.yaw + (k % 2 ? -1 : 1) * Math.ceil(k / 2) * (Math.PI / 6), n = Math.sin(a), c = Math.cos(a), m = this.middle; let v = -k * 0.12; for (const d of [-0.42, -0.3, 0.3, 0.45]) if (this.clear(m.x + n * d, m.z + c * d)) v += 1; if (v > score) { score = v; best = a } }
    return best
  }

  step(dt: number) {
    const s = this.s, you = walk, dx = you.x - s.x, dz = you.z - s.z, same = Math.abs(you.y - s.y) < 1, far = Math.hypot(dx, dz) + (same ? 0 : 5), room = roomAt(), outside = you.y < -0.02 && !room
    this.stroked = Math.max(0, this.stroked - dt); this.left -= dt; this.thought -= dt
    const moving = Math.hypot(you.vx, you.vz)
    this.stood = moving > 0.3 ? 0 : this.stood + dt

    if (this.ready) {
      if (outside !== this.out) { this.out = outside; this.thought = 0 }
      const sheIsOut = s.y < -0.02
      if (!this.met && !outside && you.y > -0.03 && this.thought <= 0) {
        // You've come in. Up she gets
        this.thought = 0.8; const d = this.go({ x: you.x, y: you.y, z: you.z }, 1.5, 'standing', 0.75)
        if (d > 1.2) { this.way = []; this.stop('lying', 5) } // there's a door in the way
        else if (!this.way.length || far < 1.1) { this.met = true; this.stop('standing', 5); this.stroked = Math.max(this.stroked, 2.5) }
      } else if ((outside || sheIsOut) && this.met && this.thought <= 0) {
        // Out with you, and back in with you
        this.thought = 0.45
        const gap = this.doing === 'going' ? 1.3 : this.doing === 'lying' ? 3.2 : 2.3, moved = Math.hypot(you.x - this.aim.x, you.z - this.aim.z)
        if (far > gap && (this.doing !== 'going' || moved > 0.4)) {
          this.aim = { x: you.x, z: you.z }
          const was = this.doing, left = this.left, d = this.go({ x: you.x, y: you.y, z: you.z }, far > 5 ? 2.6 : far > 2.6 ? TROT : Math.max(STROLL, Math.min(1.6, moving + 0.1)), 'standing', 1.15)
          if (d > 3.5 && outside && !sheIsOut) { this.way = []; this.doing = was === 'going' ? 'standing' : was; this.left = was === 'going' ? 2 : left; this.thought = 1.5 }
        }
      }
      // Too close: she'll shift, in her own time
      const tight = this.doing !== 'going' && far < 0.62 && Math.min(far, Math.hypot(you.x - s.hx, you.z - s.hz)) < 0.4 && !this.stroked
      this.crowded = tight && moving > 0.2 ? this.crowded + dt : Math.max(0, this.crowded - dt * 0.3)
      if (this.crowded > 0.7) { this.crowded = 0; this.shift() }
      if (this.doing !== 'going' && this.left <= 0) this.next(outside)
    }

    this.move(dt)
    this.manner(dt, far, same)
  }

  private shift() {
    let best: Spot | null = null, most = 0
    for (let i = 0; i < 40; i++) { const a = Math.random() * 7, r = rnd(0.8, 1.8), n = nearestSpot(this.s.x + Math.cos(a) * r, this.s.z + Math.sin(a) * r, this.s.y, 0.15); if (n < 0) continue; const q = spots[n], d = Math.hypot(q.x - walk.x, q.z - walk.z) + q.room; if (d > most && !q.door && q.room > 0.3 && free(q, walk.era)) { most = d; best = q } }
    if (best) this.go(best, 0.9, 'standing')
  }

  private next(outside: boolean) {
    const s = this.s
    if (this.doing === 'standing' || this.doing === 'sniffing') { if (Math.random() < 0.35 && this.doing === 'standing') return this.stop('sniffing', rnd(2, 4)); this.yaw = this.settleYaw(); if (outside && Math.random() < 0.7) return this.stop('sitting', rnd(8, 16)); this.stop('lying', rnd(50, 130)); this.tired = rnd(6, 14); return }
    if (this.doing === 'sitting') { this.yaw = this.settleYaw(); this.stop('lying', rnd(40, 100)); this.tired = rnd(8, 16); return }
    if (this.doing === 'lying') {
      if (outside && s.y < -0.02) { this.left = rnd(20, 60); return }
      const to = this.somewhere(); if (!to || this.go(to, STROLL, Math.random() < 0.5 ? 'sniffing' : 'standing') === Infinity || (this.doing as Doing) !== 'going') this.left = rnd(10, 30)
    }
  }

  private arrive() { const a = this.after; this.way = []; this.stop(a, a === 'sniffing' ? rnd(2, 4.5) : rnd(1.2, 3)) }

  private move(dt: number) {
    const s = this.s
    let bx = s.x - s.hx, bz = s.z - s.hz; const l = Math.hypot(bx, bz) || 1; bx /= l; bz /= l
    const body = Math.atan2(bx, bz)
    let want = 0
    const upright = s.sit < 0.35 && s.down < 0.15
    if (this.doing === 'going' && this.way.length) {
      // Don't walk into a door that's been shut since she set off
      const to = this.way[0], dx = to.x - s.x, dz = to.z - s.z, d = Math.hypot(dx, dz), off = Math.abs(wrap(Math.atan2(dx, dz) - body))
      if (this.way.slice(0, 2).some((w) => !free(w, walk.era)) || this.shutAhead(dx / (d || 1), dz / (d || 1))) { this.arrive() }
      else if (upright) {
        if (off > 1.5 && d > 0.05) this.pivot(Math.atan2(dx, dz), dt)
        else { const last = this.way.length === 1; want = Math.min(this.pace, last ? 0.25 + d * 2.2 : 9) * (off > 0.8 ? 0.55 : 1) * (Math.abs(to.y - s.y) > 0.05 ? 0.8 : 1)
          const go = Math.min(d, s.speed * dt); if (d > 1e-4) { s.x += (dx / d) * go; s.z += (dz / d) * go }
          if (d - go < 0.03) { this.way.shift(); if (!this.way.length) this.arrive() } }
      }
    } else if (this.doing === 'going') this.arrive()
    else if (upright && (this.doing === 'lying' || this.doing === 'sitting') && Math.abs(wrap(this.yaw - body)) > 0.12) this.pivot(this.yaw, dt)
    s.speed = near(s.speed, want, want > s.speed ? 5 : 9, dt); if (s.speed < 0.02) s.speed = 0
    keepOff(s, s.y, 0.12, walk.era)
    // Her hips follow her shoulders
    const hx = s.x - s.hx, hz = s.z - s.hz, h = Math.hypot(hx, hz) || 1; s.hx = s.x - (hx / h) * BODY; s.hz = s.z - (hz / h) * BODY
    const f = spotUnder(s.x, s.z, s.y, walk.era), behind = floorAt(s.hx, s.hz, s.y + 0.2)
    if (f >= 0) s.y = near(s.y, spots[f].y, 16, dt)
    s.hy = near(s.hy, Math.abs(behind - s.y) < 0.6 ? behind : s.y, 16, dt)
  }
  private shutAhead(dx: number, dz: number) { const x = this.s.x + dx * 0.3, z = this.s.z + dz * 0.3; return shut.some((q) => q.d.at < 0.9 && Math.abs(q.y - this.s.y) < 0.5 && Math.hypot((q.a[0] + q.b[0]) / 2 - x, (q.a[1] + q.b[1]) / 2 - z) < 0.42) }
  /** Turn round on the spot. Her shoulders stay put and her back end comes round, so there's room to do it even on the stairs. */
  private pivot(yaw: number, dt: number) {
    const s = this.s, now = Math.atan2(s.x - s.hx, s.z - s.hz), by = wrap(yaw - now), a = now + Math.sign(by) * Math.min(Math.abs(by), 2.6 * dt)
    s.hx = s.x - Math.sin(a) * BODY; s.hz = s.z - Math.cos(a) * BODY
  }

  /** Everything that isn't walking: down, up, looking, wagging. */
  private manner(dt: number, far: number, same: boolean) {
    const s = this.s, lying = this.doing === 'lying', sitting = this.doing === 'sitting', body = Math.atan2(s.x - s.hx, s.z - s.hz), facing = !(lying || sitting) || Math.abs(wrap(this.yaw - body)) < 0.16 || s.sit > 0.3
    const slide = (v: number, to: number, sec: number) => (v < to ? Math.min(to, v + dt / sec) : Math.max(to, v - dt / sec)), still = s.speed < 0.05
    s.sit = slide(s.sit, (lying || sitting) && facing && still ? 1 : s.down > 0.5 ? s.sit : 0, 0.6)
    s.down = slide(s.down, lying && s.sit > 0.75 && facing ? 1 : 0, 0.75)
    if (lying && s.down === 1 && !this.stroked) { this.tired -= dt; if (this.tired <= 0) this.asleep = true }
    // Wakes when you come near, but not for long
    if (this.asleep && same && far < 1.7 && Math.hypot(walk.vx, walk.vz) > 0.25) { this.asleep = false; this.tired = rnd(5, 10) }
    if (!lying) this.asleep = false
    s.doze = near(s.doze, this.asleep ? 1 : 0, this.asleep ? 1.3 : 4, dt)
    s.sniff = near(s.sniff, this.doing === 'sniffing' && s.sit < 0.1 ? 0.8 + 0.2 * Math.sin(this.left * 5) : 0, 5, dt)
    // Looks at you if you're about; otherwise here and there
    const ey = walk.eye - (s.y + (s.down > 0.5 ? 0.32 : 0.65)), at = wrap(Math.atan2(walk.x - s.x, walk.z - s.z) - body), sees = same && far < (this.stroked || this.doing === 'going' ? 6 : 3.4) && Math.abs(at) < 1.9
    this.glance -= dt; if (this.glance < 0) { this.glance = rnd(1.5, 5); this.look = { turn: rnd(-0.8, 0.8), lift: rnd(-0.1, 0.25) } }
    const turn = this.doing === 'going' && this.way.length ? wrap(Math.atan2(this.way[0].x - s.x, this.way[0].z - s.z) - body) * 0.6 : sees ? at : this.look.turn, lift = this.doing === 'going' ? 0 : sees ? Math.atan2(ey, Math.max(0.5, far)) : this.look.lift
    s.turn = near(s.turn, Math.max(-1.15, Math.min(1.15, turn)), 4.5, dt); s.lift = near(s.lift, Math.max(-0.5, Math.min(0.85, lift)), 4.5, dt)
    s.tilt = near(s.tilt, this.stroked ? 0.16 * Math.sin(this.stroked * 1.7) : 0, 5, dt)
    const glad = this.stroked ? 1 : !this.met && this.doing === 'going' ? 0.8 : same && far < 2.2 && !this.asleep && (this.doing === 'standing' || this.doing === 'sitting') ? 0.45 : same && far < 1.6 && !this.asleep ? 0.2 : 0
    s.wag = near(s.wag, glad, 3, dt); s.tail = near(s.tail, this.stroked || glad > 0.6 ? 0.9 : this.doing === 'going' ? 0.35 + Math.min(0.4, s.speed * 0.2) : this.doing === 'standing' ? 0.3 : glad * 0.8, 3, dt)
    s.ears = near(s.ears, this.stroked ? 0.9 : this.asleep ? 0.5 : s.speed > 1.4 ? 0.8 : 0, 4, dt)
    s.puff = near(s.puff, s.speed > 1.6 ? 1 : 0, s.speed > 1.6 ? 0.4 : 0.15, dt)
  }
  /** Where she is, for bumping into. Nothing while she's on the move: she gets out of your way. */
  get line() { return this.doing === 'going' || this.s.speed > 0.05 ? null : { a: [this.s.hx, this.s.hz] as [number, number], b: [this.s.x + (this.s.x - this.s.hx) * 0.35, this.s.z + (this.s.z - this.s.hz) * 0.35] as [number, number], y0: this.s.y - 0.1, y1: this.s.y + 0.5 } }
  /** Outside, and on her way in after you. */
  get onHerWay() { return this.met && this.s.y < -0.02 }
  /** Doors wait for her. If she's only standing there, she takes the hint. */
  inDoorway(x: number, z: number, y: number) { const m = this.middle, is = Math.abs(this.s.y - y) < 0.6 && Math.hypot(m.x - x, m.z - z) < 0.6; if (is && this.doing !== 'going') this.crowded = 1; return is }
}
