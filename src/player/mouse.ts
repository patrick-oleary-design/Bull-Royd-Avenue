/**
 * Holding on to the mouse. A browser only hands it over during a click or a
 * key press, so whatever gets you walking (the start button, coming back from
 * the plan) asks for it there and then, as boarding does in 28B.
 */
const canvas = () => document.querySelector('canvas')
export const held = () => !!document.pointerLockElement

/** You pressed Esc: you want your pointer, so the view stops following it until you click back in. */
export const mouse = { away: false }
let had = false
document.addEventListener('pointerlockchange', () => { const now = held(); if (had && !now) mouse.away = true; if (now) mouse.away = false; had = now })

export function hold() {
  mouse.away = false
  if (held() || matchMedia('(pointer: coarse)').matches) return
  // Refused (inside some other pages, or straight after Esc): the view follows the loose pointer instead
  try { void Promise.resolve(canvas()?.requestPointerLock?.()).catch(() => {}) } catch { /* the same */ }
}
