import { HeartIcon, OfferIcon, WriteIcon } from "@/components/illustrations/StepIcons";
import { Reveal } from "@/components/ui/Reveal";
import { getContent } from "@/lib/i18n";
import type { Locale } from "@/lib/routes";

const icons = [HeartIcon, WriteIcon, OfferIcon];

export function HowItWorks({ locale }: { locale: Locale }) {
  const { steps } = getContent(locale);

  return (
    <section className="mx-auto grid max-w-7xl gap-x-16 gap-y-10 px-5 py-24 sm:px-10 sm:py-36 lg:grid-cols-[1fr_1.35fr]">
      <h2 className="max-w-[14ch] text-title lg:pt-8">{steps.heading}</h2>
      <ol className="divide-y divide-beige">
        {steps.items.map(({ title, text }, index) => {
          const Icon = icons[index];
          return (
            <li key={title} className="py-8 sm:py-10">
              <Reveal className="flex items-center gap-6 sm:gap-10">
                <Icon />
                <div>
                  <h3 className="text-heading">{title}</h3>
                  <p className="mt-1 text-ink-soft">{text}</p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
