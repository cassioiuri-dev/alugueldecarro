"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const SECTIONS = ["inicio", "sobre", "servicos", "frota", "seguranca", "faq", "contato"] as const;

export function Header() {
  const t = useTranslations("nav");
  const tw = useTranslations("contact.whatsapp");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("inicio");

  const whatsappHref = buildWhatsAppLink(tw("defaultMessage"));

  function navigateToSection(id: string, e: MouseEvent) {
    e.preventDefault();
    setOpen(false);
    // Wait for the menu-close re-render to commit and layout to settle
    // before scrolling, otherwise the header's height change (menu
    // collapsing) races with the scroll and the page lands on the wrong
    // section.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        history.replaceState(null, "", `#${id}`);
      });
    });
  }

  useEffect(() => {
    const elements = SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-ink/90 backdrop-blur">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,auto)_1fr_auto] items-center gap-3 px-4 py-4 sm:gap-4 sm:px-6 lg:px-10">
        <a
          href="#inicio"
          className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap font-serif text-base tracking-wide text-cream sm:text-lg lg:text-xl"
          onClick={(e) => navigateToSection("inicio", e)}
        >
          Triunfo <span className="text-gold">Service Transporte</span>
        </a>

        <nav className="hidden items-center justify-center gap-6 xl:flex">
          {SECTIONS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={`whitespace-nowrap text-sm font-medium tracking-wide transition-colors duration-200 ${
                active === id ? "text-gold" : "text-cream/80 hover:text-gold"
              }`}
            >
              {t(id)}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold uppercase tracking-[0.1em] text-ink transition-colors duration-200 hover:bg-gold-light sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {t("bookNow")}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("bookNow")}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-ink sm:hidden"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>

          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-cream xl:hidden"
            aria-expanded={open}
            aria-label={open ? t("close") : t("menu")}
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-200 ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-200 ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border bg-ink px-6 py-6 xl:hidden">
          <nav className="flex flex-col gap-5">
            {SECTIONS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => navigateToSection(id, e)}
                className={`text-base font-medium ${
                  active === id ? "text-gold" : "text-cream/85"
                }`}
              >
                {t(id)}
              </a>
            ))}
          </nav>
          <div className="mt-6 border-t border-border pt-6 sm:hidden">
            <LanguageSwitcher />
          </div>
        </div>
      ) : null}
    </header>
  );
}
