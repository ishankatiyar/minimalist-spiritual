import type { Letter } from "./draft-store";
import type { Content } from "./i18n";
import type { Locale } from "./routes";

export function countWords(text: string) {
  return text.split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

export function formatDate(date: Date, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "hi" ? "hi-IN" : "en-IN", {
    dateStyle: "long",
  }).format(date);
}

/** Saves the letter as a text file, straight from the browser. */
export function downloadLetter(
  letter: Letter,
  locale: Locale,
  content: Pick<Content, "letter" | "offered">,
) {
  const { salutation, closing } = content.letter;
  const name = letter.name.trim();
  const text = [
    formatDate(new Date(), locale),
    letter.title.trim(),
    salutation,
    letter.body.trim(),
    name && `${closing}\n${name}`,
  ]
    .filter(Boolean)
    .join("\n\n");

  const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${content.offered.fileName}.txt`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
