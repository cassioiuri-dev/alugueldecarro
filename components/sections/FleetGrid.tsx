import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Carousel } from "@/components/ui/Carousel";
import { IMAGES } from "@/lib/images";

interface FleetCategory {
  id: keyof typeof IMAGES.fleet;
  name: string;
  description: string;
  capacity: string;
  features: string[];
}

export function FleetGrid() {
  const t = useTranslations("fleet");
  const categories = t.raw("categories") as FleetCategory[];

  return (
    <Carousel gridClassName="md:grid-cols-2">
      {categories.map((category, index) => (
        <Reveal key={category.id} delay={index * 0.08}>
          <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-ink-2 transition-colors duration-200 hover:border-gold/40">
            <MediaFrame
              src={IMAGES.fleet[category.id]?.src ?? null}
              alt={category.name}
              aspectClassName="aspect-[16/10]"
              className="rounded-none border-0 border-b border-border"
            />
            <div className="flex flex-1 flex-col gap-4 p-8">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-serif text-2xl text-cream">{category.name}</h3>
                <span className="whitespace-nowrap rounded-full border border-gold/40 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gold">
                  {category.capacity}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                {category.description}
              </p>
              <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
                {category.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-cream/80"
                  >
                    <span className="h-1 w-1 rounded-full bg-gold" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      ))}
    </Carousel>
  );
}
