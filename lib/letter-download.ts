import type { Letter } from "./draft-store";
import type { Content } from "./i18n";
import { drawLetter } from "./letter-image";
import { formatDate } from "./letter-text";
import type { Locale } from "./routes";

export interface FinishedLetter extends Letter {
  date: string;
  salutation: string;
  closing: string;
}

const asText = ({ date, title, salutation, body, closing, name }: FinishedLetter) =>
  [date, title, salutation, body, name && `${closing}\n${name}`].filter(Boolean).join("\n\n");

function save(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/**
 * Saves the letter as a picture of the page it was written on. Everything
 * happens in the browser. By now the draft is gone, so if the picture can't be
 * drawn the words are saved as plain text instead of being lost.
 */
export async function downloadLetter(
  letter: Letter,
  locale: Locale,
  { letter: copy, offered }: Pick<Content, "letter" | "offered">,
) {
  const finished: FinishedLetter = {
    title: letter.title.trim(),
    body: letter.body.trimEnd(),
    name: letter.name.trim(),
    date: formatDate(new Date(), locale),
    salutation: copy.salutation,
    closing: copy.closing,
  };

  try {
    save(await drawLetter(finished), `${offered.fileName}.jpg`);
  } catch {
    save(new Blob([asText(finished)], { type: "text/plain;charset=utf-8" }), `${offered.fileName}.txt`);
  }
}
