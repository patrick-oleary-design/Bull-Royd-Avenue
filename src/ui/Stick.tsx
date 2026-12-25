import { useRef, useState } from 'react'
import { walk } from '../player/walk'
import { useStore } from '../store'

const REACH = 46

/** A thumb stick, for phones and tablets only. Drag anywhere else to look. */
export function Stick() {
  const started = useStore((s) => s.started), plan = useStore((s) => s.plan)
  const base = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState({ x: 0, y: 0 })
  if (!started || plan || !matchMedia('(pointer: coarse)').matches) return null
  const move = (e: React.PointerEvent) => {
    const r = base.current!.getBoundingClientRect()
    let x = (e.clientX - r.left - r.width / 2) / REACH, y = (e.clientY - r.top - r.height / 2) / REACH
    const l = Math.hypot(x, y)
    if (l > 1) { x /= l; y /= l }
    walk.stick = { x, y }; setAt({ x, y })
  }
  const stop = () => { walk.stick = { x: 0, y: 0 }; setAt({ x: 0, y: 0 }) }
  return (
    <div ref={base} className="stick" aria-label="Walk"
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); move(e) }}
      onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e) }}
      onPointerUp={stop} onPointerCancel={stop}>
      <i style={{ transform: `translate(${at.x * REACH}px, ${at.y * REACH}px)` }} />
    </div>
  )
}
