import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactForm";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Contact() {
  const t = useTranslations("contact");
  const tCommon = useTranslations("common");
  const tw = useTranslations("contact.whatsapp");
  const whatsappHref = buildWhatsAppLink(tw("defaultMessage"));

  return (
    <section id="contato" className="scroll-mt-24 bg-ink py-20 sm:py-28">
      <Container>
        <SectionHeading
          align="left"
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[2fr_1fr]">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-6 rounded-2xl border border-border bg-ink-2 p-8">
              <h3 className="font-serif text-xl text-cream">
                {t("sidebar.heading")}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {t("sidebar.note")}
              </p>
              <dl className="flex flex-col gap-3 border-t border-border pt-6 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">WhatsApp</dt>
                  <dd>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold transition-colors duration-200 hover:text-gold-light"
                    >
                      +55 21 99925-6228
                    </a>
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">{tCommon("address")}</dt>
                  <dd className="text-right text-cream">{tCommon("addressValue")}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">{tCommon("hours")}</dt>
                  <dd className="text-cream">{tCommon("hoursValue")}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
