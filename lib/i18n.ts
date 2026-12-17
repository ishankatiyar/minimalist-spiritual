import { en } from "./content/en";
import { hi } from "./content/hi";
import type { Locale } from "./routes";

/** Widens the literal strings of the English copy so other languages can match its shape. */
type Widen<T> = T extends string ? string : { readonly [K in keyof T]: Widen<T[K]> };
export type Content = Widen<typeof en>;

const content: Record<Locale, Content> = { en, hi };

/** Call this from server components and pass down only the copy a client component needs. */
export const getContent = (locale: Locale) => content[locale];
