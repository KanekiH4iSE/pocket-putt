# Gravity Golf (`pocket-putt`)

Minimalist 3D mini golf on floating islands. Walls bounce, black holes pull, boosters launch, spinners swat, portals teleport, and every edge is a cliff.

Single-file web app built on [three.js](https://threejs.org): open `index.html` in a browser and play.

## Features

- **18 holes** in two courses: Front nine (each hole introduces one mechanic) and Back nine (hard combos), plus single-hole practice.
- **Mechanics:** ricochet walls, bumpers, wind tiles, boosters, ice, sand, water, black holes, repulsors, rotating spinners and three portal pairs.
- **Slingshot aiming:** drag back from anywhere and release. A short trajectory preview shows the first bounce.
- **Local party:** 2 to 4 players on one device, taking turns.
- **Online:** room codes, live ghost balls, quick reactions and a shared scorecard. Uses the claude.ai artifact `room` capability, so it only works when the page is hosted as a Claude artifact.
- **Level editor:** paint tiles on a grid, then play-test, save to "My levels" or share as a level code.
- Scorecard with birdie/par/bogey labels, best scores saved in `localStorage`, procedural WebAudio sound.

## Controls

| Action | Input |
| --- | --- |
| Aim and shoot | Drag back, then release |
| Rotate camera | `Q` / `E` or the bottom bar |
| Zoom | Mouse wheel |
| Restart hole | `R` |
| Scorecard | `C` |

## Project layout

```
index.html        built, self-contained game (what you deploy)
src/app.html      page template: UI, rendering, game flow, multiplayer, editor
src/phys.mjs      physics: tile collisions, spinners, wells, boosters, portals
src/levels.mjs    the 18 built-in holes
src/solve.mjs     brute-force shot solver that checks every hole is beatable
build.py          inlines phys.mjs and levels.mjs into src/app.html → index.html
```

## Develop

```bash
python3 build.py            # rebuild index.html
node src/solve.mjs          # verify all holes (or: node src/solve.mjs 17 for one hole)
python3 -m http.server      # then open http://localhost:8000
```

### Level format

Each hole is a list of strings, one character per tile:

| Char | Tile | Char | Tile |
| --- | --- | --- | --- |
| `.` | void (cliff) | `_` | floor |
| `#` | wall | `o` | bumper |
| `> < ^ v` | wind | `e w n s` | booster (east, west, north, south) |
| `=` | ice | `:` | sand |
| `~` | water | `g` | black hole |
| `r` | repulsor | `x` | spinner |
| `A`/`a`, `B`/`b`, `C`/`c` | portal pairs | `S` / `H` | tee / hole |

## Deploy

`index.html` is static: GitHub Pages, Vercel or Netlify all work. Online multiplayer needs the claude.ai artifact runtime. Solo, local party and the editor work anywhere.

## License

MIT
