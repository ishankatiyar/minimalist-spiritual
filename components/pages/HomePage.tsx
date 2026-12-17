import { GitaQuote } from "@/components/home/GitaQuote";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Footer } from "@/components/layout/Footer";
import type { Locale } from "@/lib/routes";

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <main id="content">
        <Hero locale={locale} />
        <HowItWorks locale={locale} />
        <GitaQuote locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
