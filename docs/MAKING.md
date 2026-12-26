# How this was made

A running record, so it can become a product: upload what you have, get back somewhere you can walk through. Newest stage last. Add to it every time.

## Stage 1: the bare house (25 December 2026)

**What went in:** 1 floor plan, 14 listing photos, 2 map images, 3 screen recordings (6 minutes). All of it screenshots from a phone; no originals, no access to the house.

**What came out:** a house correct to a few centimetres where it could be checked, 2.3 MB in all, that runs in a browser.

### The steps

| | Step | How | Who could do it in an app |
| --- | --- | --- | --- |
| 1 | **Sort** what arrived | Looked at everything; matched each photo and stretch of video to a room | A vision model. The tour app printed room names on screen, which helped |
| 2 | **Read the plan** | Scanned the picture for black walls; set the scale from the printed room sizes | Automatic for plans like this. Hand-drawn plans need a model and a person to check |
| 3 | **Find what the plan leaves out** | Read the photos for sloping ceilings, picture rails, stair turns, posts | A vision model, asked specific questions room by room |
| 4 | **Measure heights** | Marked 130 points that appear in both a photo and the plan (89 indoors, 41 outdoors), then solved for where every camera stood | The solving is automatic. **Marking the points is the hard part**: done by eye here |
| 5 | **Settle arguments** | Where photo and plan disagreed, the photo won, with a note | Rules, and then ask the person |
| 6 | **Write the home file** | One plain data file: rooms, openings, stairs, roof, garden, and how sure we are of each | This is what the pipeline should output |
| 7 | **Build it** | Code turns the file into surfaces, and into walls you can bump into | Automatic now, for this kind of house |
| 8 | **Light it** | Real sun position from the address and bearing, baked in two minutes | Automatic |
| 9 | **Check it** | Rendered from each photo's own viewpoint, outlines laid over the photo; a robot walked every room | Automatic, and it gives a score |
| 10 | **Ask** | The guesses become a short list of questions | Automatic: guesses with notes are already in the file |

### What we learned

1. **A floor plan and a handful of ordinary photos are enough.** The plan has positions but no heights; photos have heights but no scale. Together they pin each other down. No lidar needed.
2. **Floor plans are wrong in ways that matter.** Five mistakes here, including an arch 45 cm too narrow. The photos caught all of them. An app that trusted the plan would hand someone a house that felt subtly off.
3. **Solve every photo together, not one at a time.** Sharing one lens and one ceiling height is what made the numbers settle. The first try, with separate lenses, was visibly wrong.
4. **It's easy to be confidently wrong about which corner you're looking at.** One photo was matched to the mirror-image corner, and the solver happily found an answer, with the camera standing in the next room. Check that every camera is inside its own room.
5. **The virtual tour was better for understanding than measuring.** It settled how the stairs turn, which way doors hang and where cupboards are. As a screen recording with pinching and panning it's hard to measure from. The tour's original 360° pictures would be far better.
6. **The aerial photo gives three things for free:** the plot, the compass bearing, and a check on the footprint. The bearing makes the sunlight true, and that does a lot for the feeling of the place.
7. **Overlaying the model on the photo is the best test there is.** Every mistake showed at a glance. It should be a screen in the product: "does this line up?"
8. **A robot that walks the house finds what pictures don't.** Every render looked right while the stairs were impassable two steps from the top.
9. **Say what you're guessing.** Marking everything as plan, photo or guess cost almost nothing and turned into the questions list and a view in the app. For memories it matters even more: people forgive a gap they were told about.

### Things that went wrong

- The first light was too grainy to use and would have taken 15 minutes to fix by brute force. Letting each bounce reuse the last (radiosity) fixed it in under two.
- Upstairs windows cut into downstairs walls, because openings were matched by position and not height.
- A chimney stood inside the bathroom. Only a picture from that room showed it.
- The Middle Seat repo was empty; the work is in Stuck in 28B.

### Choices, and what else we could have done

| Choice | Why | Instead |
| --- | --- | --- |
| The house is data, the builder is code | Every home becomes a file; eras become changes to it; corrections are one number | Modelling in Blender: prettier sooner, but each house by hand |
| Clean surfaces, not a scan | Can be redecorated to any year. The photos show 2025, and the memory is 2001 | Gaussian splats or photogrammetry: lifelike, but frozen in the year of the photos, and needs far more pictures |
| Each surface belongs to a room | Decor can change room by room | One big mesh |
| Baked light | Looks real, costs a phone nothing | Live light: free to change with the time of day, but flatter and heavier |
| React Three Fiber, as in 28B | What we've learned and built carries over | |

