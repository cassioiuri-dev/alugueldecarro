import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing, type AppPathnames } from "@/i18n/routing";
import { SITE_URL } from "./constants";

const HREFLANG: Record<(typeof routing.locales)[number], string> = {
  pt: "pt-BR",
  en: "en-US",
};

export async function buildPageMetadata({
  locale,
  pathname,
  seoKey,
}: {
  locale: (typeof routing.locales)[number];
  pathname: AppPathnames;
  seoKey: string;
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "seo" });
  const tMeta = await getTranslations({ locale, namespace: "meta" });

  const title = t(`${seoKey}.title`);
  const description = t(`${seoKey}.description`);

  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[HREFLANG[loc]] = `${SITE_URL}${getPathname({ locale: loc, href: pathname })}`;
  }
  languages["x-default"] = `${SITE_URL}${getPathname({
    locale: routing.defaultLocale,
    href: pathname,
  })}`;

  const canonical = `${SITE_URL}${getPathname({ locale, href: pathname })}`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: tMeta("siteName"),
      locale: tMeta("ogLocale"),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
