import { Matrix4, Quaternion, Vector3 } from 'three'
import { BONES, JOINT, type Bone, type V3 } from './shape'

/**
 * How she stands, walks and lies down. Nothing's recorded: her paws are put
 * down on the real floor and stay there until it's their turn to move, and the
 * legs bend to reach them. Lying down is the same body, lowered.
 */
export interface Stance {
  /** Where her shoulders and hips are over, and the floor under each. */
  x: number; z: number; hx: number; hz: number; y: number; hy: number
  /** How fast she's going. */
  speed: number
  /** 0 up, 1 down: her back end and her front. Back end only is sitting. */
  sit: number; down: number
  /** 0 to 1: head on her paws; nose to the ground. */
  doze: number; sniff: number
  /** Where she's looking, from straight ahead: round and up, in radians. */
  turn: number; lift: number; tilt: number
  /** 0 hanging, 1 up; and how hard it's going. */
  tail: number; wag: number
  ears: number
  puff: number
}
const v = (p: V3) => new Vector3(...p), D = Math.PI / 180
const UP = new Vector3(0, 1, 0), RIGHT = new Vector3(1, 0, 0), AHEAD = new Vector3(0, 0, 1)
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const ease = (t: number) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t) }
const slot = Object.fromEntries(BONES.map((b, i) => [b, i])) as Record<Bone, number>
const R = Object.fromEntries(Object.entries(JOINT).map(([k, p]) => [k, v(p)])) as Record<keyof typeof JOINT, Vector3>
const long = (a: Vector3, b: Vector3) => a.distanceTo(b)
const FRONT = [long(R.shoulder, R.elbow), long(R.elbow, R.wrist)], BACK = [long(R.hip, R.stifle), long(R.stifle, R.hock)]

interface Foot { at: Vector3; from: Vector3; t: number; swinging: boolean; stepping: number }
/** Which foot goes when, round one stride: left back, left front, right back, right front for a walk; opposite corners together for a trot. */
const WALK = [0.25, 0.75, 0, 0.5], TROT = [0, 0.5, 0.5, 0]

export class Skeleton {
  /** Sixteen numbers a bone, ready for the shader. */
  readonly bones = new Float32Array(BONES.length * 16)
  readonly head = new Matrix4()
  private feet: Foot[] = [0, 1, 2, 3].map(() => ({ at: new Vector3(1e3), from: new Vector3(), t: 0, swinging: false, stepping: 0 }))
  private phase = 0; private clock = 0; private wagging = 0
  constructor(private floor: (x: number, z: number, y: number) => number) {}

  private put(b: Bone, m: Matrix4) { m.toArray(this.bones, slot[b] * 16) }
  /** A bone turned some way about its joint, wherever that joint has got to. */
  private bone(b: Bone, joint: Vector3, at: Vector3, q: Quaternion, scale?: Vector3) {
    const m = new Matrix4().compose(at, q, scale ?? new Vector3(1, 1, 1)).multiply(new Matrix4().makeTranslation(-joint.x, -joint.y, -joint.z))
    this.put(b, m); return m
  }
  /** Bend two bones so the end of the second gets to `to`. */
  private reach(from: Vector3, to: Vector3, [a, b]: number[], bend: Vector3) {
    const d = to.clone().sub(from), far = d.length(), most = (a + b) * 0.996
    if (far > most) { from = from.clone().add(d.multiplyScalar((far - most) / far)); d.copy(to).sub(from) }
    const l = Math.min(most, Math.max(Math.abs(a - b) + 0.004, d.length())), n = d.normalize(), along = (a * a - b * b + l * l) / (2 * l), out = Math.sqrt(Math.max(0, a * a - along * along))
    const side = bend.clone().addScaledVector(n, -bend.dot(n)).normalize()
    return { from, knee: from.clone().addScaledVector(n, along).addScaledVector(side, out) }
  }

