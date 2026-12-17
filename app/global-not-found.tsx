import type { Metadata } from "next";
import { Lotus } from "@/components/illustrations/Lotus";
import { textButton } from "@/components/ui/button";
import { fontVariables } from "@/lib/fonts";
import { getContent } from "@/lib/i18n";
import { locales, pathFor } from "@/lib/routes";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found · Dear Kanha" };

/** Unknown addresses have no language, so this page speaks both. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <main className="mx-auto flex min-h-dvh max-w-5xl flex-col items-center justify-center gap-12 px-5 py-16 text-center">
          <Lotus className="w-36" />
          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            {locales.map((locale, index) => {
              const { heading, text, home } = getContent(locale).notFound;
              const Heading = index === 0 ? "h1" : "h2";
              return (
                <div key={locale} lang={locale}>
                  <Heading className="text-title">{heading}</Heading>
                  <p className="mt-3 text-ink-soft">{text}</p>
                  <a href={pathFor(locale)} className={`mt-4 ${textButton}`}>
                    {home}
                  </a>
                </div>
              );
            })}
          </div>
        </main>
      </body>
    </html>
  );
}
