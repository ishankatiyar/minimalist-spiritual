import type { ReactNode } from "react";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { fontVariables } from "@/lib/fonts";
import { getContent } from "@/lib/i18n";
import type { Locale } from "@/lib/routes";
import { Header } from "./Header";

export function RootShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const { nav, siteName } = getContent(locale);

  return (
    <html lang={locale} className={fontVariables}>
      <body className="flex min-h-dvh flex-col overflow-x-clip">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-ivory focus:px-4 focus:py-2"
        >
          {nav.skip}
        </a>
        <MotionProvider>
          <Header locale={locale} nav={nav} siteName={siteName} />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
