// Rendering: plain DOM, no canvas. The how-to-play screen, the play HUD,
// the word blanks, the falling tiles in the well and the flood level are all
// real elements, so the screenshots show exactly what a player sees.
import { MAX_FLOOD, MAX_HEARTS, TOTAL_ROUNDS, accuracy, currentWord } from './state.js';
import { isVowel } from './words.js';

export const SCREEN_HOWTO = 'howto';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_END = 'end';

const $ = (id) => document.getElementById(id);

/** Grab every element once and keep the tile elements keyed by tile id. */
export function createRenderer() {
  const tileEls = new Map();
  const els = {
    howto: $('screen-howto'),
    play: $('screen-play'),
    paused: $('screen-paused'),
    end: $('screen-end'),
    score: $('hud-score'),
    round: $('hud-round'),
    streak: $('hud-streak'),
    time: $('hud-time'),
    hearts: $('hud-hearts'),
    theme: $('clue-theme'),
    clue: $('clue-text'),
    wordRow: $('word-row'),
    feedback: $('feedback'),
    well: $('well'),
    flood: $('flood'),
    floodLabel: $('flood-label'),
    status: $('status'),
    endTitle: $('end-title'),
    endLine: $('end-line'),
    endScore: $('end-score'),
    endWords: $('end-words'),
    endStreak: $('end-streak'),
    endAccuracy: $('end-accuracy'),
    endList: $('end-words-list'),
  };
  return { els, tileEls };
}

/** Show one screen, hide the others. */
export function showScreen(renderer, name) {
  const { els } = renderer;
  els.howto.classList.toggle('hidden', name !== SCREEN_HOWTO);
  els.play.classList.toggle('hidden', name !== SCREEN_PLAY);
  els.paused.classList.toggle('hidden', name !== SCREEN_PAUSED);
  els.end.classList.toggle('hidden', name !== SCREEN_END);
}

/** The word blanks: filled letters green, the next one outlined in gold. */
export function drawWordRow(renderer, game) {
  const { els } = renderer;
  const entry = currentWord(game);
  let html = '';
  for (let i = 0; i < entry.word.length; i += 1) {
    const letter = entry.word[i];
    const filled = i < game.caught;
    // The next slot to fill is the first unfilled one: gold outline, empty.
    const isNext = i === game.caught;
    const cls = filled ? 'letter-slot filled' : isNext ? 'letter-slot next' : 'letter-slot';
    html += `<span class="${cls}">${filled ? letter : ''}</span>`;
  }
  els.wordRow.innerHTML = html;
}

/** HUD numbers, clue, feedback line and flood height. */
export function drawHud(renderer, game) {
  const { els } = renderer;
  const entry = currentWord(game);
  els.score.textContent = String(game.score);
  els.round.textContent = `${Math.min(game.round + 1, TOTAL_ROUNDS)} / ${TOTAL_ROUNDS}`;
  els.streak.textContent = `×${game.streak}`;
  els.time.textContent = String(Math.ceil(game.timeLeft));
  els.time.classList.toggle('low', game.timeLeft <= 15);
  els.hearts.textContent = '♥'.repeat(Math.max(0, game.hearts)) + '♡'.repeat(Math.max(0, MAX_HEARTS - game.hearts));
  els.theme.textContent = entry.theme;
  els.clue.textContent = entry.clue;
  els.feedback.textContent = game.message;
  els.feedback.className = game.messageKind === 'good' ? 'feedback good' : game.messageKind === 'bad' ? 'feedback bad' : 'feedback';
  els.flood.style.height = `${(game.flood / MAX_FLOOD) * 100}%`;
  els.floodLabel.textContent = `FLOOD ${game.flood} / ${MAX_FLOOD} — vowels drift, consonants plunge`;
}

/** Sync the tile elements with the faller's tiles: move, add, remove. */
export function drawTiles(renderer, faller, onCatch) {
  const { els, tileEls } = renderer;
  const live = new Set(faller.tiles.map((t) => t.id));
  for (const [id, el] of [...tileEls]) {
    if (!live.has(id)) {
      el.remove();
      tileEls.delete(id);
    }
  }
  for (const tile of faller.tiles) {
    let el = tileEls.get(tile.id);
    if (!el) {
      el = document.createElement('div');
      el.className = `tile ${isVowel(tile.letter) ? 'vowel' : 'consonant'}`;
      el.textContent = tile.letter;
      el.addEventListener('click', () => onCatch(tile.id));
      els.well.appendChild(el);
      tileEls.set(tile.id, el);
    }
    el.style.transform = `translate(${tile.x}px, ${tile.y}px)`;
    el.classList.toggle('needed', tile.needed);
  }
}

/** Paint one full play frame: HUD, word row and tiles. */
export function drawPlay(renderer, game, faller, onCatch) {
  drawHud(renderer, game);
  drawWordRow(renderer, game);
  drawTiles(renderer, faller, onCatch);
}

/** Fill in the end screen from the finished game. */
export function drawEnd(renderer, game) {
  const { els } = renderer;
  els.endTitle.textContent = game.won ? 'YOU BEAT THE RAIN!' : 'GAME OVER';
  els.endLine.textContent = game.won
    ? `All 10 rounds done — you spelled ${game.wordsSpelled} of 10 words.`
    : game.flood >= MAX_FLOOD
      ? `The well flooded. You spelled ${game.wordsSpelled} of 10 words.`
      : `Out of hearts. You spelled ${game.wordsSpelled} of 10 words.`;
  els.endScore.textContent = String(game.score);
  els.endWords.textContent = `${game.wordsSpelled} / ${TOTAL_ROUNDS}`;
  els.endStreak.textContent = String(game.bestStreak);
  els.endAccuracy.textContent = `${accuracy(game)}%`;
  els.endList.innerHTML = game.spelled.length > 0
    ? `Words you spelled: ${game.spelled.map((w) => `<b>${w}</b>`).join(', ')}.`
    : 'No words spelled this time — the rain wins. Try again!';
}

/** Announce a line for screen readers. */
export function announce(renderer, message) {
  renderer.els.status.textContent = message;
}
