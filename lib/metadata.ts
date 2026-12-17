import type { Metadata } from "next";
import { getContent } from "./i18n";
import { pathFor, type Locale, type Page } from "./routes";
import { siteUrl } from "./site";

export function pageMetadata(locale: Locale, page: Page = ""): Metadata {
  const { siteName, meta } = getContent(locale);
  const { title, description } = meta[page || "home"];
  const fullTitle = page ? `${title} · ${siteName}` : title;
  const url = pathFor(locale, page);

  return {
    metadataBase: new URL(siteUrl),
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: pathFor("en", page),
        hi: pathFor("hi", page),
        "x-default": pathFor("en", page),
      },
    },
    openGraph: {
      type: "website",
      siteName,
      title: fullTitle,
      description,
      url,
      locale: locale === "hi" ? "hi_IN" : "en_IN",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: meta.imageAlt }],
    },
    twitter: { card: "summary_large_image" },
  };
}
