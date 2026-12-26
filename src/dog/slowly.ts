/** Do a long job all in one go… */
export function atOnce<T>(job: Generator<void, T>): T { for (;;) { const r = job.next(); if (r.done) return r.value } }
/** …or a few milliseconds of every frame, so nothing stutters. Call what it gives you back to give up. */
export function slowly<T>(job: Generator<void, T>, then: (t: T) => void): () => void {
  let id = 0
  const some = () => { const until = performance.now() + 5; for (;;) { const r = job.next(); if (r.done) { then(r.value); return } if (performance.now() > until) break } id = window.setTimeout(some, 8) }
  id = window.setTimeout(some, 0); return () => clearTimeout(id)
}
