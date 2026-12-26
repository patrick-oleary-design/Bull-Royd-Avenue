# Bull Royd Avenue: notes for Claude

Patrick's childhood home, rebuilt as a first-person walk in the browser. He'll add moments from different eras: decor, people, events. The larger aim is an app where anyone can upload video, photos, floor plans or lidar and get back a place that mattered to them. Patrick is the creative director; Claude is technical partner and lead developer. Sister project: Stuck in 28B (same stack, same working agreement).

## Working agreement

- Explain significant systems or architecture choices before building them, with alternatives.
- Small, visible steps. Always leave it runnable.
- Pragmatic: no generic engine, few dependencies.
- **Keep `docs/MAKING.md` going.** It's the record that the product will be built from: what was done, what it took, what went wrong, what a machine could do instead.
- Keep `STATUS.md` and `docs/MEASUREMENTS.md` current.

## Conventions

- Metres. Seen from above +x is right, +z is down the plan (towards the street), so walking in is −Z, as in 28B. y = 0 is the ground-floor carpet. x = 0, z = 0 is the inside corner of the kitchen.
- `src/homes/bull-royd-avenue/house.ts` is the only place that knows about this house. Nothing in `src/home` should.
- Everything in it says how sure we are: `plan`, `photo` or `guess`. When Patrick confirms or corrects something, change that too.
- When a photo and the plan disagree, the photo wins, with a note.
- Surfaces belong to rooms (`Face.room`, `part`), so one room can change without its neighbour.
- What things are made of is a `finish` (`house.finishes`); textures come from `tools/textures`. Furniture any house could have goes in `src/home/things.ts`.
- Usable things are wrapped in `<Interactable>`, as in 28B. Doors move in `src/world/hinges.ts`.
- Don't name two files the same but for capitals: macOS can't tell them apart.
- Wall colours and papers are `paint` and `coats` on a room. Times of day are in `src/home/times.ts`; lamps are `house.lamps`.
- Eras: the house is written once. A thing or a lamp that was only there in one says `era`; a wall says what else it wore with `in`. The last era in `house.eras` is the one everything else is a patch on.
- Things that slide (curtains, the keyboard shelf) have `moves`: how they'd be when moved. They must be made of the same pieces both ways.
- What takes over the screen (the computer, the hi-fi) is `at` in the store. The hi-fi has to keep Spotify's rules: see the top of `src/music/spotify.ts`.
- What's beyond the garden is `house.far`: rough blocks, drawn soft by `src/world/Far.tsx`. It isn't lit by the baker, so it can change freely. Never make a neighbour's house recognisable.
- A picture that has to follow cloth, or is one card from a sheet, is a finish with `fit` and a facet with `print`.
- Kelly is in `src/dog`; what's particular to her is `house.pets`. After changing walls, floors or furniture: `npm run test:dog`.
- Light is baked: `npm run bake -- changed` after any change to the geometry, a colour, or a finish's average colour (`npm run bake` does all of it; stopped halfway, either carries on where it left off). `tools/bake/last.mjs` is the house as it was last lit: it's written by the baker, don't edit it. If you forget, the page notices and falls back to flat light.
- Before saying it works: `npm run build`, `npm run test:walk`, and look at it (`tools/look.mjs`).

## Privacy

A core pillar: read `docs/PRIVACY.md`. Take facts from personal photos, never people or pixels; delete working copies as soon as they've been read; say so plainly if something can't be deleted.

The repository is public, someone else lives there now, and it will hold family memories. Don't commit reference photos, videos, or anything personal without asking.

## Look

Not chosen yet, beyond realistic light and materials taken from real pictures. The plain plaster and the neutral buttons are placeholders. Propose directions rather than inventing one.
