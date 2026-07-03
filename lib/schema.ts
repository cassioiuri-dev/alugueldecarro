import { SITE_URL } from "./constants";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export function buildLocalBusinessSchema({
  locale,
  description,
}: {
  locale: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "AutomotiveBusiness",
    "@id": `${SITE_URL}/#business`,
    name: "Triunfo Service Transporte",
    description,
    url: SITE_URL,
    telephone: "+55-21-99925-6228",
    priceRange: "$$$",
    inLanguage: locale,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rio de Janeiro",
      addressRegion: "RJ",
      addressCountry: "BR",
    },
    areaServed: {
      "@type": "City",
      name: "Rio de Janeiro",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAYS,
      opens: "00:00",
      closes: "23:59",
    },
  };
}

export function buildFaqSchema({
  locale,
  items,
}: {
  locale: string;
  items: { question: string; answer: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildServiceSchema({
  locale,
  services,
}: {
  locale: string;
  services: { name: string; description: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    inLanguage: locale,
    itemListElement: services.map((service, index) => ({
      "@type": "Service",
      position: index + 1,
      name: service.name,
      description: service.description,
      provider: {
        "@type": "AutomotiveBusiness",
        name: "Triunfo Service Transporte",
      },
      areaServed: {
        "@type": "City",
        name: "Rio de Janeiro",
      },
    })),
  };
}
