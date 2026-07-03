import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServicesGrid } from "./ServicesGrid";

export function Services() {
  const t = useTranslations("services");

  return (
    <section id="servicos" className="scroll-mt-24 border-b border-border bg-ink py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <ServicesGrid />
      </Container>
    </section>
  );
}
