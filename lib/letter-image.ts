import type { FinishedLetter } from "./letter-download";

// These mirror the desktop sheet in components/letter/LetterDesk.tsx.
const WIDTH = 704;
const MARGIN = 64;
const LINE = 38;
const MIN_LINES = 11;
const TEXT_WIDTH = WIDTH - MARGIN * 2;
const SIGNATURE_X = WIDTH - MARGIN - 256;

/** Phones refuse to draw canvases larger than this many pixels. */
const MAX_PIXELS = 16_000_000;

/** Splits a word into whole characters, so Hindi vowel signs stay with their letters. */
function characters(word: string) {
  if (typeof Intl.Segmenter !== "function") return word.match(/\P{M}\p{M}*/gu) ?? [word];
  return Array.from(new Intl.Segmenter().segment(word), ({ segment }) => segment);
}

/** Breaks text into lines that fit, keeping the writer's own line breaks. */
function wrap(context: CanvasRenderingContext2D, text: string, width: number) {
  const fits = (line: string) => context.measureText(line.trimEnd()).width <= width;

  return text.split(/\r?\n/).flatMap((paragraph) => {
    const lines: string[] = [];
    let line = "";
    for (const word of paragraph.match(/\s*\S+\s*?/g) ?? []) {
      if (fits(line + word)) {
        line += word;
        continue;
      }
      if (line) lines.push(line);
      line = "";
      // A single word can be wider than the page, so it is placed piece by piece.
      for (const character of characters(word.trimStart())) {
        if (line && !fits(line + character)) {
          lines.push(line);
          line = "";
        }
        line += character;
      }
    }
    return [...lines, line];
  });
}

function loadGrain(source: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = source.trim().replace(/^url\((["']?)([\s\S]*)\1\)$/, "$2");
  });
}

/** Waits for a finishing touch, but carries on without it if it fails or is slow. */
function optional<T>(work: Promise<T>) {
  const giveUp = new Promise<null>((resolve) => setTimeout(() => resolve(null), 4000));
  return Promise.race([work.catch(() => null), giveUp]);
}

/** Draws the finished letter on its paper and returns it as a JPEG. */
export async function drawLetter(letter: FinishedLetter): Promise<Blob> {
  const styles = getComputedStyle(document.documentElement);
  const read = (name: string) => styles.getPropertyValue(name).trim();
  const hand = (size: number) => `300 ${size}px ${read("--font-hand")}`;
  const titleFont = `400 28px ${read("--font-display")}`;
  const ink = read("--color-ink");

  const written = Object.values(letter).join(" ");
  const [grain] = await Promise.all([
    optional(loadGrain(read("--paper-grain"))),
    optional(document.fonts.load(hand(20), written)),
    optional(document.fonts.load(titleFont, letter.title || " ")),
  ]);

  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is unavailable");

  context.font = titleFont;
  const titleLines = letter.title ? wrap(context, letter.title, TEXT_WIDTH) : [];
  context.font = hand(20);
  const bodyLines = wrap(context, letter.body, TEXT_WIDTH);
  const nameLines = letter.name ? wrap(context, letter.name, 256) : [];

  const titleTop = 116;
  const salutationTop = titleTop + (titleLines.length ? titleLines.length * 42 + 20 : 0);
  const bodyTop = salutationTop + LINE;
  const ruledLines = Math.max(bodyLines.length, MIN_LINES);
  const closingTop = bodyTop + ruledLines * LINE + 40;
  const height = closingTop + (letter.name ? (nameLines.length + 1) * 35 : 0) + 64;

  const scale = Math.min(2, Math.sqrt(MAX_PIXELS / (WIDTH * height)));
  canvas.width = Math.floor(WIDTH * scale);
  canvas.height = Math.floor(height * scale);
  context.scale(scale, scale);

  context.fillStyle = read("--color-paper");
  context.fillRect(0, 0, WIDTH, height);
  for (let y = 0; grain && y < height; y += 240) {
    for (let x = 0; x < WIDTH; x += 240) context.drawImage(grain, x, y, 240, 240);
  }

  context.fillStyle = read("--color-sage");
  context.globalAlpha = 0.4;
  for (let line = 0; line < ruledLines; line++) {
    context.fillRect(MARGIN, bodyTop + line * LINE + 29, TEXT_WIDTH, 1);
  }
  context.globalAlpha = 1;

  const write = (lines: string[], font: string, x: number, baseline: number, step: number) => {
    context.font = font;
    lines.forEach((line, index) => context.fillText(line, x, baseline + index * step));
  };

  context.fillStyle = read("--color-ink-soft");
  context.textAlign = "right";
  write([letter.date], hand(16), WIDTH - MARGIN, 66, 0);

  context.fillStyle = ink;
  context.textAlign = "left";
  write(titleLines, titleFont, MARGIN, titleTop + 10, 42);
  write([letter.salutation], hand(24), MARGIN, salutationTop + 25, 0);
  write(bodyLines, hand(20), MARGIN, bodyTop + 25, LINE);
  if (letter.name) write([letter.closing, ...nameLines], hand(20), SIGNATURE_X, closingTop + 24, 35);

  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("The picture is empty"))), "image/jpeg", 0.92),
  );
}
