// Input: keyboard letters catch a falling tile, Enter starts, P pauses,
// R restarts from the end screen. Mouse clicks on tiles and buttons do the
// same. Every action is queued and read once per frame by main.js.
export const ACTION_START = 1;
export const ACTION_PAUSE = 2;
export const ACTION_RESTART = 4;

/** Wire up keyboard + button input; returns the queue reader. */
export function createInput() {
  let actions = 0;
  let letter = '';

  function queueLetter(value) {
    // Keep only the latest un-read letter: one catch per frame is plenty.
    letter = value;
  }

  function onKey(event) {
    if (event.repeat) return;
    const key = event.key;
    // A letter is one character, A-Z: without the length check, keys such as
    // Enter or Escape would pass the range test (string comparison) and be
    // swallowed here instead of reaching their own branch below.
    if (key.length === 1 && ((key >= 'a' && key <= 'z') || (key >= 'A' && key <= 'Z'))) {
      queueLetter(key.toUpperCase());
    } else if (key === 'Enter' || key === ' ') {
      actions |= ACTION_START;
      event.preventDefault();
    } else if (key === 'p' || key === 'P' || key === 'Escape') {
      actions |= ACTION_PAUSE;
    } else if (key === 'r' || key === 'R') {
      actions |= ACTION_RESTART;
    }
  }

  window.addEventListener('keydown', onKey);

  return {
    /** Take and clear the queued actions (bitmask) and the latest letter. */
    take() {
      const out = { actions, letter };
      actions = 0;
      letter = '';
      return out;
    },
    queueLetter,
  };
}