### Carried over from Stuck in 28B

One layout file as the source of truth; metres, with −Z as forward; baked light with an exposure for indoors; easing on look and walk; drag to look on a phone; a `?dev` door for tests; placeholder styling until there's a direction.

## Stage 2: corrections, doors, heights, and the first room with decor (25 December 2026)

**What went in:** a walk round by Patrick, two screenshots, four answers, a picture of a carpet and a picture of a stone fireplace.

### What we did

| | Step | How | In an app |
| --- | --- | --- | --- |
| 1 | **Take the corrections** | Each answer became one change in the home file | The questions list, with the answers wired to the parts they're about |
| 2 | **Hang the doors** | Each leaf is made twice, shut and open, so it has the right light in both | Automatic from the plan |
| 3 | **Light through doors** | The two outside doors each have a second, mostly empty, light picture: what opening them adds | Automatic |
| 4 | **Heights** | A list of years and heights. Eyes are at 94% of height | Ask for it early. It's one number, and it changes everything |
| 5 | **Measure the stonework** | Through the cameras solved in stage 1, from the same photos | The same point-marking bottleneck |
| 6 | **Carpet from a picture** | Found the repeat by sliding the picture over itself, cut out two repeats, evened out the light | Automatic for patterns |
| 7 | **Stone from a picture** | Took 16 real stone faces from the photo, relaid them in courses, added grit | Automatic for brick and stone, with a person to pick the look |
| 8 | **The television** | Modelled in code as a "thing" any house can use | A library of period objects. This is where most of the feeling will come from |

### What we learned

1. **Walking finds what looking can't.** Patrick reported a bit of wall in the kitchen doorway. The obvious suspect, a box I'd guessed at, was innocent: it was a stray piece of the stairwell. Only a robot trying the doorway from 56 directions showed how bad it was (20 got through), and it now tests every door that way.
2. **Doorways need help.** A real doorway is 35 cm wider than you and you never think about it. On a screen you catch on it. Easing people towards the middle of the doorway they're facing fixed it. Easing them towards *every* doorway nearby froze them between two.
3. **One room with real materials does more than ten without.** A carpet and some stone, and the house has a decade.
4. **The house of the photos and the house of the memory differ by paint.** The stone is in the 2025 photos, white. Shape came from the photo, material from memory and a picture found online. Expect that split everywhere: *where* from the evidence, *what* from the person.
5. **Dark carpet darkens a room.** The light bounced off it, so the whole room had to be re-exposed. Decor isn't just paint on a surface.
6. **People answer the question they noticed.** Two questions in one got one answer. Ask one thing at a time.

### Choices

| Choice | Why | Instead |
| --- | --- | --- |
| Materials live in the home file (`finishes`), and rooms and blocks name one | The same carpet can go in another room, and another year can name another carpet | Painting each surface by hand |
| Decor went straight onto the house, with no years yet | One room in one era doesn't need a system. A second one will | Building the eras system first |
| The carpet and stone are baked into the light | Real bounce, real shadows under the shelves and behind the set | Lit live: flatter, but free to change |

## Stage 3: the outside, and the doors (25 December 2026)

**What went in:** four older street pictures, two sentences about the doors, and the listing videos again.

### What we did

| | Step | How | In an app |
| --- | --- | --- | --- |
| 1 | **Read the street pictures for colour and detail** | Sampled colours; counted panes, ledges, pipes, corner stones | A vision model could list these well today |
| 2 | **Lay the materials** | Street pictures are far too coarse to use, so pebble-dash, tiles, lawn and hedge are made a pebble, a tile and a blade at a time, in the sampled colours | A library of regional materials, tinted to the picture |
| 3 | **Trim** | Corner stones, ledges, gutters, downpipes, ridge tiles, canopy, bay: added to the home file as blocks and pipes | A kit of parts per building type. A 1930s semi has about thirty |
| 4 | **Windows** | Frames with opening lights, and glass: nearly invisible from indoors, dark with sky in it from the garden | Automatic from a pane count |
| 5 | **Find the old doors** | Full-size frames out of the videos. One door was still unpainted on the inside | Search the material for *surviving originals* before asking or guessing |
| 6 | **Build the doors as joinery** | A door is a list of panels and panes (`src/home/joinery.ts`). Openings are really cut out, so light comes through | The same: a dozen British door patterns cover most houses |
| 7 | **Glass that glows** | Each side of a pane knows the baked light that falls on the *other* side | Automatic |

