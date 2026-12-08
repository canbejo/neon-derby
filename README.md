[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/canbejo/neon-derby/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/canbejo/neon-derby/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

Built for [make.fun](https://make.fun/bounty/best-soccer-game-20261207-1600).

# NEON DERBY — 90-Second Street Cup

Top-down 5v5 floodlit arcade soccer built as a single-file, zero-dependency, completely offline HTML5 Canvas + WebAudio game. Take command of **SOLAR SC** (Coral) against **CYBER FC** (Cyan) in a fast, tactical 90-second match powered by **Momentum Surge**.

## Rules

- **5v5 Format:** Each squad fields a Goalkeeper (`GK`), Anchor Defender (`DEF`), two Wide Midfielders (`MID`), and a Striker (`FWD`).
- **90-Second Match Clock:** Real-time 90-second match displayed as `00:00` to `90:00` match time (1 real second = 1 match minute).
- **Golden-Goal Overtime:** If scores are level at `90:00`, the match enters sudden-death **Golden Goal Overtime** where the next goal wins the cup immediately.
- **Restarts:** Crossing the touchline awards a **Throw-In**; crossing the goal line off an attacker awards a **Goal Kick**; crossing the goal line off a defender awards a **Corner Kick**.
- **Momentum Surge:** Sustained possession in the opponent's half, crisp completed passes, clean tackles, and shots on target charge the **Momentum Meter**. Reaching 100% triggers an 8-second **Momentum Surge** with boosted sprint speed, faster stamina recovery, higher shot power, electric pitch-edge neon glow, motion trails, and crowd confetti.

## Controls

| Input | Action |
| --- | --- |
| `W` `A` `S` `D` or Arrow Keys | Move the highlighted controlled athlete |
| Mouse Pointer | Aim passes, through-balls, and shots (live passing-lane arrow & target reticle) |
| Left Click or `Space` | Tap to pass to the aimed teammate or switch when off-ball; hold to charge a power shot |
| `Shift` | Sprint (uses stamina; recovers when jogging or resting) |
| `E` or Right Click | Tackle / pressure lunge to dispossess an opponent |
| `P` | Pause / Resume match |
| `R` | Instant match restart |
| `M` | Mute / Unmute synthesized WebAudio sound effects |

## Key Features

- **Tactical 5v5 AI:** Dynamic formation anchors that shift with ball position, off-ball support runs into diagonal passing channels, pressing and marking defenders, and angle-bisecting diving goalkeepers across three difficulty tiers (`Street`, `Pro`, `Legend`).
- **Mouse-Aimed Passing & Ball Physics:** Live passing-lane trajectory arrow and lead-target diamond, turf rolling friction, vertical lob/bounce height (`z`), Magnus spin curve, elastic goal-post bounces, and rippling goal nets.
- **Designed Top-Down Athletes:** Distinct team kits (Coral vs Cyan plus high-contrast goalkeeper kits), animated running cleats, shorts, jersey numbers, varied skin tones and hairstyles, directional facing chevrons, and stamina gauges.
- **Synthesized WebAudio:** Procedural kicks, turf tackles, post clangs, referee pea-whistles, Momentum Surge synth sweeps, crowd swells, and goal fanfare stings with instant mute toggle.
- **Full-Time Trophy Summary:** Match result panel with vector Street Cup trophy, scorers timeline, comparison stat bars (shots, shots on target, possession, passes, tackles, surges), and automatically calculated **Player of the Match**.
- **Accessibility & Polish:** Keyboard-focusable controls, pause/restart support, `prefers-reduced-motion` adaptation, and clean `1280x800` responsive stage scaling with zero overlapping elements.

## Running Locally & Deterministic Screenshot States

Open `game/index.html` directly in any desktop browser (no build step or network connection required).

Deterministic preview states for `1280x800` capture:

- `game/index.html?shot=start&seed=1` — Start screen over floodlit pitch with crests, difficulty selector, controls, and Kick Off button.
- `game/index.html?shot=play&seed=1` — Mid-match diagonal attack during active **Momentum Surge** (carrier highlighted, passing lane arrow, electric pitch-edge glow, motion trails, crowd confetti, scoreboard/clock/momentum HUD).
- `game/index.html?shot=end&seed=1` — Full-time trophy and match statistics summary panel over the pitch.

## Building the Dossier Output

Requires Node 22+ (zero npm dependencies):

```bash
mkdir -p /tmp/out-soccer && MAKEFUN_OUTPUT_DIR=/tmp/out-soccer node main.ts
```

This copies `game/` and `screenshots/` to `MAKEFUN_OUTPUT_DIR` (default `/output`) and generates canonical `dossier.json` via `./vendor/makefun-game.ts`.

## License

MIT — see [LICENSE](LICENSE).
