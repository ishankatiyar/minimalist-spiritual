import type { MetadataRoute } from "next";
import { locales, pages, pathFor } from "@/lib/routes";
import { siteUrl } from "@/lib/site";

const absolute = (path: string) => new URL(path, siteUrl).href;

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((page) =>
    locales.map((locale) => ({
      url: absolute(pathFor(locale, page)),
      alternates: {
        languages: Object.fromEntries(locales.map((other) => [other, absolute(pathFor(other, page))])),
      },
    })),
  );
}
