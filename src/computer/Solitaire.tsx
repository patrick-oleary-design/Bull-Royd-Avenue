import { useEffect, useRef, useState } from 'react'

/** Klondike, the way everybody played it when they should have been doing something else. */
interface Card { id: number; suit: number; rank: number; up: boolean }
interface Table { stock: Card[]; waste: Card[]; homes: Card[][]; rows: Card[][] }
type Where = { pile: 'waste' | 'home' | 'row'; n: number; at: number }
const SUITS = ['♠', '♥', '♣', '♦'], RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], red = (c: Card) => c.suit % 2 === 1
const W = 71, H = 96, GAP = 11, DOWN = 5, UP = 16

function deal(): Table {
  const d: Card[] = Array.from({ length: 52 }, (_, i) => ({ id: i, suit: Math.floor(i / 13), rank: i % 13, up: false }))
  for (let i = 51; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]] }
  const rows = Array.from({ length: 7 }, (_, n) => d.splice(0, n + 1).map((c, i): Card => ({ ...c, up: i === n })))
  return { stock: d, waste: [], homes: [[], [], [], []], rows }
}
const copy = (t: Table): Table => ({ stock: [...t.stock], waste: [...t.waste], homes: t.homes.map((p) => [...p]), rows: t.rows.map((p) => [...p]) })
const pile = (t: Table, w: Where) => (w.pile === 'waste' ? t.waste : w.pile === 'home' ? t.homes[w.n] : t.rows[w.n])
const fits = (t: Table, c: Card, many: number, to: Where) => {
  const p = pile(t, to), top = p[p.length - 1]
  if (to.pile === 'home') return many === 1 && (top ? top.suit === c.suit && top.rank === c.rank - 1 : c.rank === 0)
  return to.pile === 'row' && (top ? top.up && red(top) !== red(c) && top.rank === c.rank + 1 : c.rank === 12)
}

