import { getContent } from "@/lib/i18n";
import type { Locale } from "@/lib/routes";
import { ReadingPage } from "./ReadingPage";

export function PrivacyPage({ locale }: { locale: Locale }) {
  const { privacy } = getContent(locale);

  return (
    <ReadingPage
      locale={locale}
      heading={privacy.heading}
      intro={privacy.intro}
      sections={privacy.sections}
    />
  );
}
