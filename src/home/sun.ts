/** Where the sun is over a place, as a direction in the house's own axes. `hours` is GMT. */
export function sunDirection(place: { latitude: number; longitude: number; facing: number }, dayOfYear: number, hours: number): [number, number, number] {
  const rad = Math.PI / 180
  const tilt = -23.44 * Math.cos(((dayOfYear + 10) / 365) * 2 * Math.PI) * rad
  const b = ((dayOfYear - 81) / 364) * 2 * Math.PI
  const clock = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b) // minutes the sun runs ahead or behind
  const angle = ((hours - 12) * 15 + place.longitude + clock / 4) * rad
  const lat = place.latitude * rad
  const up = Math.sin(lat) * Math.sin(tilt) + Math.cos(lat) * Math.cos(tilt) * Math.cos(angle)
  const east = -Math.cos(tilt) * Math.sin(angle)
  const north = Math.cos(lat) * Math.sin(tilt) - Math.sin(lat) * Math.cos(tilt) * Math.cos(angle)
  // +z looks out of the front of the house; +x is a quarter turn anticlockwise from it, seen from above
  const f = place.facing * rad
  const z = east * Math.sin(f) + north * Math.cos(f)
  const x = east * Math.sin(f - Math.PI / 2) + north * Math.cos(f - Math.PI / 2)
  return [x, up, z]
}
