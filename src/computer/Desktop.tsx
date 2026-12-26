import { useEffect, useRef, useState, type ReactNode } from 'react'
import { clockTime, timeCalled } from '../home/times'
import { useStore } from '../store'
import clouds from './clouds.webp?inline'
import './computer.css'
import { Minesweeper } from './Minesweeper'
import { Solitaire } from './Solitaire'

/** The size the monitor thinks it is. */
export const SCREEN = { w: 640, h: 530 }
type App = 'mines' | 'cards' | 'computer' | 'bin'
const APPS: Record<App, { name: string; at: [number, number]; icon: ReactNode; wide?: number }> = {
  computer: { name: 'My Computer', at: [90, 70], wide: 300, icon: <><rect x="4" y="5" width="21" height="16" fill="#c9c5b6" stroke="#444" /><rect x="7" y="8" width="15" height="10" fill="#2f86c0" /><path d="M3 24h23l2 4H1z" fill="#dedac9" stroke="#444" /><rect x="22" y="10" width="8" height="16" fill="#d5d1c1" stroke="#444" /><path d="M24 13h4M24 15h4" stroke="#555" /></> },
  bin: { name: 'Recycle Bin', at: [120, 100], wide: 300, icon: <><path d="M7 9h18l-2 20H9z" fill="#d8e2e2" stroke="#4b5a5a" /><path d="M5 6h22v3H5zM12 4h8v2h-8z" fill="#c4d0d0" stroke="#4b5a5a" /><path d="M12 13l1 13M16 13v13M20 13l-1 13" stroke="#7c9090" /></> },
  mines: { name: 'Minesweeper', at: [150, 60], icon: <><rect x="2" y="2" width="28" height="28" fill="#c0c0c0" stroke="#555" /><path d="M16 5v22M5 16h22M8 8l16 16M24 8 8 24" stroke="#000" strokeWidth="2" /><circle cx="16" cy="16" r="8" /><rect x="11" y="11" width="4" height="4" fill="#fff" /></> },
  cards: { name: 'Solitaire', at: [22, 6], icon: <><rect x="3" y="7" width="15" height="21" rx="2" fill="#2b4ea8" stroke="#111" transform="rotate(-10 10 17)" /><rect x="12" y="4" width="16" height="23" rx="2" fill="#fff" stroke="#111" transform="rotate(7 20 15)" /><path d="M20 10c4 4 5 5 3 7-1 1-2 1-3 0-1 1-2 1-3 0-2-2-1-3 3-7zm-1 7h2l1 4h-4z" fill="#111" /></> },
}
const Icon = ({ app }: { app: App }) => <svg viewBox="0 0 32 32">{APPS[app].icon}</svg>
interface Win { app: App; x: number; y: number; down: boolean }