### What we learned

1. **The listing remembers more than the seller knew.** Thirty-year-old varnished pine was there in one frame of a tour video, behind a toilet door. Go through the material again with each new question.
2. **People remember finishes, pictures remember shapes.** "The same doors, but pine" is a complete specification when you have both.
3. **Doors do a lot of work.** They're the thing you touch, so they get looked at closest. Real sunk panels are worth it where a painted-on picture isn't.
4. **The oldest Street View is a resource.** It goes back to 2008 here, much closer to the memory than the listing. An app should fetch the earliest one first.
5. **Don't make people click twice.** The page let you in with one click and took the mouse with a second. 28B does both at once, and Patrick noticed the difference immediately.
6. **A quick, grainy bake (under three minutes) is enough to judge everything but the light.**

### Choices

| Choice | Why | Instead |
| --- | --- | --- |
| Textures made by a script, not cut from the pictures | Sharp close up, no seams, and nobody else's picture in the repository | Cutting them out: too blurred, and Google's |
| Door frames left white, doors pine | The one surviving pine door sits in a white frame | Pine throughout |
| Shutting an inside door doesn't darken the room | It would need a light picture for every combination of doors | Live light |

## Stage 4: colours, a family photo, and three times of day (25 December 2026)

**What went in:** two phone snaps of a framed family photo, a list of colours from memory, a picture of a stone fireplace, and one sentence about the light.

### What we did

| | Step | How | In an app |
| --- | --- | --- | --- |
| 1 | **Work out where a photo was taken** | Stood in the model and turned until the fireplace, the alcove and the opening lined up. It took one try | Automatic: the model is a ready-made reference for placing any later photo |
| 2 | **Read the background, not the people** | Only what was behind the people became data: wallpaper, fire, speaker, tapes, cupboard, plants. Nobody in it is in the model, and the photo isn't in the repository | The same rule, always: people only if somebody asks |
| 3 | **Paint from memory** | "Royal blue with lime green trim, I know." Each room has a `paint` and, where one wall differs, a `coat` | A colour picker per room, with "roughly" as a fine answer |
| 4 | **Redraw the papers** | Two navy florals and a sprig print, drawn in code from what could be made out | A library of period papers, matched by eye or by a model |
| 5 | **Find the hatch** | He remembered it, the plan didn't have it. Its blocked-up frame was in the tour | When memory and plan disagree, search the material again before arguing |
| 6 | **Times of day** | The light is baked three times: day, a late April sunset, and night with lamps, a moon and a street lamp. The page fades from one to the next. Sky colours are 28B's | Automatic, once the address and the lamps are known |

### What we learned

1. **One family photo is worth more than fifteen listing photos.** It had the wallpaper, the fire, the hi-fi and the tapes, and it was the first thing that made the model feel like somewhere people lived.
2. **Memory and photo can both be right.** He remembers the alcoves as navy with thin white stripes. The photo shows the stripes, with trails of lilies between them. People keep the gist.
3. **The address is worth having.** The house faces 109°, so on a spring evening the sun sets straight behind the back garden and comes through both rooms. Nobody designed that; it's what would have happened.
4. **Night is when a house looks lived in.** From outside, lit windows do more than any amount of detail.
5. **Colour changes the light, so everything has to be baked again.** The orange hall glows into the rooms beside it. Three times of day is about half an hour.

### Choices

| Choice | Why | Instead |
| --- | --- | --- |
| A finished picture of the light for each time | Each can have its own exposure, as eyes would. Simple to fade between | 28B's way: separate layers for sky, sun and lamps, mixed live. More freedom (switch one lamp off), but more pictures to load on a phone. Worth moving to if the light switches should work |
| A real mirror | You see the room in it, and that's what mirrors in houses do | A painted-on reflection. It costs drawing the house twice, so only from the rooms that can see it |
| Lamps in the middle of each ceiling, all on at night | Nobody has said otherwise yet | Asking about every room first |

## Stage 5: furnishing it from family photos (25 December 2026)

**What went in:** ten phone snaps of old prints. They were read, and the crops made from them destroyed. The prints show two decades of decoration and the same sofa.

### What we did

