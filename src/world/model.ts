import { buildHome, fingerprint, triangles } from '../home/build'
import { house } from '../homes/bull-royd-avenue/house'
import light from '../homes/bull-royd-avenue/light.json'

/** The house, built once when the page loads. */
export const model = buildHome(house)
export { house }

const whole = triangles(model.faces, model.atlas)
/** False when the house has changed since the light was worked out (npm run bake puts it right). */
const now = fingerprint(whole)
export const lightMatches = Object.values(light.times as Record<string, { house: string }>).every((t) => t.house === now)
if (!lightMatches) console.warn('The house has changed since its light was made. Showing it evenly lit until you run: npm run bake')
