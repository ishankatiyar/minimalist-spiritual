/** Background flute music. The file is only downloaded once someone asks for it. */
const SOURCE = "/flute.mp3";
const PAUSE_BETWEEN_PLAYS_MS = 4000;

let audio: HTMLAudioElement | undefined;
let replayTimer: ReturnType<typeof setTimeout> | undefined;

function createAudio() {
  const element = new Audio(SOURCE);
  element.volume = 0.5;
  element.addEventListener("ended", () => {
    replayTimer = setTimeout(() => void element.play().catch(() => {}), PAUSE_BETWEEN_PLAYS_MS);
  });
  return element;
}

/** Call directly from a click, or browsers may refuse to play. */
export function playFlute() {
  audio ??= createAudio();
  return audio.play();
}

export function stopFlute() {
  clearTimeout(replayTimer);
  audio?.pause();
}
