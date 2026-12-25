import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { hold } from '../player/mouse'

export interface Choice<T extends string> { id: T; name: string; /** Quieter, after the name. */ more?: string }

/**
 * A button that shows what's chosen and opens a short list to change it.
 * Arrow keys, Enter and Esc work, and a click anywhere else puts it away.
 */
export function Menu<T extends string>({ label, value, choices, onChoose }: { label: string; value: T; choices: Choice<T>[]; onChoose: (id: T) => void }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null), button = useRef<HTMLButtonElement>(null), id = useId()
  const now = choices.find((c) => c.id === value) ?? choices[0]

  useEffect(() => {
    if (!open) return
    box.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus()
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    window.addEventListener('pointerdown', away, true)
    return () => window.removeEventListener('pointerdown', away, true)
  }, [open])

  const choose = (c: Choice<T>) => { setOpen(false); hold(); onChoose(c.id); button.current?.blur() }
  const keys = (e: KeyboardEvent) => {
    if (!open) return
    const items = [...(box.current?.querySelectorAll<HTMLElement>('[role="menuitemradio"]') ?? [])], at = items.indexOf(document.activeElement as HTMLElement)
    const go = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: items.length - 1 }[e.key]
    if (go !== undefined) { e.preventDefault(); items[(go + items.length) % items.length]?.focus() }
    if (e.key === 'Escape') { setOpen(false); button.current?.focus() }
    if (e.key === 'Tab') setOpen(false)
    e.stopPropagation() // the arrows are for the list just now, not your feet
  }
  return (
    <div className="menu" ref={box} onKeyDown={keys}>
      <button ref={button} className="menu-button" aria-haspopup="menu" aria-expanded={open} aria-controls={id} aria-label={`${label}: ${now.name}`} onClick={() => setOpen(!open)}>
        <span>{now.name}{now.more && <small> {now.more}</small>}</span>
        <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <div className="menu-list" id={id} role="menu" aria-label={label}>
          {choices.map((c) => (
            <button key={c.id} role="menuitemradio" aria-checked={c.id === value} tabIndex={-1} onClick={() => choose(c)}>
              <span>{c.name}</span>{c.more && <small>{c.more}</small>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
