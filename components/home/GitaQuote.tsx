import { PeacockFeather } from "@/components/illustrations/PeacockFeather";
import { Reveal } from "@/components/ui/Reveal";
import { getContent } from "@/lib/i18n";
import type { Locale } from "@/lib/routes";

export function GitaQuote({ locale }: { locale: Locale }) {
  const { quote } = getContent(locale);

  return (
    <section aria-label={quote.label} className="bg-beige/55 px-5 py-20 sm:px-10 sm:py-28">
      <Reveal className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[auto_1fr] md:gap-20">
        <PeacockFeather className="mx-auto h-56 w-auto origin-bottom animate-sway md:h-96" />
        <figure className="text-center md:text-left">
          <blockquote>
            <p lang="sa" className="font-display text-[clamp(1.6rem,1.1rem+2vw,2.6rem)] leading-[1.7]">
              {quote.sanskrit}
            </p>
            <p className="mt-6 max-w-[38ch] font-display text-2xl leading-normal max-md:mx-auto [&:lang(hi)]:max-w-[52ch] [&:lang(hi)]:text-lg [&:lang(hi)]:leading-loose">
              {quote.meaning}
            </p>
          </blockquote>
          <figcaption className="mt-6 text-sm text-ink-soft">{quote.source}</figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