export function Solitaire({ scale }: { scale: number }) {
  const [t, setT] = useState(deal), [was, setWas] = useState<Table[]>([]), [three, setThree] = useState(false), [menu, setMenu] = useState(false)
  const [drag, setDrag] = useState<{ from: Where; cards: Card[]; x: number; y: number; dx: number; dy: number } | null>(null), [time, setTime] = useState(0), [begun, setBegun] = useState(false)
  const felt = useRef<HTMLDivElement>(null), won = t.homes.every((h) => h.length === 13)
  useEffect(() => { if (!begun || won) return; const i = setInterval(() => setTime((v) => v + 1), 1000); return () => clearInterval(i) }, [begun, won])
  const again = (n = three) => { setT(deal()); setWas([]); setThree(n); setMenu(false); setTime(0); setBegun(false) }
  const play = (next: Table) => { setWas([...was.slice(-60), t]); setT(next); setBegun(true) }
  const spot = (e: { clientX: number; clientY: number }) => { const r = felt.current!.getBoundingClientRect(); return { x: (e.clientX - r.left) / scale, y: (e.clientY - r.top) / scale } }
  const X = (n: number) => GAP + n * (W + GAP)
  const rowY = (row: Card[], i: number) => { let y = 0; const room = 194, need = row.slice(0, -1).reduce((s, c) => s + (c.up ? UP : DOWN), 0), k = need > room ? room / need : 1; for (let j = 0; j < i; j++) y += (row[j].up ? UP : DOWN) * k; return y }

  const turn = () => {
    const n = copy(t)
    if (!n.stock.length) { if (!n.waste.length) return; n.stock = n.waste.reverse().map((c) => ({ ...c, up: false })); n.waste = [] } else for (let i = 0; i < (three ? 3 : 1) && n.stock.length; i++) n.waste.push({ ...n.stock.pop()!, up: true })
    play(n)
  }
  const move = (from: Where, to: Where) => {
    const n = copy(t), p = pile(n, from), cards = p.slice(from.at)
    if (!cards.length || !fits(n, cards[0], cards.length, to)) return false
    p.splice(from.at); pile(n, to).push(...cards)
    const top = p[p.length - 1]; if (from.pile === 'row' && top && !top.up) p[p.length - 1] = { ...top, up: true }
    play(n); return true
  }
  const home = (from: Where) => { const p = pile(t, from); if (from.at !== p.length - 1) return; for (let i = 0; i < 4; i++) if (move(from, { pile: 'home', n: i, at: 0 })) return }
  const lift = (e: React.PointerEvent, from: Where) => {
    const cards = pile(t, from).slice(from.at); if (e.button || !cards[0]?.up) return
    const p = spot(e), x = from.pile === 'waste' ? wasteX(t.waste.length - 1) : from.pile === 'home' ? X(3 + from.n) : X(from.n), y = from.pile === 'row' ? 8 + H + 14 + rowY(t.rows[from.n], from.at) : 8
    felt.current!.setPointerCapture(e.pointerId); setDrag({ from, cards, x, y, dx: p.x - x, dy: p.y - y })
  }
  const shift = (e: React.PointerEvent) => { if (!drag) return; const p = spot(e); setDrag({ ...drag, x: p.x - drag.dx, y: p.y - drag.dy }) }
  const drop = () => {
    if (!drag) return
    const cx = drag.x + W / 2, cy = drag.y + 20; let best: Where | null = null, near = W * 0.8
    const c = drag.cards[0]
    for (let i = 0; i < 4; i++) if (cy < 8 + H + 10 && Math.abs(X(3 + i) + W / 2 - cx) < near && fits(t, c, drag.cards.length, { pile: 'home', n: i, at: 0 })) { near = Math.abs(X(3 + i) + W / 2 - cx); best = { pile: 'home', n: i, at: 0 } }
    if (!best) for (let i = 0; i < 7; i++) if (cy > 8 + H - 30 && Math.abs(X(i) + W / 2 - cx) < near && fits(t, c, drag.cards.length, { pile: 'row', n: i, at: 0 })) { near = Math.abs(X(i) + W / 2 - cx); best = { pile: 'row', n: i, at: 0 } }
    if (best) move(drag.from, best)
    setDrag(null)
  }
  const wasteX = (i: number) => X(1) + (three ? Math.max(0, i - Math.max(0, t.waste.length - 3)) * 14 : 0)
  const gone = (w: Where, i: number) => drag && drag.from.pile === w.pile && drag.from.n === w.n && i >= drag.from.at
  return (
    <div className="cards">
      <div className="menubar"><button className={menu ? 'on' : ''} onClick={() => setMenu(!menu)}>Game</button><button disabled={!was.length || won} onClick={() => { setT(was[was.length - 1]); setWas(was.slice(0, -1)) }}>Undo</button>
        {menu && <div className="drop" role="menu"><button role="menuitem" onClick={() => again()}>Deal again</button><hr /><button role="menuitemradio" aria-checked={!three} onClick={() => again(false)}>{three ? '' : '✓'}<span>Draw one</span></button><button role="menuitemradio" aria-checked={three} onClick={() => again(true)}>{three ? '✓' : ''}<span>Draw three</span></button></div>}
      </div>
      <div ref={felt} className="felt" onPointerMove={shift} onPointerUp={drop} onPointerCancel={() => setDrag(null)}>
        <button className={`slot stock ${t.stock.length ? 'full' : ''}`} style={{ left: X(0), top: 8 }} aria-label={t.stock.length ? 'Turn a card' : 'Turn the pack over'} onClick={turn}>{t.stock.length ? <i className="back" /> : <b>○</b>}</button>
        {t.waste.map((c, i) => (i >= t.waste.length - 4 && !gone({ pile: 'waste', n: 0, at: 0 }, i)) && <Face key={c.id} c={c} x={wasteX(i)} y={8} onDown={i === t.waste.length - 1 ? (e) => lift(e, { pile: 'waste', n: 0, at: i }) : undefined} onTwice={i === t.waste.length - 1 ? () => home({ pile: 'waste', n: 0, at: i }) : undefined} />)}
        {t.homes.map((h, n) => <span key={n}><i className="slot" style={{ left: X(3 + n), top: 8 }} />{h.map((c, i) => i >= h.length - 2 && !gone({ pile: 'home', n, at: 0 }, i) && <Face key={c.id} c={c} x={X(3 + n)} y={8} onDown={i === h.length - 1 ? (e) => lift(e, { pile: 'home', n, at: i }) : undefined} />)}</span>)}
        {t.rows.map((r, n) => <span key={n}><i className="slot faint" style={{ left: X(n), top: 8 + H + 14 }} />{r.map((c, i) => !gone({ pile: 'row', n, at: 0 }, i) && <Face key={c.id} c={c} x={X(n)} y={8 + H + 14 + rowY(r, i)} onDown={c.up ? (e) => lift(e, { pile: 'row', n, at: i }) : undefined} onTwice={() => home({ pile: 'row', n, at: i })} />)}</span>)}
        {drag?.cards.map((c, i) => <Face key={c.id} c={c} x={drag.x} y={drag.y + i * UP} up />)}
        {won && <Bounce homes={t.homes} x={X} onDone={() => again()} />}
      </div>
      <div className="status"><span>{won ? 'You won! Click to deal again.' : ''}</span><span>Time: {time}</span></div>
    </div>
  )
}
function Face({ c, x, y, onDown, onTwice, up }: { c: Card; x: number; y: number; onDown?: (e: React.PointerEvent) => void; onTwice?: () => void; up?: boolean }) {
  if (!c.up) return <i className="card back" style={{ left: x, top: y }} />
  const s = SUITS[c.suit], r = RANKS[c.rank]
  return (
    <div className={`card ${red(c) ? 'red' : ''}`} style={{ left: x, top: y, zIndex: up ? 9 : undefined }} onPointerDown={onDown} onDoubleClick={onTwice} aria-label={`${r} of ${['spades', 'hearts', 'clubs', 'diamonds'][c.suit]}`}>
      <span>{r}<br />{s}</span>{c.rank > 9 ? <em><b>{r}</b>{s}</em> : <Pips n={c.rank + 1} s={s} />}<span>{r}<br />{s}</span>
    </div>
  )
}
/** Where the pips go: [column, height], columns 0 1 2, height 0 (top) to 1. */
const PIPS: [number, number][][] = [[[1, 0.5]], [[1, 0], [1, 1]], [[1, 0], [1, 0.5], [1, 1]], [[0, 0], [2, 0], [0, 1], [2, 1]], [[0, 0], [2, 0], [1, 0.5], [0, 1], [2, 1]], [[0, 0], [2, 0], [0, 0.5], [2, 0.5], [0, 1], [2, 1]], [[0, 0], [2, 0], [1, 0.25], [0, 0.5], [2, 0.5], [0, 1], [2, 1]], [[0, 0], [2, 0], [1, 0.25], [0, 0.5], [2, 0.5], [1, 0.75], [0, 1], [2, 1]], [[0, 0], [2, 0], [0, 0.33], [2, 0.33], [1, 0.5], [0, 0.67], [2, 0.67], [0, 1], [2, 1]], [[0, 0], [2, 0], [1, 0.17], [0, 0.33], [2, 0.33], [0, 0.67], [2, 0.67], [1, 0.83], [0, 1], [2, 1]]]
const Pips = ({ n, s }: { n: number; s: string }) => <>{PIPS[n - 1].map(([a, b], i) => <i key={i} className={`pip ${n === 1 ? 'ace' : ''}`} style={{ left: 22 + a * 13.5, top: 17 + b * 62, transform: `translate(-50%, -50%)${b > 0.5 ? ' rotate(180deg)' : ''}` }}>{s}</i>)}</>

