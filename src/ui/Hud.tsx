import { useEffect, useState } from 'react'
import { floorAt, standAt } from '../player/walk'
import { useStore } from '../store'
import { house } from '../world/model'
import { SURE_COLOUR } from '../world/House'

const touch = matchMedia('(pointer: coarse)').matches

/** Things to check, straight from the house file: every guess that has a note. */
const guesses = [
  ...house.rooms.filter((r) => r.sure === 'guess').map((r) => ({ id: r.id, name: r.name, note: r.note ?? 'Height guessed from the stairs above it.' })),
  ...[...house.openings, ...house.blocks].filter((b) => b.sure === 'guess' && b.note).map((b) => ({ id: b.id, name: NAMES(b.id), note: b.note! })),
]
function NAMES(id: string) {
  return ({ 'pantry-door': 'The cupboard’s door', 'stairs-over-kitchen': 'Kitchen ceiling', 'hall-panel': 'Panel in the hall', 'side-step': 'Side door step' } as Record<string, string>)[id] ?? id
}

export function Hud() {
  const { started, plan, sure, room, set } = useStore()
  const [photos, setPhotos] = useState(false)

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const s = useStore.getState()
      if (!s.started) { if (e.code === 'Enter') set({ started: true }); return }
      if (e.code === 'KeyM') set({ plan: s.plan ? false : 'ground' })
      if (e.code === 'KeyG') set({ sure: !s.sure })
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
        <p>The bare house, measured from its floor plan and photos. No furniture or decor yet.</p>
        <button className="go" onClick={() => set({ started: true })} autoFocus>Walk up to the house</button>
        <dl>
          {touch ? (
            <><dt>Drag</dt><dd>look around</dd><dt>Thumb stick</dt><dd>walk</dd></>
          ) : (
            <><dt>Mouse</dt><dd>look around</dd><dt>W A S D</dt><dd>walk, with Shift to hurry</dd><dt>M</dt><dd>the plan from above</dd><dt>G</dt><dd>what’s guessed</dd><dt>Esc</dt><dd>get the mouse back</dd></>
          )}
        </dl>
      </main>
    )
  }
  const name = house.rooms.find((r) => r.id === room)?.name ?? 'Outside'
  return (
    <>
      {!plan && <p className="room" key={name}>{name}</p>}
      {!plan && !touch && <span className="dot" />}
      <nav className="tools" aria-label="Views">
        <button aria-pressed={!!plan} onClick={() => { setPhotos(false); set({ plan: plan ? false : 'ground' }) }}>Plan</button>
        <button aria-pressed={sure} onClick={() => { setPhotos(false); set({ sure: !sure }) }}>What’s guessed</button>
        <button aria-pressed={photos} aria-expanded={photos} onClick={() => setPhotos(!photos)}>Photo spots</button>
      </nav>
      {photos && (
        <div className="panel">
          <p>Stand where each photo was taken.</p>
          <ul className="spots">
            {house.views.map((v) => (
              <li key={v.id}><button onClick={() => {
                const [x, y, z] = v.at
                standAt(x, floorAt(x, z, y - 0.3), z, (v.yaw * Math.PI) / 180, (v.pitch * Math.PI) / 180)
                setPhotos(false); set({ plan: false })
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
          <button onClick={() => set({ plan: false })}>Back inside</button>
        </div>
      )}
    </>
  )
}
