[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/Ikball53/saffron-canyon-gp/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/Ikball53/saffron-canyon-gp/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

# Saffron Canyon GP

Eight karts. Three laps. One very rude sunset.

A single-file, zero-dependency kart racer set in a red-rock canyon at golden
hour: stone arches over the track, a turquoise river bend, hot-air balloons
over the mesas, flowering cacti and lantern-lit straights. You start eighth
on the grid against seven named rivals with rubber-band AI, fight through
the pack, grab item boxes, drift the hairpin for boost, and take the
chequered flag under the gantry.

Everything is drawn with Canvas 2D vector shapes at runtime — there are no
image, font or audio assets, and the game makes zero network requests.
Engine and effects sound is synthesized with WebAudio.

## How to play

Open `game/index.html` in any desktop browser. No build step, no server.

| Action | Keys |
| --- | --- |
| Steer | `←` `→` or `A` `D`, or hold the left/right side of the mouse |
| Accelerate | `↑` or `W` (or hold the mouse) |
| Brake | `↓` or `S` |
| Drift | Hold `SHIFT` while steering, release for a boost |
| Use item | `SPACE` (or `E` / `X`) |
| Pause | `P` or `Esc` |
| Restart | `R` |
| Mute | `M` or the ♪ button |

Items: **Sun Pepper** (turbo), **Cactus Shield** (spin anyone who bumps
you), and **Dust Devil** (spin the rival ahead). Item boxes respawn, and
the item you get depends on your position — leaders get shields, the back
of the pack gets speed.

## Screenshot / demo modes

- `game/index.html?shot=grid|pack|drift|finish` — deterministic stills
- `game/index.html?demo=1` — the kart drives itself

## Entry layout

- `game/index.html` — the whole game
- `screenshots/` — four 1280×480 renders (cover first)
- `main.ts` — Node entrypoint: stages `game/` + `screenshots/` into the
  output directory (`MAKEFUN_OUTPUT_DIR`, else `/output`) and writes
  `dossier.json` built by the vendored kit in `vendor/makefun-game.ts`

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

MIT licensed.