/** You've won: every card bounces off the table and leaves itself behind. */
function Bounce({ homes, x, onDone }: { homes: Card[][]; x: (n: number) => number; onDone: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!, g = c.getContext('2d')!, order = Array.from({ length: 52 }, (_, i) => ({ c: homes[i % 4][12 - Math.floor(i / 4)], n: i % 4 })); let id = 0, k = 0
    const fresh = () => { const o = order[k++]; return o && { ...o, x: x(3 + o.n), y: 8, vx: (Math.random() < 0.5 ? -1 : 1) * (1.5 + Math.random() * 4), vy: -Math.random() * 3 } }
    let q = fresh()
    const tick = () => {
      for (let r = 0; r < 2 && q; r++) {
        q.vy += 0.45; q.x += q.vx; q.y += q.vy; if (q.y > c.height - H) { q.y = c.height - H; q.vy *= -0.84 }
        g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.beginPath(); g.roundRect(q.x + 0.5, q.y + 0.5, W - 1, H - 1, 4); g.fill(); g.stroke(); g.fillStyle = red(q.c) ? '#d00000' : '#000'; g.font = 'bold 14px Arial'; g.fillText(RANKS[q.c.rank], q.x + 5, q.y + 16); g.font = '34px Arial'; g.fillText(SUITS[q.c.suit], q.x + 22, q.y + 62)
        if (q.x < -W || q.x > c.width) q = fresh()
      }
      if (q) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick); return () => cancelAnimationFrame(id)
  }, []) // eslint-disable-line
  return <canvas ref={ref} className="bounce" width={585} height={412} onClick={onDone} />
}
