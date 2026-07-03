import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import { buildFaqSchema, buildServiceSchema } from "@/lib/schema";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Fleet } from "@/components/sections/Fleet";
import { Security } from "@/components/sections/Security";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";

type Props = { params: Promise<{ locale: (typeof routing.locales)[number] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata({ locale, pathname: "/", seoKey: "home" });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tServices = await getTranslations("services");
  const tFleet = await getTranslations("fleet");
  const tFaq = await getTranslations("faq");

  const offerings = [
    ...(tServices.raw("items") as { name: string; description: string }[]),
    ...(tFleet.raw("categories") as { name: string; description: string }[]),
  ];
  const serviceSchema = buildServiceSchema({ locale, services: offerings });
  const faqSchema = buildFaqSchema({
    locale,
    items: tFaq.raw("items") as { question: string; answer: string }[],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <About />
      <Services />
      <Fleet />
      <Security />
      <Faq />
      <Contact />
    </>
  );
}