/** What's on the monitor: a desktop of about 1998, two games, and nothing that could need reinstalling. */
export function Desktop({ scale, onLeave }: { scale: number; onLeave: () => void }) {
  const [wins, setWins] = useState<Win[]>([]), [picked, setPicked] = useState<App | null>(null), [start, setStart] = useState(false), time = useStore((s) => s.time)
  const open = (app: App) => { setStart(false); setPicked(null); setWins((w) => [...w.filter((q) => q.app !== app), { ...(w.find((q) => q.app === app) ?? { app, x: APPS[app].at[0], y: APPS[app].at[1] }), down: false }]) }
  const change = (app: App, how: Partial<Win>) => setWins((w) => w.map((q) => (q.app === app ? { ...q, ...how } : q)))
  const front = [...wins].reverse().find((w) => !w.down)?.app, now = clockTime(timeCalled(time))
  return (
    <div className="desktop" style={{ backgroundImage: `url(${clouds})`, width: SCREEN.w, height: SCREEN.h }} onPointerDown={(e) => { if (e.target === e.currentTarget) { setPicked(null); setStart(false) } }} onContextMenu={(e) => e.preventDefault()}>
      <ul className="icons">{(Object.keys(APPS) as App[]).map((a) => (
        <li key={a}><button className={picked === a ? 'on' : ''} onClick={(e) => { setStart(false); if ((e.nativeEvent as PointerEvent).pointerType === 'touch') open(a); else setPicked(a) }} onDoubleClick={() => open(a)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); open(a) } }}><Icon app={a} /><span>{APPS[a].name}</span></button></li>
      ))}</ul>
      {[...wins].map((w, z) => (
        <Pane key={w.app} win={w} z={z} front={w.app === front} scale={scale} onMove={(x, y) => change(w.app, { x, y })} onFront={() => { if (front !== w.app) open(w.app) }} onDown={() => change(w.app, { down: true })} onClose={() => setWins((q) => q.filter((v) => v.app !== w.app))}>
          {w.app === 'mines' ? <Minesweeper /> : w.app === 'cards' ? <Solitaire scale={scale} /> : <p className="empty">{w.app === 'bin' ? 'The Recycle Bin is empty.' : 'There’s only a card game and some mines on this one.'}</p>}
        </Pane>
      ))}
      {start && <div className="startmenu" role="menu"><b>1998</b><div>{(['mines', 'cards'] as App[]).map((a) => <button role="menuitem" key={a} onClick={() => open(a)}><Icon app={a} />{APPS[a].name}</button>)}<hr /><button role="menuitem" onClick={onLeave}><svg viewBox="0 0 32 32"><circle cx="16" cy="17" r="11" fill="#c33" stroke="#600" /><path d="M16 9v8" stroke="#fff" strokeWidth="3" /></svg>Shut Down…</button></div></div>}
      <footer className="taskbar">
        <button className={`startbutton ${start ? 'on' : ''}`} aria-haspopup="menu" aria-expanded={start} onClick={() => setStart(!start)}><svg viewBox="0 0 16 16"><path d="M1 8 8 2l7 6-1.500 1.500V14h-11V9.500z" fill="#c8452e" stroke="#400" /><rect x="6.500" y="9" width="3" height="5" fill="#ffe9a8" /></svg>Start</button>
        <div className="tasks">{(Object.keys(APPS) as App[]).map((a) => wins.find((w) => w.app === a)).filter((w): w is Win => !!w).map((w) => <button key={w.app} className={w.app === front ? 'on' : ''} onClick={() => (w.app === front ? change(w.app, { down: true }) : open(w.app))}><Icon app={w.app} />{APPS[w.app].name}</button>)}</div>
        <time>{Math.floor(now / 60)}:{String(now % 60).padStart(2, '0')}</time>
      </footer>
    </div>
  )
}

function Pane({ win, z, front, scale, children, onMove, onFront, onDown, onClose }: { win: Win; z: number; front: boolean; scale: number; children: ReactNode; onMove: (x: number, y: number) => void; onFront: () => void; onDown: () => void; onClose: () => void }) {
  const from = useRef<{ x: number; y: number; wx: number; wy: number } | null>(null), box = useRef<HTMLDivElement>(null)
  useEffect(() => { // nothing opens off the edge of the screen
    const b = box.current; if (b) onMove(Math.max(0, Math.min(win.x, SCREEN.w - b.offsetWidth)), Math.max(0, Math.min(win.y, SCREEN.h - 28 - b.offsetHeight)))
  }, []) // eslint-disable-line
  return (
    <section ref={box} className={`pane ${front ? 'front' : ''}`} style={{ left: win.x, top: win.y, zIndex: z + 1, display: win.down ? 'none' : undefined, width: APPS[win.app].wide }} onPointerDownCapture={onFront} aria-label={APPS[win.app].name}>
      <header onPointerDown={(e) => { if ((e.target as HTMLElement).closest('button')) return; e.currentTarget.setPointerCapture(e.pointerId); from.current = { x: e.clientX, y: e.clientY, wx: win.x, wy: win.y } }}
        onPointerMove={(e) => { const f = from.current; if (f) onMove(Math.max(-200, Math.min(SCREEN.w - 60, f.wx + (e.clientX - f.x) / scale)), Math.max(0, Math.min(SCREEN.h - 50, f.wy + (e.clientY - f.y) / scale))) }} onPointerUp={() => { from.current = null }}>
        <Icon app={win.app} /><h2>{APPS[win.app].name}</h2><button aria-label="Minimise" onClick={onDown}><i className="min" /></button><button aria-label="Close" onClick={onClose}>×</button>
      </header>
      {children}
    </section>
  )
}
