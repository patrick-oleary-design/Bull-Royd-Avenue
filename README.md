# Bull Royd Avenue

A house you can walk through in the browser, rebuilt from a floor plan, estate agent's photos and a screen recording of a virtual tour. The house is the right shape and size. It looks the way it did in the 1990s, as far as we remember: colours, wallpaper, doors, the fire. The living and dining room is furnished from family photos. The kitchen, bathroom and porch are still bare plaster.

## Run it

You need [Node.js](https://nodejs.org) 20 or newer. On a Mac, double-click `Start Bull Royd Avenue.command`: it opens in your browser by itself. Or, in Terminal:

```bash
npm install      # first time only
npm run dev      # then open the address it prints
```

| Control | What it does |
| --- | --- |
| Mouse, W A S D | Look, walk (Shift to hurry) |
| E | Open or close the door you're looking at |
| T | Change the time of day: day, golden hour, night |
| H | Change height: 1996, 2000 or today |
| M | The plan from above; drag to turn it, scroll to zoom |
| G | Colour everything by how we know it: plan, photo or guess |
| Photo spots | Stand where each listing photo was taken |
| The three menus, top right | View (3D, plan, what's guessed, photo spots), time of day, height |
| Phone | Drag to look, thumb stick to walk, tap a door |

| Script | What it does |
| --- | --- |
| `npm run build` | Checks the types and builds the site into `dist/` |
| `npm run bake` | Works out the light again, for all three times of day. Do this after changing the house (about 45 minutes; needs a C compiler). `npm run bake -- 32` is a quick, grainy one |
| `npm run test:walk` | Walks every room, the stairs and the garden, goes through every door from all angles, and tries to get through the walls |
| `npm run single` | One HTML file with everything in it |
| `node tools/look.mjs <folder>` | Pictures of the model from every photo's viewpoint (after a build) |

## Where things are

```
src/homes/bull-royd-avenue/house.ts   The house, as data. Start here.
src/home/types.ts                     The home file format, for any house
src/home/build.ts                     Home file → surfaces
src/home/things.ts, furniture.ts      Furniture any house could use
src/home/times.ts                     Day, golden hour and night
src/home/joinery.ts                   Doors lots of British houses have
src/interactions                      Press E, from Stuck in 28B
src/world, src/player, src/ui         Drawing it, walking in it, the buttons
tools/measure                         Heights from photos
tools/bake                            The light
tools/textures                        Everything things are made of
docs/MAKING.md                        How this was made, and what an app would need
docs/PRIVACY.md                       How personal photos are treated
docs/MEASUREMENTS.md                  Every number, where it came from, what's still a guess
```

[STATUS.md](STATUS.md) says what works and what's next.
