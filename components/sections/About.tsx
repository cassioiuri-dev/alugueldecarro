import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  const t = useTranslations("about");
  const paragraphs = t.raw("story.paragraphs") as string[];
  const values = t.raw("values.items") as { title: string; description: string }[];

  return (
    <section id="sobre" className="scroll-mt-24 border-b border-border bg-ink-2 py-20 sm:py-28">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          align="left"
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div className="max-w-xl">
            <Reveal>
              <h3 className="mb-6 font-serif text-2xl text-cream">
                {t("story.heading")}
              </h3>
            </Reveal>
            <div className="flex flex-col gap-6">
              {paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={index * 0.08}>
                  <p className="text-base leading-relaxed text-muted">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <h3 className="mb-6 font-serif text-2xl text-cream">
                {t("values.heading")}
              </h3>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {values.map((value, index) => (
                <Reveal key={value.title} delay={index * 0.08}>
                  <Card className="h-full">
                    <h4 className="mb-2 text-lg font-semibold text-gold">
                      {value.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-muted">
                      {value.description}
                    </p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
