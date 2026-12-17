import { locales, pathFor, type Locale, type Page } from "@/lib/routes";

const names = {
  en: { short: "EN", full: "English" },
  hi: { short: "हिं", full: "हिन्दी" },
} as const;

/** Plain links: each language is its own document, with its own lang attribute. */
export function LanguageSwitch({ locale, page, label }: { locale: Locale; page: Page; label: string }) {
  return (
    <ul aria-label={label} className="flex items-center text-sm">
      {locales.map((option) => (
        <li key={option} className="not-first:border-l not-first:border-sage">
          <a
            href={pathFor(option, page)}
            lang={option}
            hrefLang={option}
            aria-label={names[option].full}
            aria-current={option === locale ? "true" : undefined}
            className="-my-3 grid h-11 min-w-10 place-items-center px-2 text-ink-soft transition-colors duration-500 hover:text-krishna-deep aria-[current]:font-medium aria-[current]:text-ink"
          >
            {names[option].short}
          </a>
        </li>
      ))}
    </ul>
  );
}
