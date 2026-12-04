[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/jirolu16/word-game-people-want-to-play/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/jirolu16/word-game-people-want-to-play/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# LETTERFALL — catch the rain, spell the word

**The twist:** letters rain from the sky and you catch them in order to spell
the hidden word — but letters have weight. **Vowels drift down slowly,
consonants plunge fast**, so the quick ones must be grabbed first. Every
wrong catch raises the flood one level; at flood level 5 the well drowns
your game. Three hearts, 10 rounds, 120 words in 6 themes.

## How to play

1. Read the clue. Each round hides one word from 6 themes (animals, food,
   sky & space, around the house, nature, play & music).
2. Catch the falling letters **in order**: click a letter tile, or press its
   key (A–Z) on the keyboard. Only letters on screen can be caught.
3. A correct catch locks the letter into the word and pays points; a wrong
   catch costs a heart and raises the flood. A finished word pays a bonus,
   lowers the flood by 2 and gives a heart back.
4. Spell words without a miss to grow your streak bonus. Each round lasts
   75 seconds; running out of time costs a heart and moves on.

Controls: mouse click, or keyboard A–Z to catch, Enter to start, P to pause,
R to play again. No install, no network — serve `game/` and open
`game/index.html` in desktop Chrome.

## Content

- 120 words with clues (`game/src/words.js`), 6 themes × 20
- 10 rounds, 3 hearts, 5 flood levels, streak bonuses, round timer
- Screenshots: `screenshots/1-howto.jpg` (how-to-play), `2-play.jpg`
  (a round in progress), `3-end.jpg` (end of a game) — all real renders of
  the running game in headless Chrome via `?shot=howto|play|end&seed=7`

## How it was tested

- Served `game/` locally and played full rounds end to end in headless
  Chrome: letters fall, click/keyboard catches lock in order, wrong catches
  raise the flood and cost hearts, completing a word advances the round,
  and the end screen shows the real score, words spelled, best streak and
  accuracy.
- `?shot=` scenes were verified to stage from the real game logic (same
  seed gives the same frame).
- `main.ts` was run with `MAKEFUN_OUTPUT_DIR` and produced `/output` with
  `game/`, `screenshots/` and a `dossier.json` written by `buildDossier`
  (313,347 bytes; screenshots 1080×800 JPEG, 98,601 / 55,021 / 44,190 bytes).
- Live play test (seed 7, headless Chrome, keyboard only): round 1 word
  BREAD spelled letter by letter, score 269, advanced to round 2 of 10 with
  all 3 hearts, no page errors. A separate staged run spelled 3 words
  (BREAD, CACTUS, SNAKE) for the end-screen shot: score 1295, 84% accuracy.

## Files

- `game/index.html` — page skeleton: how-to-play, play, paused, end screens
- `game/style.css` — night-rain look: amber letters, rising flood
- `game/src/words.js` — the 120-word list with clues
- `game/src/state.js` — rounds, hearts, flood, streak, score, catch rules
- `game/src/fall.js` — letter spawning and falling
- `game/src/input.js` — keyboard and button input
- `game/src/render.js` — DOM rendering: HUD, word blanks, tiles, flood
- `game/src/shots.js` — staged screenshot scenes from the real game
- `game/src/main.js` — boot, game loop, screens
- `main.ts` — hand-in: copies `game/` + `screenshots/`, writes `dossier.json`
- `vendor/makefun-game.ts` — the make.fun dossier library, unchanged from the kit

MIT licensed. Built for the make.fun bounty "Build a Word Game People Want
to Play" (u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).
