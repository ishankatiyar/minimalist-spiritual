import Link from "next/link";
import { primaryButton } from "@/components/ui/button";
import { getContent } from "@/lib/i18n";
import { pathFor, type Locale } from "@/lib/routes";
import { ReadingPage } from "./ReadingPage";

export function AboutPage({ locale }: { locale: Locale }) {
  const { about } = getContent(locale);

  return (
    <ReadingPage locale={locale} heading={about.heading} intro={about.intro} sections={about.sections}>
      <Link href={pathFor(locale, "write")} className={`mt-6 ${primaryButton}`}>
        {about.cta}
      </Link>
    </ReadingPage>
  );
}
