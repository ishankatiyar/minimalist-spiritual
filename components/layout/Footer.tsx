import Link from "next/link";
import { Lotus } from "@/components/illustrations/Lotus";
import { getContent } from "@/lib/i18n";
import { pathFor, type Locale } from "@/lib/routes";

export function Footer({ locale }: { locale: Locale }) {
  const { footer, radhe } = getContent(locale);
  const links = ["privacy", "about", "contact"] as const;

  return (
    <footer className="mt-auto pt-20 pb-12 sm:pt-28">
      <div className="mx-auto grid max-w-7xl items-end gap-8 px-5 sm:px-10 sm:grid-cols-[1fr_auto_1fr]">
        <p className="order-2 text-center text-sm text-ink-soft sm:order-none sm:text-left">{footer.made}</p>
        <div className="text-center">
          <Lotus className="mx-auto w-24" />
          <p lang="hi" className="mt-3 font-display text-lg">
            {radhe}
          </p>
        </div>
        <nav aria-label={footer.label} className="sm:justify-self-end">
          <ul className="flex flex-wrap justify-center gap-x-6 text-sm">
            {links.map((page) => (
              <li key={page}>
                <Link
                  href={pathFor(locale, page)}
                  className="inline-flex min-h-11 items-center text-ink-soft decoration-sage underline-offset-4 transition-colors duration-500 hover:text-ink hover:underline sm:min-h-0"
                >
                  {footer[page]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
