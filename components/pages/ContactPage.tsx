import { textButton } from "@/components/ui/button";
import { getContent } from "@/lib/i18n";
import type { Locale } from "@/lib/routes";
import { contactEmail } from "@/lib/site";
import { ReadingPage } from "./ReadingPage";

export function ContactPage({ locale }: { locale: Locale }) {
  const { contact } = getContent(locale);

  return (
    <ReadingPage locale={locale} heading={contact.heading} intro={contact.intro}>
      <div className="mt-14 border-t border-beige pt-9">
        <p>{contact.write}</p>
        <a href={`mailto:${contactEmail}`} className={`font-display text-2xl break-all ${textButton}`}>
          {contactEmail}
        </a>
        <p className="mt-8 max-w-[52ch] text-ink-soft">{contact.note}</p>
      </div>
    </ReadingPage>
  );
}
