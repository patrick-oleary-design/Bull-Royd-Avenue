/**
 * Pictures of the house without opening it: from every photo's own viewpoint, or anywhere.
 *   npm run build && node tools/look.mjs out-folder            every photo spot
 *   node tools/look.mjs out-folder name x y z yaw pitch fov …   your own (degrees)
 * Needs Playwright (npm i -g playwright) and Chrome.
 */
import { createRequire } from 'node:module'
import { execSync } from 'node:child_process'
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join } from 'node:path'
const require = createRequire(import.meta.url)
let pw; try { pw = require('playwright') } catch { pw = require(join(execSync('npm root -g').toString().trim(), 'playwright')) }
export const serve = (dir) => new Promise((ok) => {
  const s = createServer((q, r) => { let p = join(dir, decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; if (!existsSync(p)) { r.writeHead(404); return r.end() }
    r.writeHead(200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp' }[extname(p)] ?? 'application/octet-stream' }); r.end(readFileSync(p)) }).listen(0, () => ok({ url: `http://localhost:${s.address().port}/`, close: () => s.close() }))
})
export const open = async (url, size) => {
  const b = await pw.chromium.launch({ executablePath: ['/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync), args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
  const page = await b.newPage({ viewport: size, deviceScaleFactor: 1 })
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text())) console.log('page:', m.text()) })
  page.on('pageerror', (e) => console.log('page error:', e.message))
  await page.goto(url)
  await page.waitForFunction(() => window.home?.scene.children.some((c) => c.type === 'Group' && c.children.length >= 6), null, { timeout: 60000 })
  await page.waitForTimeout(600)
  return { b, page }
}
if (process.argv[1].endsWith('look.mjs')) {
  const [, , out = 'look', ...rest] = process.argv
  mkdirSync(out, { recursive: true })
  const s = await serve('dist'), { b, page } = await open(`${s.url}?dev&still`, { width: 904, height: 603 })
  let shots = []
  if (rest.length) for (let i = 0; i + 6 < rest.length; i += 7) shots.push([rest[i], ...rest.slice(i + 1, i + 7).map(Number)])
  else shots = await page.evaluate(() => home.house.views.map((v) => [v.id, ...v.at, v.yaw, v.pitch, v.fov]))
  for (const [name, x, y, z, yaw, pitch, fov] of shots) {
    const url = await page.evaluate(([x, y, z, yaw, pitch, fov]) => {
      const { gl, scene, camera: c } = home, r = Math.PI / 180
      c.position.set(x, y, z); c.rotation.set(pitch * r, yaw * r, 0, 'YXZ'); c.fov = fov; c.updateProjectionMatrix(); c.updateMatrixWorld()
      gl.render(scene, c); return gl.domElement.toDataURL('image/jpeg', 0.92)
    }, [x, y, z, yaw, pitch, fov])
    writeFileSync(join(out, `${name}.jpg`), Buffer.from(url.split(',')[1], 'base64'))
  }
  await b.close(); s.close()
}
