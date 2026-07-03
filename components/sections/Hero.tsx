import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { IMAGES } from "@/lib/images";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Hero() {
  const t = useTranslations("hero");
  const tw = useTranslations("contact.whatsapp");
  const whatsappHref = buildWhatsAppLink(tw("defaultMessage"));

  return (
    <section
      id="inicio"
      className="relative scroll-mt-24 overflow-hidden border-b border-border bg-ink"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(201,166,96,0.18), transparent 45%), radial-gradient(circle at 80% 0%, rgba(201,166,96,0.12), transparent 40%)",
        }}
      />
      <Container className="relative grid grid-cols-1 items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:py-32">
        <MediaFrame
          src={IMAGES.hero.src}
          alt={t("title")}
          aspectClassName="aspect-[4/5]"
          priority
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="order-first w-full lg:order-2"
        />

        <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:gap-8 lg:text-left">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            {t("eyebrow")}
          </span>
          <h1 className="max-w-xl font-serif text-[42px] leading-[1.08] text-balance text-cream md:text-[56px] lg:text-[76px] xl:text-[84px]">
            {t("title")}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            {t("subtitle")}
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row lg:items-start">
            <LinkButton href={whatsappHref as `https://${string}`} variant="primary">
              {t("ctaPrimary")}
            </LinkButton>
            <LinkButton href="#frota" variant="outline">
              {t("ctaSecondary")}
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
