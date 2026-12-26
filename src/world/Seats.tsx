import { useMemo } from 'react'
import { BoxGeometry } from 'three'
import { seatsOf } from '../home/seats'
import { Interactable } from '../interactions/Interactable'
import { sitDown, walk } from '../player/walk'
import { house } from './model'

/** Everywhere you can sit. Nothing to see: just something to look at and press E. */
export function Seats() {
  const all = useMemo(() => seatsOf(house.things), []), box = useMemo(() => new BoxGeometry(0.54, 0.72, 0.92), [])
  return <>{all.map((s) => (
    <Interactable key={s.id} id={s.id} label={() => s.name} onInteract={() => sitDown(s)} assist={4} reach={1.9} when={() => !walk.seat && (!s.era || s.era === walk.era)}>
      <mesh geometry={box} position={[s.at[0], s.y + 0.18, s.at[1]]} rotation-y={s.yaw} visible={false} />
    </Interactable>
  ))}</>
}
