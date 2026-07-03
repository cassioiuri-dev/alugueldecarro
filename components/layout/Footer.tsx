import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { AppPathnames } from "@/i18n/routing";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const serviceLinks = ["servicos", "frota", "contato"] as const;
const companyLinks = ["sobre", "seguranca", "faq"] as const;

const legalLinks: { href: AppPathnames; labelKey: string }[] = [
  { href: "/privacy-policy", labelKey: "privacy" },
  { href: "/terms", labelKey: "terms" },
];

export function Footer() {
  const tNav = useTranslations("nav");
  const tFooter = useTranslations("footer");
  const tCommon = useTranslations("common");
  const tLegal = useTranslations("legal");
  const tw = useTranslations("contact.whatsapp");
  const year = new Date().getFullYear();
  const whatsappHref = buildWhatsAppLink(tw("defaultMessage"));

  return (
    <footer className="border-t border-border bg-ink-2">
      <Container className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <span className="font-serif text-lg text-cream">
            Triunfo <span className="text-gold">Service Transporte</span>
          </span>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            {tFooter("description")}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {tFooter("columns.services")}
          </h3>
          <ul className="flex flex-col gap-3">
            {serviceLinks.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="text-sm text-cream/80 transition-colors duration-200 hover:text-gold"
                >
                  {tNav(id)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {tFooter("columns.company")}
          </h3>
          <ul className="flex flex-col gap-3">
            {companyLinks.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="text-sm text-cream/80 transition-colors duration-200 hover:text-gold"
                >
                  {tNav(id)}
                </a>
              </li>
            ))}
          </ul>
          <h3 className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {tFooter("columns.legal")}
          </h3>
          <ul className="flex flex-col gap-3">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-cream/80 transition-colors duration-200 hover:text-gold"
                >
                  {tLegal(`${link.labelKey}.title`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {tFooter("columns.contact")}
          </h3>
          <ul className="flex flex-col gap-2 text-sm text-cream/80">
            <li>{tCommon("addressValue")}</li>
            <li>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-gold"
              >
                WhatsApp: +55 21 99925-6228
              </a>
            </li>
            <li className="text-muted">{tCommon("hoursValue")}</li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-muted">
            {tFooter("rights", { year })}
          </p>
          <LanguageSwitcher />
        </Container>
      </div>
    </footer>
  );
}
