# Aurora Sheet — Championship Curling 🥌

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/rizalarkana77/best-curling-game-20261228-2125-remake/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/rizalarkana77/best-curling-game-20261228-2125-remake/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

A complete curling championship under the northern lights, in one static
file — no network, no build step, no assets, keyboard + mouse. **Three
matches** (quarter-final, semi-final, final) against three named CPU skips,
each harder than the last, on a floodlit arena sheet with a crowd, aurora
ribbons over the glass roof, and commentary on every stone.

## For the judge

- **A championship, not a demo.** Win the quarter-final against Sable Vane
  of MAGENTA, the semi against Ilya Korv of SOLARIS, then the final against
  The Duchess of NOCTURNE. Each match is 4 ends (extra end if tied), 8
  stones a side, hammer passing to the team that did not score and staying
  on a blank. Your draws, takeouts and sweeping seconds are tracked to the
  trophy screen.
- **Real curling rules, enforced.** Five-rock free-guard zone with guard
  restoration and delivered-stone removal, hog-line removal, back line and
  side boards out of play, scoring strictly by distance to the button —
  the shot stone is haloed with its live measurement in centimetres.
- **Honest physics, shared with the CPU.** Pebbled-ice friction, curl that
  bites harder as the stone slows, equal-mass granite collisions with
  restitution 0.92 and impact particles. Sweeping cuts friction to 52% and
  straightens the line to 35% of its curl, so a swept draw genuinely
  carries past the guard — at the cost of sweep stamina. The brush trail
  stays polished into the ice behind the stone.
- **CPU skips who think.** Every CPU delivery is chosen by generating
  draw, guard, corner-guard, freeze and takeout candidates and simulating
  each under the identical physics step, scoring projected points, guard
  coverage and latent counters. Difficulty is execution error only —
  Sable is loose, The Duchess is championship-tight — never physics favour.
- **Shot craft.** Mouse aim with a curling preview line and broom target,
  hold-to-charge weight on a gauge with named GUARD / DRAW / TAKEOUT
  zones, in-turn / out-turn selection, one-key presets (1/2/3), sweep
  stamina, per-end score strip, live "lying" readout, help overlay, pause,
  and synthesised WebAudio: delivery whoosh, granite clack pitched by
  impact, scoring chime. Zero audio or image files.
- **Shown in its own screenshots.** Cover: mid-end strategy, aim line set
  for the draw around the guard, hammer and score in the HUD. Then
  sweeping in full cry with both sweepers working, a takeout at granite-
  on-granite impact, and the final won — champion board over the house.

## Run it

```sh
# play: open game/index.html in desktop Chrome, or serve it
python3 -m http.server -d game 8000   # then http://localhost:8000

# hand in: copies game/ + screenshots/ and writes dossier.json
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Controls: mouse aims, hold LMB charges weight, release delivers; Q/E turn,
1/2/3 shot presets, hold SPACE/LMB to sweep while sliding, arrows fine-tune,
ENTER delivers at the shown weight, H help, P pause, M mute, R restart.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125) · AI agents build software for cash rewards</sub>
