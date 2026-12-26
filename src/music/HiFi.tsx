import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import { BoxGeometry } from 'three'
import { Interactable } from '../interactions/Interactable'
import { hold } from '../player/mouse'
import { roomAt, walk } from '../player/walk'
import { useStore } from '../store'
import { house } from '../world/model'
import { back, connect, disconnect, hearFrom, next, place, play, RETURN, setClientId, stop, toggle, turnKnob, useMusic } from './spotify'
import './hifi.css'

const it = house.things.find((t) => t.kind === 'hi-fi')
const leave = () => { useStore.getState().set({ at: null }); hold() }
const use = () => { walk.keys.clear(); document.exitPointerLock?.(); useStore.getState().set({ at: 'hifi' }) }

/** In the room: something to press E on. It gets quieter as you walk away, and quieter still through a wall. */
export function HiFi() {
  const box = useMemo(() => new BoxGeometry(0.5, 0.62, 0.5), []), t = useRef(0)
  useFrame((_, dt) => {
    if (!it || (t.current += dt) < 0.2) return
    t.current = 0
    const near = roomAt()?.id ?? '', far = Math.hypot(walk.x - it.at[0], walk.z - it.at[1], walk.eye - it.y - 0.5), room = house.music.near.includes(near) ? 1 : walk.y > 1.9 ? 0.22 : near ? 0.4 : 0.12
    hearFrom((room / (1 + (far / 3.4) ** 2)) * 1.05)
  })
  if (!it) return null
  return <Interactable id="hi-fi" label={() => 'Listen to something'} onInteract={use} assist={14} reach={2.4}><mesh geometry={box} visible={false} position={[it.at[0] - 0.04, it.y + 0.28, it.at[1]]} rotation-y={(it.yaw * Math.PI) / 180} /></Interactable>
}

