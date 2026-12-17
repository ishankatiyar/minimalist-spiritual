import Link from "next/link";
import { DriftingPetals } from "@/components/illustrations/DriftingPetals";
import { VrindavanScene } from "@/components/illustrations/VrindavanScene";
import { primaryButton } from "@/components/ui/button";
import { getContent } from "@/lib/i18n";
import { pathFor, type Locale } from "@/lib/routes";

export function Hero({ locale }: { locale: Locale }) {
  const { hero, radhe, meta } = getContent(locale);

  return (
    <section className="relative overflow-x-clip">
      <div className="mx-auto grid max-w-7xl gap-y-10 px-5 pt-8 sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:pt-0">
        <div className="relative z-10 lg:pt-12 lg:pb-32">
          <p lang="hi" className="font-display text-xl text-krishna-deep">
            {radhe}
          </p>
          <h1 className="mt-5 max-w-[13ch] text-hero [&:lang(hi)]:max-w-[14ch]">{hero.heading}</h1>
          <p className="mt-7 max-w-[44ch] text-lg text-ink-soft">{hero.text}</p>
          <Link href={pathFor(locale, "write")} className={`mt-9 ${primaryButton}`}>
            {hero.cta}
          </Link>
          <p className="mt-4 text-sm text-ink-soft">{hero.note}</p>
        </div>
        <VrindavanScene
          title={meta.imageAlt}
          className="mx-auto w-full max-w-xl self-end lg:-mt-6 lg:max-w-none"
        />
      </div>
      <DriftingPetals />
    </section>
  );
}
