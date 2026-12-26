# Status

_26 December 2026_

## Where it is

**Phase 1, the bare house:** done, and corrected with Patrick's answers.
**Phase 2, the nineties:** every room Patrick has described is painted, the living and dining room is furnished from a family photo, and it has day, golden hour and night.
**Phase 3, eras:** started. The house can be 1996 or 2000, and Kelly's in it.

## What works

- Both floors, stairs, roof, garage, garden, and the outline of next door; collision everywhere
- **Every door opens and closes** with E, or a tap on a phone (`src/interactions`, brought over from 28B; `src/world/hinges.ts`). The front door, side door and cupboards start shut, the rest open. Opening the front or side door lets the daylight in
- **Two eras.** Choosing 1996 or 2000 changes the house as well as your height. 1996: navy papers, the wooden television, a cream hall, white carpeted stairs, a light blue Bedroom 2 with two single beds in A to Z patchwork, cracked concrete outside, a low fence next door and lawn up to the house. 2000: blue-green papers, the black television, the computer, an orange hall with a bare pine staircase, bunk beds in white, royal blue and lime, a high fence, a patio and a gravel path. What's different dissolves from one to the other. "Today" shows the 2000 house from 6'2". H, or the menu
- **Kelly**, the dog (`src/dog`). She finds her own way about, through open doors only, lies down about three quarters of the time, comes to say hello when you first come in, comes out with you and back in again. E strokes her. Nobody can shut a door on her
- **Sit down** on the sofas, the armchair and every chair. Walking gets you up
- **The computer** (2000): a desktop of about 1998 with a cloudy background, and Minesweeper and Solitaire to play (`src/computer`)
- **The hi-fi** plays three albums through your own Spotify, with our own controls (`src/music`). Tested against a pretend Spotify only, so far
- **The clock** sweeps round to the time of day. **The front door** shuts itself behind you once you're in the hall, after waiting for Kelly
- **Coats** in the coat cupboard. **A picture** in the hall
- **Curtains** draw themselves when it gets dark and open in the morning; E does it too. Bedroom 2 has them too
- **Living and dining room**, furnished from family photos arranged as Patrick remembers it: the suite in silver velvet and tapestry, a pine trestle table by the hatch with the spindle chairs round it, a two-seater to match facing the front room, navy curtains on brass poles, the mirror (it really reflects), hi-fi, tapes and CDs, the television, bookshelves, two chandeliers, lamps, plants, the clock, the gas fire, the sprigged carpet
- **Back garden:** picket fence, gate and bushes at the bottom, a path down to it, a gate by the garage. Both gates open. Beyond it is **the back field**, which you can walk round, with the houses that back on to it as soft, hazy blocks (`src/world/Far.tsx`)
- **Hall and landing** orange with cream carpet; **Bedroom 1** grey, sprigged paper on the door wall, a double bed against it, three fitted wardrobes opposite; **Bedroom 2** has a wardrobe built into the alcove, blue curtains, and the alphabet running along the picture rail; **Bedroom 3** pink with a white frieze, and a pine bed, wardrobe and chest of drawers
- **Three times of day** (T, or the menu): day, golden hour, night with the lights on
- **Doors:** varnished pine, with etched glass downstairs. White front door with leaded glass, white half-glazed side door
- **Outside:** pebble-dash, corner stones, tiled roof, window frames, ledges and glass, a mown lawn, hedges, a concrete drive
- The view follows the mouse from the moment the page loads. Esc gives it back
- The sun is where it would be: 10:15 on 21 March, and a quarter past seven on 25 April
- Three menus, top right: view (3D, plan, what's guessed, photo spots), time of day, year
- Mouse and keyboard, or touch. **Not tried on a real phone.**

## Known limits

- The field and the houses round it are an impression, and they don't cast or catch baked light
- Kelly stops at the garden gate
- The picture in the hall is our own. The one that hung there is still in copyright
- Spotify's rules allow the hi-fi for personal use only, and rule out games and anything commercial. The product would need another way to play music
- Kelly's markings, ears and size are a guess. She walks through you if you're both on the move, and doesn't make a sound
- With the curtains open at night, the light on the garden is still as if they were drawn
- Bedroom 1's wardrobes, the bathroom cupboard and the garage are solid blocks: their doors don't open
- The room light doesn't change when an inside door shuts
- Radiators and coving only where a photo showed them. No sockets
- The kitchen, bathroom, toilet and porch are still bare plaster
- Light switches don't work: at night every lamp is on
- Next door and the house on the garage side are only for looking at; the plants round the house in the 2008 pictures aren't in
- The ground is flat; next door's loft and extension are left out

## Next

1. Patrick's answers to the questions left in docs/MEASUREMENTS.md
2. Skirting colours, room by room
3. More that differed between 1996 and 2000: any other room?
4. Curtains and beds for the other bedrooms, if he can remember them
