import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FleetGrid } from "./FleetGrid";

export function Fleet() {
  const t = useTranslations("fleet");

  return (
    <section id="frota" className="scroll-mt-24 border-b border-border bg-ink-2 py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <FleetGrid />
      </Container>
    </section>
  );
}
