import { useEffect, useRef, useState } from 'react'

const LEVELS = { Beginner: [9, 9, 10], Intermediate: [16, 16, 40], Expert: [30, 16, 99] } as const
type Level = keyof typeof LEVELS
interface Cell { mine: boolean; near: number; open: boolean; mark: 0 | 1 | 2 }
const INK = ['', '#0000f0', '#007800', '#e00000', '#000078', '#780000', '#007878', '#000', '#777']
const blank = (w: number, h: number): Cell[] => Array.from({ length: w * h }, () => ({ mine: false, near: 0, open: false, mark: 0 }))

export function Minesweeper() {
  const [level, setLevel] = useState<Level>('Beginner'), [w, h, mines] = LEVELS[level]
  const [cells, setCells] = useState(() => blank(9, 9)), [state, setState] = useState<'new' | 'on' | 'won' | 'lost'>('new'), [time, setTime] = useState(0), [boom, setBoom] = useState(-1), [held, setHeld] = useState(-1), [menu, setMenu] = useState(false)
  const press = useRef<{ i: number; t: number; done: boolean; timer: number } | null>(null)
  const again = (l: Level = level) => { setLevel(l); setCells(blank(LEVELS[l][0], LEVELS[l][1])); setState('new'); setTime(0); setBoom(-1); setMenu(false) }
  useEffect(() => { if (state !== 'on') return; const t = setInterval(() => setTime((v) => Math.min(999, v + 1)), 1000); return () => clearInterval(t) }, [state])
  const round = (i: number) => { const x = i % w, y = Math.floor(i / w), out: number[] = []; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if ((a || b) && x + a >= 0 && x + a < w && y + b >= 0 && y + b < h) out.push(i + a + b * w); return out }

  const open = (from: number[], all: Cell[], first = false) => {
    let g = all.map((c) => ({ ...c }))
    if (first) { // never a mine under the first click, nor beside it
      const safe = new Set([from[0], ...round(from[0])]), free = g.map((_, i) => i).filter((i) => !safe.has(i)); for (let k = 0; k < mines; k++) g[free.splice(Math.floor(Math.random() * free.length), 1)[0]].mine = true
      g = g.map((c, i) => ({ ...c, near: round(i).filter((n) => g[n].mine).length })); setState('on')
    }
    const todo = [...from]; let hit = -1
    while (todo.length) { const i = todo.pop()!, c = g[i]; if (c.open || c.mark === 1) continue; c.open = true; if (c.mine) { hit = i; continue } if (!c.near) todo.push(...round(i)) }
    if (hit >= 0) { g.forEach((c) => { if (c.mine && c.mark !== 1) c.open = true }); setBoom(hit); setState('lost') } else if (g.every((c) => c.mine || c.open)) { g.forEach((c) => { if (c.mine) c.mark = 1 }); setState('won') }
    setCells(g)
  }
  const mark = (i: number) => { if (state === 'won' || state === 'lost' || cells[i].open) return; setCells(cells.map((c, k) => (k === i ? { ...c, mark: ((c.mark + 1) % 3) as Cell['mark'] } : c))) }
  const click = (i: number) => {
    if (state === 'won' || state === 'lost') return
    const c = cells[i]
    if (!c.open) { if (c.mark !== 1) open([i], cells, state === 'new'); return }
    // On a number with all its flags down, open the rest round it
    if (c.near && round(i).filter((n) => cells[n].mark === 1).length === c.near) open(round(i).filter((n) => !cells[n].open), cells)
  }
  const flags = cells.filter((c) => c.mark === 1).length
  return (
    <div className="mines">
      <div className="menubar"><button className={menu ? 'on' : ''} onClick={() => setMenu(!menu)}>Game</button>
        {menu && <div className="drop" role="menu"><button role="menuitem" onClick={() => again()}>New</button><hr />{(Object.keys(LEVELS) as Level[]).map((l) => <button role="menuitemradio" aria-checked={l === level} key={l} onClick={() => again(l)}>{l === level ? '✓' : ''}<span>{l}</span></button>)}</div>}
      </div>
      <div className="mines-box">
        <div className="mines-top"><Digits n={mines - flags} /><button className="face" aria-label="New game" onClick={() => again()}><Face mood={state === 'lost' ? 'lost' : state === 'won' ? 'won' : held >= 0 ? 'oh' : 'ok'} /></button><Digits n={time} /></div>
        <div className="mines-grid" style={{ gridTemplateColumns: `repeat(${w}, 16px)` }} onContextMenu={(e) => e.preventDefault()} onPointerLeave={() => setHeld(-1)}>
          {cells.map((c, i) => (
            <div key={i} className={`cell ${c.open || (held === i && !c.mark && state !== 'lost' && state !== 'won') ? 'open' : ''} ${boom === i ? 'boom' : ''}`} style={{ color: INK[c.near] }}
              aria-label={c.open ? (c.mine ? 'mine' : `${c.near}`) : c.mark === 1 ? 'flag' : 'closed'}
              onPointerDown={(e) => { if (e.button === 2) { mark(i); return } if (e.button) return; const p = { i, t: Date.now(), done: false, timer: 0 }; if (e.pointerType !== 'mouse') p.timer = window.setTimeout(() => { p.done = true; mark(i); setHeld(-1) }, 380); press.current = p; setHeld(i) }}
              onPointerEnter={(e) => { if (e.buttons === 1 && press.current) { press.current.i = i; setHeld(i) } }}
              onPointerUp={(e) => { if (e.button) return; const p = press.current; press.current = null; setHeld(-1); if (!p) return; clearTimeout(p.timer); if (!p.done) click(i) }}>
              {c.open ? (c.mine ? <Mine /> : c.near || '') : state === 'lost' && c.mark === 1 && !c.mine ? <><Mine /><i className="wrong" /></> : c.mark === 1 ? <Flag /> : c.mark === 2 ? '?' : ''}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
const Flag = () => <svg viewBox="0 0 16 16"><path d="M8.5 3v9M5 12.5h7M6 11.5h5" stroke="#000" strokeWidth="1.2" /><path d="M8.6 3 3.6 5.6 8.6 8.2z" fill="#e00000" /></svg>
const Mine = () => <svg viewBox="0 0 16 16"><path d="M8 1.6v12.8M1.6 8h12.8M3.6 3.6l8.8 8.8M12.4 3.6l-8.8 8.8" stroke="#000" strokeWidth="1.1" /><circle cx="8" cy="8" r="4.2" /><rect x="5.8" y="5.8" width="2" height="2" fill="#fff" /></svg>
const Face = ({ mood }: { mood: 'ok' | 'oh' | 'won' | 'lost' }) => (
  <svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.4" fill="#ffe030" stroke="#000" />
    {mood === 'won' ? <path d="M3 7h14M5 7.2h4v2.4H5.6zM11 7.2h4l-.6 2.4H11z" fill="#000" stroke="#000" /> : mood === 'lost' ? <path d="m5.6 6.2 2.8 2.8m0-2.8L5.6 9m6-2.8L14.400 9m0-2.8L11.600 9" stroke="#000" strokeWidth="1.2" /> : <><circle cx="7" cy="7.800" r="1.200" /><circle cx="13" cy="7.800" r="1.200" /></>}
    {mood === 'oh' ? <circle cx="10" cy="13" r="2" fill="none" stroke="#000" strokeWidth="1.200" /> : <path d={mood === 'lost' ? 'M6.400 14.400q3.600-3.200 7.200 0' : 'M6 12q4 4 8 0'} fill="none" stroke="#000" strokeWidth="1.200" />}</svg>
)
/** Three red figures, made of bars. */
const BARS = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg']
const SEG: Record<string, string> = { a: 'M2 1h7L7.500 3h-4z', b: 'M10 2v7L8 8V4z', c: 'M10 11v7l-2-2v-4z', d: 'M2 19h7l-1.500-2h-4z', e: 'M1 11v7l2-2v-4z', f: 'M1 2v7l2-1V4z', g: 'M2.500 10 4 9h3l1.500 1L7 11H4z' }
function Digits({ n }: { n: number }) {
  const t = n < 0 ? `-${String(Math.min(99, -n)).padStart(2, '0')}` : String(Math.min(999, n)).padStart(3, '0')
  return <span className="digits" aria-label={String(n)}>{[...t].map((d, i) => <svg key={i} viewBox="0 0 11 20">{Object.entries(SEG).map(([k, p]) => <path key={k} d={p} fill={(d === '-' ? k === 'g' : BARS[+d].includes(k)) ? '#ff1a10' : '#4a0000'} />)}</svg>)}</span>
}
