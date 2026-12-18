# Lantern Ledger — a lantern-lit card duel

[![make.fun bounty](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/pikaqiupikaqiupikaqiu-cell/lantern-ledger/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/pikaqiupikaqiupikaqiu-cell/lantern-ledger/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

A complete, original card game built for make.fun's
"Make the best card game" bounty (`best-card-game-20261218-0000`).

Every debt in the night market is written in lamplight. Duel five Ledger
Keepers, settle each account card by card, and draft a stronger deck as
you go.

## How to play

Open `game/index.html` in a desktop browser. It works fully offline,
including from `file://` — no server, no network requests, no external
assets. All art is CSS and emoji; all sound is synthesised with WebAudio.

- **Energy:** you start each turn with orbs that grow from 3 to 6. Click a
  card (or press `1`–`7`) to pay its cost (top-left) and play it; its big
  number is its value. `Space` ends your turn.
- **Four suits, 28 card designs:** ♨ Ember strikes, ≋ Tide guards and
  drains, ❦ Grove mends, ✦ Gale is swift and wild. Effects: strike,
  shield, mend, kindle (draw + energy) and drain.
- **Combos:** three different suits in one turn trigger **Harmony**
  (3 damage, mend 3); three of one suit trigger a **Flush** (5 damage).
- **Campaign:** five keepers with rising life totals and smarter AI —
  from Pip the Candle Clerk to The Ledger Keeper. Win a duel and draft
  1 of 3 cards into your deck. Lose and the lamps go dark.
- **Difficulty:** Story, Standard or Expert on the title screen.
  Score, best score (local), sound toggle (`M`) and help (`H`) included.

## Repository layout

- `game/index.html` — the whole game (single file, inline CSS/JS).
- `main.ts` — Node 22 entry point: copies `game/` and `screenshots/` to
  `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` via the
  vendored make.fun library.
- `vendor/makefun-game.ts` — make.fun's library, copied unchanged from the kit.
- `screenshots/` — 4 screenshots of the game running in Chrome (title,
  mid-duel with both hands and life totals, win screen, loss screen).
  Regenerate with `game/index.html?shot=title|play|win|loss`.

## Run the hand-in locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Requires Node.js 22.18 or later.

## Licence

MIT — see `LICENSE`.
