# Driftforge changelog

Newest build first.

## Build 351 (0.351) - 2026-12-08

- The game starts in about half the time. On the test machine Pixel art is up in about 5 seconds (was 9) and Diorama in about 8 (was 18)
- Large bases run smoother: the 3D view does about a quarter less work each frame, with the same picture
- Diorama: grass, rock, sand and worn metal now come from photographs, under a photographed sky
- New setting, Diorama detail: Full, or Light, which turns off reflections, glow and lens blur for weaker graphics cards
- On Windows the game keeps a checked copy of its own files in its user folder; most of the faster start comes from that

## Build 333 (0.333) - 2026-12-08

- New look for the 3D view on a desktop: Diorama. The world drawn as a small model under daylight, with worn metal and paint, soft shadows, reflecting water and a slight lens blur
- Turn it on in Settings > Look. The game saves and starts again to switch, and a start in the Diorama look takes about twice as long
- Pixel art stays the default, and it is the only look on iPad
- Diorama needs a newer graphics card. Where it cannot run, the game says so and stays in Pixel art
- Build-menu pictures and travel scenes keep the Pixel art look in both

## Build 321 (0.321) - 2026-12-08

- - Biome borders blend over a wider band: two to three tiles each side instead of about one, with larger, looser lobes.
- - Steps between ground levels no longer run as a staircase: corners that stick out are cut and corners tucked in are filled, so a diagonal step runs straight (3D view). Tiles with a building or ore on them stay square, and the ground squares up under anything you build on a step.

## Build 319 (0.319) - 2026-12-07

- - New: after you place a tunnel, bridge or bore entry, the game offers the finished pair. A ghost exit shows at the farthest legal tile straight ahead; press T or tap the chip beside it to build it. Placing the exit by hand still works as before.
- - Biome borders are softer: the ground blends from one biome to the next in an uneven band instead of a staircase of tiles, and the dark line along those borders is much quieter. Cliffs and shorelines keep their edge.
- - Cinematic view now visits other bases with four or more buildings (it was eight), so small outposts get filmed.

## Build 308 (0.308) - 2026-12-07

- - Cinematic view: belt shots now follow the busiest stretch of a line and keep the machines it feeds in the middle of the picture, instead of drifting over open ground.
- - Cinematic view: a lost flight no longer shows a line during the film. Breakdowns and other warnings still do.

## Build 306 (0.306) - 2026-12-07

- - New: Cinematic view. Leave the game alone for 3 minutes and the camera takes over, with slow push-ins, orbits, belt and rail glides and a pull-back to the globe, showing off your factory with the interface hidden. Start it at once with K or from the pause menu.
- - Any key, click, scroll or mouse movement ends it and puts the view back exactly where you had it. That first input does nothing else.
- - The factory keeps working while it plays, and a paused game stays paused.
- - Settings has a new row, "Cinematic view after": Off, 1, 3, 5 or 10 minutes.

## Build 298 (0.298) - 2026-12-04

- - New landmark, the Institute (one per Homeworld, unlocked by Methodical Study): Study Benches and Research Labs within 16 tiles of it are its intake docks. Existing saves keep studying as before until you build one.
- - Standing projects at the Institute: pick one and feed it a small stream of items for a bonus (for example Deep Survey: +10% extraction of one ore). Running dry only removes the bonus.
- - The Command Hub and the Institute grow by era, from a landing site to a township, a city and a capital. A second standing project opens in the Orbital era and a third in the Asteroid Industry era.
- - Flow on Limiters and splitters can be set to any ten items a minute, not just Low, Medium and High.
- - Fixed: a machine fed through a Limiter at or below what it takes no longer strains or breaks down.
- - Conveyors draw a quarter of the power they did (four tiles to the kW).
- - Combustion research costs about half what it did.
- - Play log: the game keeps notes on how you play (research unlocked, panels opened, time played) in a file on this computer to help balance it. Nothing is ever sent anywhere; switch it off in Settings.
- - The Settings list scrolls, so Done is always reachable on small screens.

