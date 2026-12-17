import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import type { Locale } from "@/lib/routes";

interface ReadingPageProps {
  locale: Locale;
  heading: string;
  intro: string;
  sections?: readonly { readonly heading: string; readonly text: string }[];
  children?: ReactNode;
}

/** The shared layout for About, Privacy and Contact. */
export function ReadingPage({ locale, heading, intro, sections = [], children }: ReadingPageProps) {
  return (
    <>
      <main id="content" className="mx-auto w-full max-w-5xl px-5 pt-14 sm:px-10 sm:pt-24">
        <h1 className="max-w-[16ch] text-hero">{heading}</h1>
        <p className="mt-7 max-w-[52ch] text-xl leading-relaxed text-ink-soft">{intro}</p>
        {sections.length > 0 && (
          <div className="mt-16 sm:mt-24">
            {sections.map((section) => (
              <section
                key={section.heading}
                className="grid gap-x-12 gap-y-3 border-t border-beige py-9 md:grid-cols-[1fr_1.7fr]"
              >
                <h2 className="text-heading">{section.heading}</h2>
                <p className="max-w-[62ch]">{section.text}</p>
              </section>
            ))}
          </div>
        )}
        {children}
      </main>
      <Footer locale={locale} />
    </>
  );
}
