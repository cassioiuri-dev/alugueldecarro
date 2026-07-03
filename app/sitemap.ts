import type { MetadataRoute } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing, type AppPathnames } from "@/i18n/routing";
import { SITE_URL } from "@/lib/constants";

const HREFLANG: Record<(typeof routing.locales)[number], string> = {
  pt: "pt-BR",
  en: "en-US",
};

const pages = Object.keys(routing.pathnames) as AppPathnames[];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => {
    const languages: Record<string, string> = {};
    for (const locale of routing.locales) {
      languages[HREFLANG[locale]] = `${SITE_URL}${getPathname({ locale, href: page })}`;
    }
    languages["x-default"] = `${SITE_URL}${getPathname({
      locale: routing.defaultLocale,
      href: page,
    })}`;

    return {
      url: `${SITE_URL}${getPathname({ locale: routing.defaultLocale, href: page })}`,
      lastModified: new Date(),
      alternates: { languages },
    };
  });
}