| | Step | How | In an app |
| --- | --- | --- | --- |
| 1 | **Make a list, with evidence** | Every object, which prints it's in, which wall it's against. Things in three or four prints are certain | A vision model does this well, and it's the only step that needs to see the photo |
| 2 | **Delete the pictures** | Everything after this works from the list and a few sampled colours | See `docs/PRIVACY.md`. This order matters: extract, delete, *then* build |
| 3 | **Place things by what they're next to** | "Sofa along the hall wall, radiator behind it, lamp on the corner shelf beyond." The walls were already measured, so neighbours are enough | Automatic, once the room exists |
| 4 | **Model each piece in code** | Twenty-five kinds: the suite, spindle chairs, curtains, chandeliers, hi-fi, bookshelves, plants. About twenty lines each | A library, with a few numbers to change per piece. A sofa is seats, arms, back, legs, cloth |
| 5 | **Redraw the cloth and paper** | Sponged blue-green, lace stripes, tapestry, ruching, fringe, a sprigged carpet | Pattern families, tinted and scaled |

### What we learned

1. **Furnishing went much faster than building the house did.** Once walls are right, things have somewhere to go.
2. **Corroboration beats resolution.** Ten blurry prints that overlap are better than one sharp one. The same lamp from two sides fixes where it stood.
3. **Photos corrected memory and an earlier photo.** The carpet was sprigged, not fleur-de-lis. The papers were blue-green by the late nineties and navy before that. The stone was golden. The dark lining of the opening was orange pine: the first photo had it in shadow.
4. **There are eras in the evidence whether you plan for them or not.** A PlayStation game or a birthday card dates a print. The furniture stayed while the walls changed, which is how eras should work: change a few things, keep the rest.
5. **Mirrors in photos show the other side of the room.** One gave us the bay window from behind the camera.
6. **A room full of things is much darker.** Navy carpet, navy curtains and dark paper drink the light. That's what it was like.

## Stage 6: two eras, and somebody in the house (26 December 2026)

**What went in:** a paragraph of memories, and four pictures from the web of things like the ones they had: a bed, a table, a desk, a television. No family photos.

### What we did

| | Step | How | In an app |
| --- | --- | --- | --- |
| 1 | **Eras** | The house is still written down once. A thing can say which era it belongs to; a wall can say what else it's worn | "Was this always here?" is one question per object |
| 2 | **Light for each era** | The newest era has a whole light picture for each time of day. An older one has a patch with only the surfaces that look different, laid over it when it's needed | Automatic. The patch is about a third of the size and one more pass of the baker |
| 3 | **Changing year** | What's different dissolves, speck by speck. Two papers on one wall share out the specks, so they never fight | The same for any house |
| 4 | **Like this one, but…** | Four new pieces from shopping-style pictures and a sentence each | **Very promising.** People can find a picture of something *like* what they had far more easily than a photo of the thing itself, and there's nothing private in it |
| 5 | **Things that move** | Built twice, before and after, out of the same pieces, and each lit where it is. The curtains slide between the two | Curtains, drawers, blinds, cupboard doors |
| 6 | **Kelly** | Balls and tapers melted together, fur drawn in twelve layers, legs that reach for the real floor. She finds her way with the same walls and floors you walk on, so nothing had to be marked up for her | One dog is a set of numbers: height, ears, coat, markings. **Other animals and people are a much bigger job** |

### What we learned

1. **Memory is very good at arrangement.** "The sofa was nearer the living room, the chairs were round the table" fixed a room the photos had got wrong. Photos catch furniture that's been moved for the occasion.
2. **Small facts have consequences, and they're checkable.** With the sofa where he put it, the dining room door had to open right back against the wall. The house argues back when a memory doesn't fit, which is useful.
3. **An era is a short list.** Three things and two papers make it feel like a different year.
4. **Somebody living in it changes it from a model to a home.** The dog did more for that than any piece of furniture.
5. **Test behaviour by living with it, fast.** An hour with the dog takes ten seconds. The first run found her walking through walls when she turned round, and stuck on the stairs. No picture would have shown either.
6. **She's a likeness, not a scan.** Her photo had been destroyed, as promised, before anybody asked for her. So her markings are a guess, and labelled as one. An app should ask "anyone else in this picture you'd like in the house?" *before* it destroys anything.

### Choices, and what else we could have done

| Choice | Why | Instead |
| --- | --- | --- |
| Year and height are one choice | You go back to 1996 as who you were in 1996 | Two menus. More freedom, less feeling |
| One set of surfaces with light patches | The doors, stairs and garden are the same in every year, so they're only stored once | A separate model for each era: simpler, but twice the size for every year added |
| The dog is made by code | Tiny, any size or colouring, and she fits the house's own light | A bought, animated model: quicker for one dog, but not *this* dog, and 5 to 20 MB |

