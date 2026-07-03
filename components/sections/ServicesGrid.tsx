import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Carousel } from "@/components/ui/Carousel";
import { IMAGES } from "@/lib/images";

interface ServiceItem {
  id: keyof typeof IMAGES.services;
  name: string;
  description: string;
}

export function ServicesGrid() {
  const t = useTranslations("services");
  const items = t.raw("items") as ServiceItem[];

  return (
    <Carousel gridClassName="md:grid-cols-2 lg:grid-cols-3">
      {items.map((service, index) => (
        <Reveal key={service.id} delay={index * 0.08}>
          <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-ink-2 transition-colors duration-200 hover:border-gold/40">
            <MediaFrame
              src={IMAGES.services[service.id]?.src ?? null}
              alt={service.name}
              aspectClassName="aspect-[4/3]"
              className="rounded-none border-0 border-b border-border"
            />
            <div className="flex flex-1 flex-col gap-3 p-7">
              <h3 className="text-lg font-semibold text-cream">{service.name}</h3>
              <p className="text-sm leading-relaxed text-muted">
                {service.description}
              </p>
            </div>
          </div>
        </Reveal>
      ))}
    </Carousel>
  );
}
