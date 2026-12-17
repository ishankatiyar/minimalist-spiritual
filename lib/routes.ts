export const locales = ["en", "hi"] as const;
export type Locale = (typeof locales)[number];

export const pages = ["", "write", "about", "privacy", "contact"] as const;
export type Page = (typeof pages)[number];

/** English lives at the root, Hindi under /hi. */
export function pathFor(locale: Locale, page: Page = "") {
  const prefix = locale === "en" ? "" : `/${locale}`;
  return `${prefix}/${page}`.replace(/(.)\/$/, "$1");
}

export function pageFromPath(pathname: string): Page {
  const segment = pathname.replace(/^\/hi(?=\/|$)/, "").replace(/^\//, "");
  return pages.find((page) => page === segment) ?? "";
}
