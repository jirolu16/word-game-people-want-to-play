// Boot and the one loop: input is read every frame, the rain and the round
// timer advance in fixed 1/60 s steps, and the renderer paints what is there.
// The game moves between four screens: how-to-play, play, paused, end.
//
// ?seed=N fixes the dealt words. ?shot=howto|play|end (with &seed=N) stages
// that scene instead of running the loop, paints it and sets
// window.__shotReady for a screenshot.
import { beginRound, catchLetter, createGame, timeOut, tickTimer } from './state.js';
import { clearTiles, createFaller, findTileByLetter, stepFaller, takeTile } from './fall.js';
import { ACTION_PAUSE, ACTION_RESTART, ACTION_START, createInput } from './input.js';
import {
  SCREEN_END, SCREEN_HOWTO, SCREEN_PAUSED, SCREEN_PLAY,
  announce, createRenderer, drawEnd, drawPlay, showScreen,
} from './render.js';
import { stageShot } from './shots.js';

const STEP = 1 / 60;
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const renderer = createRenderer();
const well = renderer.els.well;

function wellSize() {
  return { width: well.clientWidth || 1000, height: well.clientHeight || 420 };
}

/** Run one screenshot scene, paint it twice, then flag it ready. */
function runShot(name) {
  const scene = stageShot(name, seed, wellSize());
  if (scene.screen === 'play') {
    showScreen(renderer, SCREEN_PLAY);
    drawPlay(renderer, scene.game, scene.faller, () => {});
  } else if (scene.screen === 'end') {
    showScreen(renderer, SCREEN_END);
    drawEnd(renderer, scene.game);
  } else {
    showScreen(renderer, SCREEN_HOWTO);
  }
  let painted = 0;
  function paint() {
    if (scene.screen === 'play') drawPlay(renderer, scene.game, scene.faller, () => {});
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

/** The live game: screens, input, rain, timer, catches. */
function runGame() {
  const input = createInput();
  let game = createGame(seed);
  let faller = createFaller(seed);
  let screen = SCREEN_HOWTO;
  let accumulator = 0;
  let last = performance.now();

  function startGame() {
    game = createGame(seed);
    faller = createFaller(seed);
    beginRound(game);
    clearTiles(faller);
    screen = SCREEN_PLAY;
    showScreen(renderer, SCREEN_PLAY);
    drawPlay(renderer, game, faller, catchTile);
    announce(renderer, `Playing round 1. ${game.deck[0].clue}.`);
  }

  function endGame() {
    screen = SCREEN_END;
    showScreen(renderer, SCREEN_END);
    drawEnd(renderer, game);
    announce(renderer, `Game over. Score ${game.score}. ${game.wordsSpelled} words spelled.`);
  }

  /** Catch one tile by id: the same path for clicks and keyboard. */
  function catchTile(id) {
    if (screen !== SCREEN_PLAY || game.over) return;
    const tile = takeTile(faller, id);
    if (!tile) return;
    const before = game.round;
    catchLetter(game, tile.letter);
    if (game.over) {
      endGame();
      return;
    }
    if (game.round !== before) {
      // A word was completed: fresh sky for the next round.
      clearTiles(faller);
    }
    drawPlay(renderer, game, faller, catchTile);
  }

  /** Catch the lowest on-screen tile showing this letter. */
  function catchByLetter(letter) {
    if (screen !== SCREEN_PLAY || game.over) return;
    const tile = findTileByLetter(faller, letter);
    if (tile) {
      catchTile(tile.id);
      return;
    }
    // No such letter is falling: a wasted grab costs nothing, it just says so.
    game.message = `No "${letter}" falling right now — wait for the rain.`;
    game.messageKind = '';
    drawPlay(renderer, game, faller, catchTile);
  }

  function handleActions() {
    const { actions, letter } = input.take();
    if (letter) catchByLetter(letter);
    if (actions & ACTION_START && (screen === SCREEN_HOWTO || screen === SCREEN_END)) startGame();
    else if (actions & ACTION_RESTART && screen === SCREEN_END) startGame();
    else if (actions & ACTION_PAUSE && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      showScreen(renderer, SCREEN_PAUSED);
      announce(renderer, 'Paused.');
    } else if (actions & ACTION_PAUSE && screen === SCREEN_PAUSED) {
      screen = SCREEN_PLAY;
      showScreen(renderer, SCREEN_PLAY);
      announce(renderer, 'Playing.');
    }
  }

  function step() {
    if (screen !== SCREEN_PLAY || game.over) return;
    const size = wellSize();
    stepFaller(faller, game, STEP, size.width, size.height);
    if (tickTimer(game, STEP)) {
      timeOut(game);
      if (game.over) {
        endGame();
        return;
      }
      clearTiles(faller);
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    if (screen === SCREEN_PLAY) {
      while (accumulator >= STEP && screen === SCREEN_PLAY && !game.over) {
        step();
        accumulator -= STEP;
      }
      drawPlay(renderer, game, faller, catchTile);
    } else {
      accumulator = 0;
    }
  }

  document.getElementById('btn-start').addEventListener('click', startGame);
  document.getElementById('btn-pause').addEventListener('click', () => {
    if (screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      showScreen(renderer, SCREEN_PAUSED);
    }
  });
  document.getElementById('btn-resume').addEventListener('click', () => {
    screen = SCREEN_PLAY;
    showScreen(renderer, SCREEN_PLAY);
  });
  document.getElementById('btn-quit').addEventListener('click', () => {
    screen = SCREEN_HOWTO;
    showScreen(renderer, SCREEN_HOWTO);
  });
  document.getElementById('btn-again').addEventListener('click', startGame);
  document.getElementById('btn-howto').addEventListener('click', () => {
    screen = SCREEN_HOWTO;
    showScreen(renderer, SCREEN_HOWTO);
  });

  // Leaving the tab pauses a running game rather than letting letters fall unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      showScreen(renderer, SCREEN_PAUSED);
      announce(renderer, 'Paused.');
    }
  });

  showScreen(renderer, SCREEN_HOWTO);
  announce(renderer, 'LETTERFALL. Press Enter or click Start to play.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
