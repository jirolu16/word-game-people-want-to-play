// The falling letters: spawning and motion inside the well.
// Each spawn is either a letter the word still needs (so the player can
// always finish) or a decoy drawn from the rest of the alphabet. Vowels
// drift, consonants plunge — see fallSpeed in state.js.
import { fallSpeed, nextLetter, spawnInterval } from './state.js';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const TILE_WIDTH = 54;

/** A fresh spawner for a round. */
export function createFaller(seed) {
  let s = (seed ^ 0x9e3779b9) >>> 0;
  return {
    tiles: [], // { id, letter, x, y, speed, needed, el }
    timer: 0.4,
    nextId: 1,
    rand() {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    },
  };
}

/** Letters of the current word not yet caught, in the order they are needed. */
function remainingLetters(game) {
  const entry = game.deck[game.round];
  return entry.word.slice(game.caught).split('');
}

/** Pick the next letter to drop: mostly a needed one, sometimes a decoy. */
export function pickSpawnLetter(faller, game) {
  const remaining = remainingLetters(game);
  if (remaining.length === 0) return null;
  if (faller.rand() < 0.62) {
    // A needed letter, weighted toward the very next one.
    return faller.rand() < 0.6 ? remaining[0] : remaining[Math.floor(faller.rand() * remaining.length)];
  }
  return ALPHABET[Math.floor(faller.rand() * ALPHABET.length)];
}

/** Drop one tile at a random x across the well. */
export function spawnTile(faller, game, wellWidth) {
  const letter = pickSpawnLetter(faller, game);
  if (letter === null) return null;
  const maxX = Math.max(0, wellWidth - TILE_WIDTH);
  const tile = {
    id: faller.nextId,
    letter,
    x: Math.floor(faller.rand() * maxX),
    y: -TILE_WIDTH,
    speed: fallSpeed(letter, game.round),
    needed: letter === nextLetter(game),
  };
  faller.nextId += 1;
  faller.tiles.push(tile);
  return tile;
}

/**
 * Advance the rain by dt seconds: spawn on schedule, move every tile down,
 * drop the ones that fell out of the well. Returns the tiles that left.
 */
export function stepFaller(faller, game, dt, wellWidth, wellHeight) {
  faller.timer -= dt;
  // Never crowd the well: at 14 tiles the rain pauses until some are
  // caught or fall away, so the player can always read what is falling.
  if (faller.timer <= 0 && faller.tiles.length < 14) {
    spawnTile(faller, game, wellWidth);
    faller.timer = spawnInterval(game.round);
  }
  const gone = [];
  for (const tile of faller.tiles) {
    tile.y += tile.speed * dt;
    if (tile.y > wellHeight) gone.push(tile);
  }
  if (gone.length > 0) {
    const goneIds = new Set(gone.map((t) => t.id));
    faller.tiles = faller.tiles.filter((t) => !goneIds.has(t.id));
  }
  return gone;
}

/** Remove one tile by id (it was caught) and return it, or null. */
export function takeTile(faller, id) {
  const index = faller.tiles.findIndex((t) => t.id === id);
  if (index === -1) return null;
  const [tile] = faller.tiles.splice(index, 1);
  return tile;
}

/** The first on-screen tile showing this letter (the lowest one), or null. */
export function findTileByLetter(faller, letter) {
  let best = null;
  for (const tile of faller.tiles) {
    if (tile.letter !== letter) continue;
    if (best === null || tile.y > best.y) best = tile;
  }
  return best;
}

/** Clear every tile (a new round starts with an empty sky). */
export function clearTiles(faller) {
  faller.tiles = [];
  faller.timer = 0.4;
}