## Stage 7: quick requests, and things to do (26 December 2026)

**What went in:** a dozen messages in twenty minutes, each a memory or a wish, several with a screenshot of the model and something scribbled on it.

1. **A scribble on a screenshot is the best brief there is.** The patio's depth came from a black scrawl over a picture of the lawn: the camera's position was worked out from the fence and the wall in the same picture, then the line was measured. An app should let people draw on what they're looking at, and it already knows where the camera is.
2. **People remember rooms by what changed.** "White in 1996, lime in 2000." Asking "what was different before?" gets more than "what was it like?"
3. **The house has opinions.** Bunks on the door wall meant the door couldn't open as far. Checking that you can still walk everywhere, after every change, finds these.
4. **Waiting is the enemy.** Working out all the light takes an hour and a half; nobody would sit through that for one wardrobe. Now only the rooms that changed are lit again, and everything else keeps the light it had. The product needs this from the start, on a proper graphics card, where it would be seconds.
5. **Things to do make people stay.** Sitting down, a game of Solitaire, a record. Each was half an hour's work, and none of them needed the house to change.
6. **Things people loved are often someone else's.** A print on the wall, three albums. The picture can't be copied while it's in copyright; the music can only come from the visitor's own account, and Spotify's rules say never commercially. A product needs an answer to both: let people hang their own pictures, and license music or leave it to them.
7. **Browsers disagree about the last digit.** The check that the light fits the house failed between two browsers over a rounding difference in a sine. Anything compared exactly has to be rounded first.
8. **Long jobs get interrupted.** The computer doing the light restarted partway and everything was lost, and nobody noticed for half an hour because the log just sat there. Now each piece is kept as it's finished, it carries on where it stopped, and it says how long each one took. The product needs all three.

## Stage 8: the first answers back, and what's over the fence (26 December 2026)

**What went in:** four answers, five more memories, and screenshots drawn on. One link to an aerial picture.

1. **The floor plan was wrong, and only someone who lived there could say so.** An estate agent's plan had a bedroom door a metre out. Nothing in the photos we had contradicted it. A product should treat a plan as a strong guess and ask people to walk through and object.
2. **Placing a mark drawn on a screenshot is arithmetic.** The skirting and door frames either side are known, so the marks can be read off between them. The app could do this the moment the pen lifts.
3. **What's outside can be an impression.** Neighbours' houses are drawn as plain blocks, out of focus, in mist. It takes a minute to lay out from an aerial picture, it isn't a likeness of anybody else's home, and it feels more like remembering than detail would. This should be the default for everything beyond the property.
4. **Bedcovers and posters need a picture that follows the thing.** Everything until now was a repeating material. A pattern now can be laid on cloth, or cut from a sheet of cards.
5. **Things a child looked at every night matter more than their size.** An alphabet along the wall and a patchwork cover say more about the room than the furniture does. Worth asking for by name: what could you see from bed?

## Towards the product

**The heart of it is the home file** (`src/home/types.ts`). Everything before it is reading; everything after it is automatic.

- **Already general:** the builder's rooms, walls, openings, slopes, blocks and ground, the light, the walking, the views. **Still particular to this house:** a staircase that turns right at the top, roof planes typed in by hand.
- **The bottleneck is step 4**, matching points between photos and plan. Worth trying first: a vision model proposes the matches, the solver throws out the bad ones, and the person sees only the overlay.
- **Ask for things in the order that helps:** a floor plan (old listings are often still online), then one wide photo per room showing a corner with floor and ceiling, then video. If someone can still visit, a phone's lidar scan replaces steps 2 to 5.
- **A house nobody can visit is the normal case.** That's what makes this different from a scanning app, and why the questions matter.
- **Privacy is a pillar, not a policy page:** see `docs/PRIVACY.md`. Photos are read for context and then destroyed, and people are only recreated with permission.
- **Rights:** listing photos belong to agents and maps to Google, so use them to measure and don't show or store them in what's shared. Somebody else probably lives there now: homes should be private by default, and exact addresses kept out of anything public.

### What eras still need

They're built (stage 6) for things and wall coverings. A bricked-up arch or a front door that was replaced would need openings to have eras too. A **moment** is an era plus a time of day, people and something that happens: the next idea to try.