## Build 268 (0.268) - 2026-12-04

- - The homeworld globe is now drawn at the map's true size: one full spin brings you back to the Hub. You can zoom out further to see the whole globe.
- - By-product side port: Mk III and Mk IV Smelters, Assemblers and Fabricators give Slag or Offcuts from a small port on their right side. It is optional and never slows the machine; belt it into a Smelter to re-melt Slag into Glass or Offcuts into Iron Plate.
- - Analyst Droids now advise Flow settings: findings name the Splitter or Limiter and the step to set, with a one-click Fix, and warn about machines that are about to overheat or run short.
- - New research, Machine Learning: Analysts can set Flow themselves for the kinds you allow. They make fewer mistakes with practice and with the new endless research Training Sets, and correct any mistake themselves.

## Build 257 (0.257) - 2026-12-04

- - The homeworld wraps around: pan far enough in any direction and you come back to your base. Existing saves keep everything where it was.
- - New sounds for building, upgrading, research, launches, trains and power, with a quiet background ambience for each kind of base.
- - Background music, different every session and for each kind of base. A new Music slider in Settings sets its volume.
- - Flow settings on splitters: set the whole piece to Low (30 a minute), Medium (60), High (120) or Full to stop machines being over-fed.
- - New Limiter conveyor piece (Logistics): a single lane piece with the same Flow settings.
- - Belt arrows slow down and stop where a line is backed up.
- - Click a belt to light up the path its items take from there to the Hub.
- - Mk II conveyors are steel blue instead of green, and tier marks on belts and buildings are much quieter.
- - A marker at the edge of the screen points to the Hub when it is out of view; click it or press H to jump back.

## Build 236 (0.236) - 2026-12-04

- The homeworld is round: zoom out in 3D and it curls into a globe with stars behind it. "Round worlds" in settings turns it off.
- Unexplored land is a pale grey mist, so it no longer looks like space.
- Hyper Rail (optional): Rail Track, Loading Docks and District Hubs that grow from Hamlet to City, with Burner, Electric, Maglev and Fusion engines.
- Rockets stand on their pads in 3D and lift off from your own world; cargo and fuel go by weight, and rocket fuels can be researched.
- Much more tech: endless research tracks, a fourth era (Fusion Plant, Prospector Rig, Nullstone), Prospector and Builder Droids, and Mk IV tiers.
- Research costs far more, by era, so it can no longer be cleared in minutes at 4x.
- A machine with no power goes dark, and its hover tip says why and what to do.
- Drag with nothing in hand to move the view.
- Pin recipes from any recipe row: they sit beside the build rail and open as cards with live needs.
- The study strip says why a study is stuck.
- Future unlocks are hidden in the tech tree and codex until you reach them.
- Fixed: shapes in the 2D view that vanished, with errors, far from the map's centre.

## Build 200 (0.200) - 2026-12-03

- A much slimmer interface: menus and text now take about a twelfth of the screen, where they took half.
- The top bar is two small clusters. Stock shows up to 8 chips, what the goal needs first; +N lists the rest by name.
- The goal is one line with a progress bar. Hover it for the full list, or click GOAL to keep it open.
- The build menu is a narrow rail: click a tab and its cards fly out, take one and they fold away. A gold pill under the rail names what is in hand; number keys still pick from the lit tab.
- The info panel (Guide, Research, Space, Stats, Selected) stays hidden until you press Info or I, or select a building.
- The key list along the bottom is gone: a short hint shows when you take a tool, and ? or F1 opens every key.
- The Guide writes out only your next step; the rest of its help is in topics that open one at a time.
- Smaller minimap, and messages now appear at the bottom centre.

## Build 198 (0.198) - 2026-12-03

