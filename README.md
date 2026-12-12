# Last Year’s Town

**[Play in the browser](https://draphael89.github.io/last-years-town/)** · [Single-file edition](https://draphael89.github.io/last-years-town/Last%20Year%E2%80%99s%20Town.html)

Every spring the World Tree grows a fresh copy of Plum Street. One tap per address, says the charter. The people downstairs have a receipt.

You’re Nell, the hare paid to board up the empty houses. Descend the well. Dodge through a shot to steal its trick. Change direction and press dodge again in the air to send a letter back. The first time you meet a hare with your old scarf, take a look at what she’s carrying.

## First trip

- Press **E** by the well to go straight down. To learn a return in safety, press **H** in the village.
- Test both tools on the brass duck. The dial compares seven seconds of damage with the pace you’ll need at the First Tap.
- Watch your last few rounds. Tap reload on the gold notch for a faster refill and a stronger next shot.
- Compare the next deliveries before taking the mill or the orchard. In the rain, turning through Pella’s sealed letter lets you take both gifts from a parcel.
- A year ends when Nell loses her last heart, hands in her keys or settles the charter. The last two streets and the people who came home survive in this browser. Reloading mid-run returns you to the village. Local files and the website have separate saves.

## Controls

| Action | Keyboard and mouse | Gamepad |
| --- | --- | --- |
| Move | WASD | Left stick |
| Aim and fire | Hold left mouse or arrow keys | Right stick |
| Fire with automatic aim | Hold J | Right trigger |
| Dodge, then turn | Space or right mouse | A or right bumper |
| Use | E | X |
| Board, brace or pry | F | B |
| Swap | Q | Y |
| Reload | R | Left bumper |
| Satchel | I | View |
| Pause | Esc | Start |

On a touchscreen, turn the device sideways. Drag the left stick to move and the right to shoot. Tap Nell’s portrait for the satchel. Sound, music and camera shake have separate switches in pause.

## Development

With Node 24 installed, run `npm ci` and `npm run dev`. Use `npm run check` to typecheck and run the simulation tests. `npm run build` writes the site and a portable HTML copy to `dist/`. The Pages workflow deploys a checked build from `main`.

The game runs at a fixed 60 simulation steps per second on a 512 × 288 playfield. Phaser handles the canvas and browser lifecycle. The simulation in `src/game` also runs in Node. The art in `src/assets` is checked in. Regenerate the atlas and backgrounds with `npm run art`. Nell’s layered animation source is in `art-source/`.

Browser fixtures use Playwright’s Chromium headless shell. Set `BB_CHROMIUM` to the shell executable, `BB_SCRATCH` to an output directory and `BB_URL` to your dev server with `?lab` for a fixture such as `node tools/express.mjs`. For a production smoke test use `node tools/live.mjs` with `BB_URL` set to the production page. The latter plays with normal controls in an isolated browser context.

Original game and art. The browser build includes third-party notices for Phaser, Jersey 10 and Silkscreen.
