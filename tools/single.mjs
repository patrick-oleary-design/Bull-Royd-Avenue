/** Folds the built site into one HTML file that opens anywhere: npm run single → dist-single/bull-royd-avenue.html */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
const at = (p) => new URL(`../dist/${p}`, import.meta.url)
const files = readdirSync(at('assets')), read = (end) => files.filter((f) => f.endsWith(end)).map((f) => readFileSync(at(`assets/${f}`), 'utf8')).join('\n')
const light = `data:image/png;base64,${readFileSync(at('bake/light.png')).toString('base64')}`
let js = read('.js')
const n = js.length
js = js.replace(/`\$\{[^}]*\}bake\/light\.png`|"\.\/bake\/light\.png"|`\.\/bake\/light\.png`/, () => JSON.stringify(light))
if (js.length === n) throw new Error('Couldn’t find where the light picture is loaded')
const html = readFileSync(at('index.html'), 'utf8')
  .replace(/\s*<script type="module"[^>]*><\/script>/, '').replace(/\s*<link rel="stylesheet"[^>]*>/, () => `\n    <style>${read('.css')}</style>`)
  .replace('</body>', () => `<script type="module">${js.replaceAll('</script', '<\\/script')}</script>\n  </body>`)
mkdirSync(new URL('../dist-single/', import.meta.url), { recursive: true })
writeFileSync(new URL('../dist-single/bull-royd-avenue.html', import.meta.url), html)
console.log(`dist-single/bull-royd-avenue.html  ${(html.length / 1e6).toFixed(1)} MB`)
