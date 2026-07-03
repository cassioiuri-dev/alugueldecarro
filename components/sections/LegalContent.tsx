import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

interface LegalSection {
  heading: string;
  body: string;
}

export function LegalContent({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <section className="bg-ink py-24 sm:py-28">
      <Container className="max-w-3xl">
        <Reveal>
          <h1 className="font-serif text-3xl text-cream sm:text-4xl">{title}</h1>
          <p className="mt-3 text-xs uppercase tracking-widest text-gold">
            {updated}
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted">{intro}</p>
        </Reveal>

        <div className="mt-12 flex flex-col gap-10">
          {sections.map((section, index) => (
            <Reveal key={section.heading} delay={index * 0.05}>
              <h2 className="mb-3 font-serif text-xl text-cream">
                {section.heading}
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                {section.body}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
