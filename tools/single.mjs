/** Folds the built site into one HTML file that opens anywhere: npm run single → dist-single/bull-royd-avenue.html */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
const at = (p) => new URL(`../dist/${p}`, import.meta.url)
const files = readdirSync(at('assets')), read = (end) => files.filter((f) => f.endsWith(end)).map((f) => readFileSync(at(`assets/${f}`), 'utf8')).join('\n')
const pictures = Object.fromEntries(['bake', 'textures'].flatMap((d) => readdirSync(at(d)).map((f) => [`./${d}/${f}`, `data:image/${f.split('.').pop()};base64,${readFileSync(at(`${d}/${f}`)).toString('base64')}`])))
const html = readFileSync(at('index.html'), 'utf8')
  .replace(/\s*<script type="module"[^>]*><\/script>/, '').replace(/\s*<link rel="stylesheet"[^>]*>/, () => `\n    <style>${read('.css')}</style>`)
  .replace('</body>', () => `<script>window.packed = ${JSON.stringify(pictures)}</script>\n    <script type="module">${read('.js').replaceAll('</script', '<\\/script')}</script>\n  </body>`)
mkdirSync(new URL('../dist-single/', import.meta.url), { recursive: true })
writeFileSync(new URL('../dist-single/bull-royd-avenue.html', import.meta.url), html)
console.log(`dist-single/bull-royd-avenue.html  ${(html.length / 1e6).toFixed(1)} MB, ${Object.keys(pictures).length} pictures`)
