// Game state: rounds, hearts, flood, streak, score and the catch rules.
// One round hides one word. The player catches falling letters in order:
// the next letter of the word earns points, any other letter costs a heart
// and raises the flood. The game ends when the 10 rounds are done, the
// hearts run out, or the flood reaches level 5.
import { isVowel, shuffledWords } from './words.js';

export const TOTAL_ROUNDS = 10;
export const MAX_HEARTS = 3;
export const MAX_FLOOD = 5;
export const ROUND_SECONDS = 75;

const POINTS_PER_LETTER = 10;
const POINTS_PER_WORD = 50;
const POINTS_PER_WORD_LETTER = 10;

/** A fresh game state for the given seed. */
export function createGame(seed) {
  return {
    seed,
    deck: shuffledWords(seed).slice(0, TOTAL_ROUNDS),
    round: 0,
    score: 0,
    hearts: MAX_HEARTS,
    flood: 0,
    streak: 0,
    bestStreak: 0,
    wordsSpelled: 0,
    catches: 0,
    correctCatches: 0,
    timeLeft: ROUND_SECONDS,
    caught: 0, // letters of the current word caught so far, in order
    over: false,
    won: false,
    spelled: [], // words spelled, in order
    message: 'Catch the letters in order!',
    messageKind: '',
  };
}

/** The word entry for the current round. */
export function currentWord(game) {
  return game.deck[game.round];
}

/** The next letter the player must catch, or '' when the word is complete. */
export function nextLetter(game) {
  const entry = currentWord(game);
  return game.caught < entry.word.length ? entry.word[game.caught] : '';
}

/** Start (or restart) the current round: fresh catches, full round time. */
export function beginRound(game) {
  game.caught = 0;
  game.timeLeft = ROUND_SECONDS;
  game.message = `Round ${game.round + 1}: ${currentWord(game).theme} — catch the letters in order!`;
  game.messageKind = '';
}

/** Tick the round timer down by dt seconds. Returns true when time ran out. */
export function tickTimer(game, dt) {
  if (game.over) return false;
  game.timeLeft -= dt;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    return true;
  }
  return false;
}

/**
 * Catch a letter. Correct (the next letter of the word): lock it in, pay
 * points, grow the streak. Wrong: lose a heart, raise the flood, reset the
 * streak. Returns 'correct' | 'wrong' | 'ignored'.
 */
export function catchLetter(game, letter) {
  if (game.over) return 'ignored';
  const wanted = nextLetter(game);
  if (!wanted) return 'ignored';
  game.catches += 1;
  if (letter === wanted) {
    game.correctCatches += 1;
    game.caught += 1;
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const bonus = game.streak > 1 ? (game.streak - 1) * 5 : 0;
    game.score += POINTS_PER_LETTER + bonus;
    game.message = `Yes! "${letter}" locks in — ${game.caught} of ${currentWord(game).word.length} letters.`;
    game.messageKind = 'good';
    if (game.caught >= currentWord(game).word.length) completeWord(game);
    return 'correct';
  }
  game.hearts -= 1;
  game.flood = Math.min(MAX_FLOOD, game.flood + 1);
  game.streak = 0;
  game.message = `No — "${letter}" is not next. The flood rises to ${game.flood} of ${MAX_FLOOD}.`;
  game.messageKind = 'bad';
  if (game.hearts <= 0 || game.flood >= MAX_FLOOD) endGame(game, false);
  return 'wrong';
}

/** Pay the word bonus, record the word, and move to the next round or finish. */
function completeWord(game) {
  const entry = currentWord(game);
  const timeBonus = Math.round(game.timeLeft);
  const gained = POINTS_PER_WORD + POINTS_PER_WORD_LETTER * entry.word.length + timeBonus;
  game.score += gained;
  game.wordsSpelled += 1;
  game.spelled.push(entry.word);
  game.flood = Math.max(0, game.flood - 2);
  game.hearts = Math.min(MAX_HEARTS, game.hearts + 1);
  game.round += 1;
  if (game.round >= TOTAL_ROUNDS) {
    endGame(game, true);
    game.message = `Word complete: ${entry.word}! +${gained} points. You beat the rain!`;
  } else {
    beginRound(game);
    game.message = `Word complete: ${entry.word}! +${gained} points, flood falls, heart back.`;
  }
  game.messageKind = 'good';
}

/** Time ran out on the round: lose a heart, move on (or end the game). */
export function timeOut(game) {
  if (game.over) return;
  game.hearts -= 1;
  game.streak = 0;
  game.message = `Time up on "${currentWord(game).word}". A heart is lost.`;
  game.messageKind = 'bad';
  game.round += 1;
  if (game.hearts <= 0 || game.round >= TOTAL_ROUNDS) {
    endGame(game, game.round >= TOTAL_ROUNDS && game.hearts > 0);
  } else {
    beginRound(game);
  }
}

function endGame(game, won) {
  game.over = true;
  game.won = won;
}

/** Accuracy across the whole game, as a whole percent. */
export function accuracy(game) {
  if (game.catches === 0) return 0;
  return Math.round((game.correctCatches / game.catches) * 100);
}

/** Fall speed in px per second: vowels drift, consonants plunge, faster each round. */
export function fallSpeed(letter, round) {
  const base = isVowel(letter) ? 52 : 118;
  return base * (1 + round * 0.09);
}

/** Seconds between letter spawns: tighter as the rounds go on. */
export function spawnInterval(round) {
  return Math.max(0.45, 0.85 - round * 0.04);
}
