import { LetterExperience } from "@/components/letter/LetterExperience";
import { getContent } from "@/lib/i18n";
import type { Locale } from "@/lib/routes";

export function WritePage({ locale }: { locale: Locale }) {
  const { letter, offered, radhe } = getContent(locale);

  return (
    <main id="content" className="flex flex-1 flex-col">
      <LetterExperience locale={locale} content={{ letter, offered, radhe }} />
    </main>
  );
}