- The build menu is now a column on the left of the screen and only shows what you can build; research adds cards and tabs as it unlocks them.
- Conveyors: click once to start a lane, move the mouse, click again to lay it (dragging still works). The placer is steadier: small mouse wobbles no longer bend the lane or flip the preview.
- Build straight onto a lane: a building replaces the belts under it, a splitter dropped on a belt takes its direction, and a belt laid over an older belt upgrades it.
- Splitters, Sorters and the rest of the family now feed a belt that turns right at the exit: no straight piece needed first.
- New Fan Splitter (3 x 3, Lane Balancing): two lanes in, five out (three ahead, one out of each side), equal shares of every item.
- Placement arrows are clearer: a proper arrow with a shaft, and yellow marks on every edge a piece hands items out of.
- The world network: Route Pads, Landing Pads and Relay Beacons carry cargo between worlds on set routes, with a network screen (N) and a new world, the Pale Moon.
- Era 3: the Orbital Yard, Truss Segments, the Catch Cradle, orbital mirrors and three launch doctrines to choose between.
- Something out there has started to take an interest in what you build.
- iPad and tablet layout: finger-sized buttons, a sliding side panel, Pencil hover and trackpad gestures.
- Fixed: buildings going missing after switching from 3D to 2D and back.

## Build 159 (0.159) - 2026-12-01

- Load overlay (O or the Load button): lanes and buildings tinted grey, green, yellow or red by how hard they work.
- Over-fed machines now strain: they smoke as a warning and can break down to a trickle. A balanced line never strains.
- Repair broken machines by hand, or research Repair Droids to fix them for you.
- Soot Press: turns Scrubber Soot into Carbon - 4 Scrubbers feed 1 Press, which fuels 2 Burners.
- Machines now run at exactly their recipe rate, so balanced lines are truly balanced.
- Breakdowns can be switched off in Settings.

## Build 152 (0.152) - 2026-12-01

- New 3D launch: watch your rocket lift off from the hub in a cloud of pixel smoke, arc into space and land on the new world.
- New look for buildings: moving parts, chimney smoke, robot arms, and status lamps (green working, amber waiting, red blocked).
- Ore now looks like part of the ground: stained soil, crystal outcrops and veins in rock, outlined when you place an extractor.
- Belt tiers show on the belt sides; the homeworld is lit warm and asteroids cold.
- New logo, game icon, and loading screen.
- Two-finger twist turns the 3D view on touch screens.
- Travel scenes can be set to Full, Short or Off in Settings; any key skips.

## Build 143 (0.143) - 2026-12-01

- Splitter family: Fork, Ratio Splitter (exact patterns like 1:2 or 1:1:2), Merger and Lane Balancer, all with Mk I to III.
- Smoke and clean air: smelters and burners pollute, solar dims and rich ore wears; Scrubbers and Carbon Capture towers fix it (hold E to see the smoke layer).
- New games get scattered ore veins: every ore tile can be reached without paving over ore.
- Hide the side panel with I or its button for a full-width view.
- A top-bar button switches between the 3D and the classic 2D view.
- Mk III belts now carry exactly 720 items a minute.

## Build 131 (0.131) - 2026-12-01

- First public build of Driftforge.
- 3D view you can rotate, with a pixel-art look (Settings > View, Pixel size).
- A planet-sized homeworld with biomes, mountains, rivers and lakes; M opens the map.
- Fog of war: Survey Droids map the dark and find rich veins, wrecks and data caches.
- Power grid: pylons, burners, solar, grid masts and flywheel yards; long lanes need power.
- Belt bridges over water, bore tunnels through rock, and the Excavator.
- Stacked lanes: run belts one storey up and change layer with Lifts (L to switch).
- Upgrade tiers Mk I to III for every building; rows of extractors work as mining lines.
- Five new ores with poor, normal and rich patches.
- A full tech tree screen with eras 1 and 2, research labs fed by belts, and study queues.
- Flow trace (F): see where every lane goes, its rate, splits and bottlenecks.
- Analyst Droids patrol your base and list what holds your lanes up, with Show and Fix.
- Exact ratios: every lane and machine tier is a clean multiple, a Mk I lane carries 360/min.
- Build menu with pictures, three save slots, pause and speed controls, touch controls.
- This game now updates itself: you will be offered each new build with its changes.
