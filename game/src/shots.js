// Screenshot scenes behind ?shot=howto|play|end (with &seed=N).
// Each scene drives the REAL game forward — real rounds, real catches, real
// falling tiles — then freezes one frame, so the picture is what a short
// game really looks like and the same seed always gives the same frame.
import { beginRound, catchLetter, createGame, currentWord } from './state.js';
import { createFaller, findTileByLetter, spawnTile, stepFaller, takeTile } from './fall.js';

const STEP = 1 / 60;

/** Run the rain for `seconds`, letting the spawner drop tiles. */
function rainFor(faller, game, seconds, well) {
  const steps = Math.round(seconds / STEP);
  for (let i = 0; i < steps; i += 1) {
    stepFaller(faller, game, STEP, well.width, well.height);
  }
}

/** Catch the next needed letter from the rain, waiting for it to spawn. */
function catchNextFromRain(faller, game, well) {
  for (let tries = 0; tries < 600; tries += 1) {
    const wanted = game.deck[game.round].word[game.caught];
    const tile = findTileByLetter(faller, wanted);
    if (tile) {
      takeTile(faller, tile.id);
      catchLetter(game, tile.letter);
      return true;
    }
    stepFaller(faller, game, STEP, well.width, well.height);
  }
  return false;
}

/**
 * Stage a scene and return the screen to show plus the game and faller to
 * draw. `well` is the measured size of the well element.
 */
export function stageShot(name, seed, well) {
  const game = createGame(seed);
  const faller = createFaller(seed);

  if (name === 'play') {
    // Mid-round 1: spell the first 3 letters, miss once on purpose so the
    // feedback line and one flood level show, then let the rain fill in.
    beginRound(game);
    rainFor(faller, game, 3, well);
    catchNextFromRain(faller, game, well);
    catchNextFromRain(faller, game, well);
    catchNextFromRain(faller, game, well);
    // One deliberate wrong catch: a decoy letter, to show the flood rising.
    const decoy = faller.tiles.find((t) => t.letter !== game.deck[game.round].word[game.caught]);
    if (decoy) {
      takeTile(faller, decoy.id);
      catchLetter(game, decoy.letter);
    }
    rainFor(faller, game, 2, well);
    // Guarantee a lively well for the picture: top the rain up to 8 tiles
    // and spread them down the well so none is half-clipped at the top edge.
    while (faller.tiles.length < 8) spawnTile(faller, game, well.width);
    faller.tiles.forEach((tile, i) => {
      tile.y = 25 + (i % 4) * 85 + Math.floor(i / 4) * 40;
    });
    game.timeLeft = 58;
    return { screen: 'play', game, faller };
  }

  if (name === 'end') {
    // Play rounds 1-3 cleanly, then run out of hearts on round 4 so the end
    // screen shows a real finished game with a real score.
    beginRound(game);
    for (let round = 0; round < 3; round += 1) {
      const word = currentWord(game).word;
      for (let i = 0; i < word.length; i += 1) catchNextFromRain(faller, game, well);
    }
    // Three wrong catches in a row end the game. The bad letter is picked
    // from Q, X, J — none of the 120 words starts with one of them as its
    // next letter here, and it is checked against the wanted letter anyway.
    for (let i = 0; i < 3; i += 1) {
      const wanted = game.deck[game.round].word[game.caught];
      const bad = ['Q', 'X', 'J'].find((l) => l !== wanted);
      catchLetter(game, bad);
      rainFor(faller, game, 1, well);
    }
    return { screen: 'end', game, faller };
  }

  // Default: how-to-play, with a little rain already falling behind it.
  beginRound(game);
  rainFor(faller, game, 2, well);
  return { screen: 'howto', game, faller };
}
