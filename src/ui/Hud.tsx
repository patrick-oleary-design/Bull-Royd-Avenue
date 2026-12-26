import { useEffect, useState } from 'react'
import { Menu, type Choice } from './Menu'
import { TIMES } from '../home/times'
import { interactables } from '../interactions/registry'
import { hold } from '../player/mouse'
import { floorAt, getUp, standAt } from '../player/walk'
import { useStore } from '../store'
import { house } from '../world/model'
import { SURE_COLOUR } from '../world/House'

const touch = matchMedia('(pointer: coarse)').matches

/** Things to check, straight from the house file: every guess that has a note. */
const guesses = [
  ...house.rooms.filter((r) => r.sure === 'guess').map((r) => ({ id: r.id, name: r.name, note: r.note ?? 'Height guessed from the stairs above it.' })),
  ...house.rooms.flatMap((r) => [r.paint, ...(r.coats ?? [])].filter((c) => c?.sure === 'guess' && c.note).map((c, i) => ({ id: `${r.id}-colour-${i}`, name: `${r.name} walls`, note: c!.note! }))),
  ...[...house.openings, ...house.blocks, ...house.things].filter((b) => b.sure === 'guess' && b.note).map((b) => ({ id: b.id, name: NAMES(b.id), note: b.note! })),
]
function NAMES(id: string) {
  return ({ 'side-step': 'Side door step', 'side-gate': 'Side gate', 'bunk-beds': 'Bunk beds', 'light-porch': 'Ceiling lights', 'street-lamp': 'Street lamp', 'boxed-corner': 'Bedroom 3 ceiling', 'desk-chair': 'Computer chair', 'wardrobe-doors': 'Bedroom 1 wardrobes' } as Record<string, string>)[id] ?? id
}

/** Which year it is, and how tall you were. */
function Heights() {
  const height = useStore((s) => s.height), set = useStore((s) => s.set)
  return (
    <div className="heights" role="group" aria-label="Year">
      {house.heights.map((h) => <button key={h.id} aria-pressed={height === h.id} onClick={() => set({ height: h.id })}><b>{h.year}</b> <span>{h.label}</span></button>)}
    </div>
  )
}

type View = '3d' | 'plan' | 'sure' | 'photos'
const HEIGHTS: Choice<string>[] = house.heights.map((h) => ({ id: h.id, name: h.year, more: h.label }))
const VIEWS: Choice<View>[] = [{ id: '3d', name: '3D view' }, { id: 'plan', name: 'Plan' }, { id: 'sure', name: 'What’s guessed' }, { id: 'photos', name: 'Photo spots' }]

export function Hud() {
  const { started, plan, sure, room, using, time, height, sitting, at, set } = useStore()
  const [photos, setPhotos] = useState(false)

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const s = useStore.getState()
      if (!s.started) { if (e.code === 'Enter') { e.preventDefault(); hold(); set({ started: true }) } return }
      if (s.at) return
      if (e.code === 'KeyM' && !e.repeat) { if (s.plan) hold(); set({ plan: s.plan ? false : 'ground' }) }
      if (e.code === 'KeyT' && !e.repeat) set({ time: TIMES[(TIMES.findIndex((t) => t.id === s.time) + 1) % TIMES.length].id })
      if (e.code === 'KeyG') set({ sure: !s.sure })
      if (e.code === 'KeyH' && !e.repeat) { const all = house.heights; set({ height: all[(all.findIndex((h) => h.id === s.height) + 1) % all.length].id }) }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [set])
  // A button needs the mouse back
  useEffect(() => { if (plan || photos) document.exitPointerLock?.() }, [plan, photos])

  if (!started) {
    return (
      <main className="start">
        <h1>Bull Royd Avenue</h1>
        <p>Rebuilt from its floor plan, some photos and what we remember, as it was in 1996 or 2000.</p>
        <Heights />
        <button className="go" onClick={() => { hold(); set({ started: true }) }} autoFocus>Walk up to the house</button>
        <dl>
          {touch ? (
            <><dt>Drag</dt><dd>look around</dd><dt>Thumb stick</dt><dd>walk</dd><dt>Tap</dt><dd>doors, chairs, the computer, Kelly</dd></>
          ) : (
            <><dt>Mouse</dt><dd>look around</dd><dt>W A S D</dt><dd>walk, with Shift to hurry</dd><dt>E</dt><dd>doors, chairs, the computer, Kelly</dd><dt>T</dt><dd>change the time of day</dd><dt>H</dt><dd>change the year</dd><dt>M</dt><dd>the plan from above</dd><dt>G</dt><dd>what’s guessed</dd><dt>Esc</dt><dd>get the mouse back</dd></>
          )}
        </dl>
      </main>
    )
  }
  if (at) return null
  const view: View = photos ? 'photos' : plan ? 'plan' : sure ? 'sure' : '3d'
  const name = house.rooms.find((r) => r.id === room)?.name ?? 'Outside'
  return (
    <>
      {!plan && <p className="room" key={name}>{name}</p>}
      {!plan && !touch && <span className={using ? 'dot on' : 'dot'} />}
      {!plan && using && (
        <button className="prompt" key={using.id} onClick={() => interactables.get(using.id)?.onInteract()}>
          {!touch && <kbd>E</kbd>}{using.label}
        </button>
      )}
      {sitting && !plan && !using && <button className="prompt low" onClick={getUp}>{!touch && <kbd>W</kbd>}Get up</button>}
      <nav className="tools" aria-label="View, time and year">
        <Menu label="View" value={view} choices={VIEWS} onChoose={(v) => { setPhotos(v === 'photos'); set({ plan: v === 'plan' ? 'ground' : false, sure: v === 'sure' }) }} />
        <Menu label="Time of day" value={time} choices={TIMES} onChoose={(t) => set({ time: t })} />
        <Menu label="Year, and how tall you are" value={height} choices={HEIGHTS} onChoose={(h) => set({ height: h })} />
      </nav>
      {photos && (
        <div className="panel">
          <p>Stand where each photo was taken.</p>
          <ul className="spots">
            {house.views.map((v) => (
              <li key={v.id}><button onClick={() => {
                const [x, y, z] = v.at
                standAt(x, floorAt(x, z, y - 0.3), z, (v.yaw * Math.PI) / 180, (v.pitch * Math.PI) / 180)
                setPhotos(false); set({ plan: false }); hold()
              }}>{v.name}</button></li>
            ))}
          </ul>
        </div>
      )}
      {sure && !photos && (
        <div className="panel">
          <ul className="key">
            <li><i style={{ background: SURE_COLOUR.plan }} />From the floor plan</li>
            <li><i style={{ background: SURE_COLOUR.photo }} />Measured from a photo</li>
            <li><i style={{ background: SURE_COLOUR.guess }} />A guess</li>
          </ul>
          <dl className="guesses">{guesses.map((g) => <div key={g.id}><dt>{g.name}</dt><dd>{g.note}</dd></div>)}</dl>
        </div>
      )}
      {plan && (
        <div className="floors">
          {house.levels.map((l) => <button key={l.id} aria-pressed={plan === l.id} onClick={() => set({ plan: l.id })}>{l.name}</button>)}
          <button onClick={() => { hold(); set({ plan: false }) }}>Back inside</button>
        </div>
      )}
    </>
  )
}