  update(s: Stance, dt: number) {
    this.clock += dt
    const fwd = new Vector3(s.x - s.hx, 0, s.z - s.hz).normalize(), yaw = Math.atan2(fwd.x, fwd.z), side = new Vector3(fwd.z, 0, -fwd.x), qy = new Quaternion().setFromAxisAngle(UP, yaw)
    const turn = (pitch: number, dy = 0, roll = 0) => new Quaternion().setFromAxisAngle(UP, yaw + dy).multiply(new Quaternion().setFromAxisAngle(RIGHT, pitch)).multiply(new Quaternion().setFromAxisAngle(AHEAD, roll))
    const low = ease(s.sit), flat = ease(s.down), go = Math.min(1, s.speed / 0.4), bob = Math.sin(this.phase * 4 * Math.PI) * 0.006 * go * Math.min(1.8, 0.6 + s.speed * 0.6)

    // The body: her chest over her front feet, her hips behind
    const chest = new Vector3(s.x, s.y + mix(0.43, 0.178, flat) + bob, s.z), hipY = s.hy + mix(0.44, 0.158, low) - bob * 0.7
    const rise = Math.max(-0.36, Math.min(0.36, chest.y - hipY)), run = Math.sqrt(0.4 * 0.4 - rise * rise), hips = chest.clone().addScaledVector(fwd, -run); hips.y = chest.y - rise
    const pitch = -Math.atan2(rise, run), breath = Math.sin(this.clock * (s.puff > 0.5 ? 13 : 2.1)) * (s.puff > 0.5 ? 0.009 : 0.013), sway = Math.sin(this.phase * 2 * Math.PI) * 0.045 * go, slump = 0.1 * flat * s.doze
    const wagBack = Math.sin(this.wagging) * 0.07 * s.wag * (1 - low)
    const chestM = this.bone('chest', R.chest, chest, turn(pitch * 0.85, -sway, 0), new Vector3(1 + breath, 1 + breath * 0.6, 1))
    this.bone('spine', R.spine, chest.clone().lerp(hips, 0.5).add(new Vector3(0, 0.012 + low * (1 - flat) * 0.03, 0)), turn(pitch, 0, slump * 0.5), new Vector3(1 + breath * 0.6, 1 + breath * 0.4, 1))
    const hipM = this.bone('pelvis', R.pelvis, hips, turn(pitch * 1.1 - low * (1 - flat) * 0.25, sway + wagBack, slump))

    // Neck and head
    const up = mix(mix(mix(46, 30, go * 0.7), 58, low * (1 - flat)), 52, flat) + s.lift / D * 0.25, bow = mix(up, -62, ease(s.sniff)), a = mix(bow, -43, ease(s.doze) * flat) * D, rest = Math.atan2(0.16, 0.155), quiet = 1 - ease(s.doze) * 0.92
    const neckAt = R.neck.clone().applyMatrix4(chestM), neckM = this.bone('neck', R.neck, neckAt, turn(rest - a, s.turn * 0.5 * quiet))
    const nod = Math.sin(this.phase * 4 * Math.PI + 0.6) * 0.035 * go, headAt = R.head.clone().applyMatrix4(neckM), headQ = turn(mix(mix(0.05, 0.95, ease(s.sniff)), 0.05, ease(s.doze) * flat) - s.lift * 0.8 * quiet + nod, s.turn * quiet, s.tilt * quiet + 0.13 * ease(s.doze) * flat)
    this.head.copy(this.bone('head', R.head, headAt, headQ))
    for (const f of [1, -1]) {
      const ear = new Vector3(R.ear.x * f, R.ear.y, R.ear.z), flick = Math.max(0, Math.sin(this.clock * 0.9 + f) - 0.985) * 40 * Math.sin(this.clock * 30)
      this.bone(f > 0 ? 'earL' : 'earR', ear, ear.clone().applyMatrix4(this.head), headQ.clone().multiply(new Quaternion().setFromAxisAngle(RIGHT, -s.ears * 0.7 + flick * 0.15)).multiply(new Quaternion().setFromAxisAngle(AHEAD, -f * s.ears * 0.35)))
    }

    // The tail
    this.wagging += dt * (7 + 11 * s.wag)
    let tip = R.tail1.clone().applyMatrix4(hipM), swing = 0
    const hang = [40.6, 53.6, 34.4], high = [2, -18, -34], lain = [58, 20, 0], joints = [R.tail1, R.tail2, R.tail3, R.tailEnd]
    for (let i = 0; i < 3; i++) {
      const angle = mix(mix(hang[i], high[i], s.tail), lain[i], low * (1 - 0.35 * s.tail)); swing += Math.sin(this.wagging - i * 0.7) * s.wag * (0.3 + 0.12 * i) + Math.sin(this.phase * 2 * Math.PI - i) * 0.05 * go + low * 0.22 * (i ? 1 : 0.4) * (1 - s.wag * 0.5)
      const q = new Quaternion().setFromAxisAngle(UP, yaw + swing).multiply(new Quaternion().setFromAxisAngle(RIGHT, (hang[i] - angle) * D))
      const m = this.bone((['tail1', 'tail2', 'tail3'] as const)[i], joints[i], tip, q); tip = joints[i + 1].clone().applyMatrix4(m)
    }

    // Paws
    const stride = 0.36 + 0.27 * s.speed, duty = Math.max(0.45, 0.7 - 0.12 * s.speed), trot = ease((s.speed - 0.9) / 0.5); this.phase = (this.phase + (s.speed * dt) / stride) % 1
    let busy = this.feet.filter((f) => f.stepping > 0).length
    this.feet.forEach((f, i) => {
      const left = i % 2 ? -1 : 1, front = i < 2, home = (front ? new Vector3(s.x, s.y, s.z).addScaledVector(fwd, 0.015) : new Vector3(s.x, s.hy, s.z).addScaledVector(fwd, -0.455)).addScaledVector(side, left * mix(0.07, 0.05, go))
      if (f.at.distanceTo(home) > 0.9) { f.at.copy(home); f.at.y = this.floor(home.x, home.z, home.y + 0.1); f.stepping = 0 }
      let lifted = 0
      if (s.speed > 0.09) {
        const p = (this.phase + mix(WALK[i], TROT[i], trot)) % 1
        if (p < duty) f.swinging = false
        else {
          const q = (p - duty) / (1 - duty); if (!f.swinging) { f.swinging = true; f.from.copy(f.at) }
          const to = home.clone().addScaledVector(fwd, stride * ((1 - q) * (1 - duty) + duty * 0.5)); to.y = this.floor(to.x, to.z, home.y + 0.1)
          f.at.lerpVectors(f.from, to, ease(q)); lifted = Math.sin(q * Math.PI); f.at.y += lifted * (0.03 + 0.018 * s.speed) + Math.max(0, to.y - f.from.y) * lifted * 0.5
        }
        f.stepping = 0
      } else {
        // Standing about: shuffle a foot back under her when she's moved too far off it
        f.swinging = false
        if (!f.stepping && busy < 2 && Math.hypot(f.at.x - home.x, f.at.z - home.z) > 0.055 && !this.feet[(i + 2) % 4].stepping && !this.feet[front ? 1 - i : 5 - i].stepping) { f.stepping = 1e-3; f.from.copy(f.at); busy++ }
        if (f.stepping) { f.stepping = Math.min(1, f.stepping + dt / 0.2); const to = home.clone(); to.y = this.floor(to.x, to.z, home.y + 0.1); f.at.lerpVectors(f.from, to, ease(f.stepping)); lifted = Math.sin(f.stepping * Math.PI); f.at.y += lifted * 0.028; if (f.stepping === 1) f.stepping = 0 }
      }
      const L = left > 0 ? 'L' : 'R', bind = (q: Vector3) => new Vector3(q.x * left, q.y, q.z), aim = (from: Vector3, to: Vector3, was: Vector3) => new Quaternion().setFromUnitVectors(was.clone().normalize().applyQuaternion(qy), to.clone().sub(from).normalize()).multiply(qy)
      if (front) {
        const lain = new Vector3(s.x, s.y + 0.018, s.z).addScaledVector(fwd, 0.215).addScaledVector(side, left * mix(0.075, 0.095, s.doze)), paw = f.at.clone(); paw.y += 0.018; paw.lerp(lain, flat); paw.y += Math.sin(flat * Math.PI) * 0.03
        const curl = lifted * 0.9, back = new Vector3().addScaledVector(fwd, mix(-0.023, -0.05, flat) + curl * 0.06).setY(mix(0.067, 0.044, flat) - curl * 0.012).setLength(0.0708), wrist = paw.clone().add(back)
        const S = bind(R.shoulder).applyMatrix4(chestM), leg = this.reach(S, wrist, FRONT, fwd.clone().multiplyScalar(-1).addScaledVector(side, left * 0.25 * flat).addScaledVector(UP, -0.3 * flat))
        this.bone(`upper${L}`, bind(R.shoulder), leg.from, aim(leg.from, leg.knee, bind(R.elbow).sub(bind(R.shoulder)))); this.bone(`fore${L}`, bind(R.elbow), leg.knee, aim(leg.knee, wrist, bind(R.wrist).sub(bind(R.elbow)))); this.bone(`paw${L}`, bind(R.wrist), wrist, aim(wrist, paw, bind(R.paw).sub(bind(R.wrist))))
      } else {
        const lain = new Vector3(hips.x, s.hy + 0.022, hips.z).addScaledVector(fwd, 0.1).addScaledVector(side, left * 0.115), paw = f.at.clone(); paw.y += 0.022; paw.lerp(lain, low); paw.y += Math.sin(low * Math.PI) * 0.02
        const heel = Math.min(1, lifted * 1.1), hock = paw.clone().addScaledVector(fwd, mix(-0.03, -0.118, low) - heel * 0.045).add(new Vector3(0, mix(0.123, 0.03, low) - heel * 0.012, 0))
        const S = bind(R.hip).applyMatrix4(hipM), leg = this.reach(S, hock, BACK, fwd.clone().addScaledVector(side, left * 0.55 * low).addScaledVector(UP, 0.55 * low))
        this.bone(`thigh${L}`, bind(R.hip), leg.from, aim(leg.from, leg.knee, bind(R.stifle).sub(bind(R.hip)))); this.bone(`shin${L}`, bind(R.stifle), leg.knee, aim(leg.knee, hock, bind(R.hock).sub(bind(R.stifle)))); this.bone(`hock${L}`, bind(R.hock), hock, aim(hock, paw, bind(R.toes).sub(bind(R.hock))))
        this.bone(`toes${L}`, bind(R.toes), paw, qy.clone().multiply(new Quaternion().setFromAxisAngle(RIGHT, heel * 0.6)))
      }
    })
  }
}