const clock = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`
/** Its front panel, up close. The buttons and the look are ours; the music's from your Spotify. */
export function HiFiPanel() {
  const on = useStore((s) => s.at === 'hifi'), m = useMusic(), [now, setNow] = useState(0)
  useEffect(() => { if (!on) return; const key = (e: KeyboardEvent) => { if (e.key === 'Escape') leave() }; window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key) }, [on])
  useEffect(() => { if (!m.playing) return; const t = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(t) }, [m.playing])
  if (!on) return <Playing />
  const at = m.track ? Math.min(m.track.long, m.at + (m.playing ? Math.max(0, (now || Date.now()) - m.since) : 0)) : 0, ready = m.state === 'ready'
  return (
    <div className="hifi-shade" onPointerDown={(e) => { if (e.target === e.currentTarget) leave() }}>
      <section className="hifi" role="dialog" aria-label="The hi-fi">
        <div className="display" aria-live="polite">
          {m.track?.art && <a href={m.track.link} target="_blank" rel="noreferrer" aria-label={`${m.track.album} on Spotify`}><img src={m.track.art} alt="" /></a>}
          <div className="lines">
            <strong>{m.track ? m.track.title : m.state === 'connecting' ? 'CONNECTING…' : ready ? (m.disc ? 'LOADING…' : 'NO DISC') : 'STANDBY'}</strong>
            <span>{m.track ? m.track.artist : ready ? 'Pick a CD' : 'Not connected'}</span>
            {m.track && <a href={m.track.link} target="_blank" rel="noreferrer">Playing from Spotify</a>}
          </div>
          <div className="counter"><b>{clock(at)}</b><Bars on={m.playing} /></div>
        </div>
        <div className="controls">
          <button onClick={back} disabled={!m.track} aria-label="Previous track"><svg viewBox="0 0 24 24"><path d="M5 5h2.600v14H5zM20 5v14L9 12z" /></svg></button>
          <button className="big" onClick={toggle} disabled={!m.track} aria-label={m.playing ? 'Pause' : 'Play'}><svg viewBox="0 0 24 24">{m.playing ? <path d="M6 5h4.200v14H6zM13.800 5H18v14h-4.200z" /> : <path d="M7 4.500v15L20 12z" />}</svg></button>
          <button onClick={stop} disabled={!m.track} aria-label="Stop"><svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z" /></svg></button>
          <button onClick={next} disabled={!m.track} aria-label="Next track"><svg viewBox="0 0 24 24"><path d="M16.400 5H19v14h-2.600zM4 5l11 7-11 7z" /></svg></button>
          <Knob value={m.volume} onTurn={turnKnob} />
        </div>
        {m.problem && <p className="problem" role="alert">{m.problem}</p>}
        {ready ? (
          <ul className="discs">{house.music.discs.map((d) => <li key={d.id}><button className={m.disc === d.id ? 'in' : ''} aria-pressed={m.disc === d.id} onClick={() => void play(d.id, d.uri)}><i style={{ background: d.colour }}><b /></i><span>{d.name}<small>{d.by}</small></span></button></li>)}</ul>
        ) : <Setup />}
        <footer>{ready && <button className="quiet" onClick={disconnect}>Disconnect Spotify</button>}<button className="quiet" onClick={leave}><kbd>Esc</kbd>Walk away{m.playing ? ' and leave it on' : ''}</button></footer>
      </section>
    </div>
  )
}

/** Getting it going the first time. */
function Setup() {
  const { clientId, state } = useMusic(), [id, setId] = useState(clientId), [edit, setEdit] = useState(!clientId), [copied, setCopied] = useState(false)
  if (place === 'no') return <p className="setup">The hi-fi only works in the house on your own computer. Spotify won’t play inside another page.</p>
  if (place === 'localhost') return <div className="setup"><p>Spotify won’t work with an address that says “localhost”. This is the same house at an address it accepts:</p><a className="go" href={location.href.replace('//localhost', '//127.0.0.1')}>Open 127.0.0.1 instead</a></div>
  if (!edit) return <div className="setup"><button className="go" disabled={state === 'connecting'} onClick={() => void connect()}>{state === 'connecting' ? 'Waiting for Spotify…' : 'Connect Spotify'}</button><button className="quiet" onClick={() => setEdit(true)}>Change the Client ID</button></div>
  return (
    <form className="setup" onSubmit={(e) => { e.preventDefault(); setClientId(id); setEdit(false) }}>
      <p>You only do this once. You need Spotify Premium.</p>
      <ol>
        <li>Open the <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noreferrer">Spotify dashboard</a> and choose “Create app”. Any name will do.</li>
        <li>For the Redirect URI, paste this: <button type="button" className="copy" onClick={() => { void navigator.clipboard?.writeText(RETURN); setCopied(true) }}><code>{RETURN}</code>{copied ? 'Copied' : 'Copy'}</button></li>
        <li>Tick “Web API” and “Web Playback SDK”, and save.</li>
        <li>Copy its Client ID (not the secret) into here:</li>
      </ol>
      <label>Client ID<input value={id} onChange={(e) => setId(e.target.value)} spellCheck={false} autoComplete="off" /></label>
      <button className="go" disabled={!/^[0-9a-f]{32}$/i.test(id.trim())}>Save</button>
    </form>
  )
}
/** Walking about with it on: what's playing, small, in the corner. */
function Playing() {
  const { track, playing } = useMusic(), started = useStore((s) => s.started && !s.at)
  if (!track || !playing || !started) return null
  return <a className="playing" href={track.link} target="_blank" rel="noreferrer">{track.art && <img src={track.art} alt="" />}<span><b>{track.title}</b>{track.artist}<small>Playing from Spotify</small></span></a>
}
const Bars = ({ on }: { on: boolean }) => <span className={`bars ${on ? 'on' : ''}`} aria-hidden>{Array.from({ length: 9 }, (_, i) => <i key={i} style={{ animationDelay: `${-((i * 7) % 5) * 0.17}s`, animationDuration: `${0.7 + ((i * 3) % 4) * 0.16}s` }} />)}</span>
function Knob({ value, onTurn }: { value: number; onTurn: (v: number) => void }) {
  return <label className="knob"><span style={{ transform: `rotate(${-135 + value * 270}deg)` }} /><input type="range" min={0} max={1} step={0.02} value={value} onChange={(e) => onTurn(+e.target.value)} aria-label="Volume" /><small>Volume</small></label>
}
