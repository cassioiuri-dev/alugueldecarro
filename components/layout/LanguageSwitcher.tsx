"use client";

import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const FLAGS: Record<(typeof routing.locales)[number], string> = {
  pt: "🇧🇷",
  en: "🇺🇸",
};

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("common");

  function switchTo(nextLocale: (typeof routing.locales)[number]) {
    if (nextLocale === locale) return;
    const targetPath = getPathname({ locale: nextLocale, href: pathname });
    const hash =
      pathname === "/" && typeof window !== "undefined" ? window.location.hash : "";
    router.push(`${targetPath}${hash}`);
  }

  return (
    <div
      className={`flex items-center gap-1.5 ${className}`}
      role="group"
      aria-label={t("languagePt") + " / " + t("languageEn")}
    >
      {routing.locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => switchTo(loc)}
          aria-pressed={locale === loc}
          aria-label={loc === "pt" ? t("languagePt") : t("languageEn")}
          className={`flex h-8 w-8 items-center justify-center rounded-full text-lg leading-none transition-all duration-200 ${
            locale === loc
              ? "ring-2 ring-gold opacity-100"
              : "opacity-50 grayscale hover:opacity-80 hover:grayscale-0"
          }`}
        >
          <span aria-hidden="true">{FLAGS[loc]}</span>
        </button>
      ))}
    </div>
  );
}
