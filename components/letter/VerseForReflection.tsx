import { Reveal } from "@/components/ui/Reveal";
import type { Content } from "@/lib/i18n";
import type { Locale } from "@/lib/routes";
import type { Verse } from "@/lib/verses";

interface VerseForReflectionProps {
  locale: Locale;
  content: Content["offered"];
  verse: Verse;
}

export function VerseForReflection({ locale, content, verse }: VerseForReflectionProps) {
  return (
    <section className="relative mx-auto max-w-3xl border-t border-gold/60 pt-14 sm:pt-20">
      <Reveal>
        <h2 className="text-heading">{content.verseHeading}</h2>
        <p className="mt-1 text-sm text-ink-soft">{content.verseNote}</p>
        <figure className="mt-10">
          <blockquote>
            <p lang="sa" className="font-display text-[clamp(1.2rem,0.85rem+1.6vw,1.9rem)] leading-[1.9]">
              {verse.sanskrit.map((line) => (
                <span key={line} className="block text-balance">
                  {line}
                </span>
              ))}
            </p>
            <p className="mx-auto mt-7 max-w-[46ch] text-lg leading-relaxed">{verse.meaning[locale]}</p>
          </blockquote>
          <figcaption className="mt-6 text-sm text-ink-soft">
            {content.verseSource}, {verse.reference}
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
