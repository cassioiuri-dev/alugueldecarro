import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pt", "en"],
  defaultLocale: "pt",
  localePrefix: "always",
  pathnames: {
    "/": "/",
    "/privacy-policy": {
      pt: "/politica-de-privacidade",
      en: "/privacy-policy",
    },
    "/terms": {
      pt: "/termos-de-uso",
      en: "/terms-of-use",
    },
  },
});

export type AppPathnames = keyof typeof routing.pathnames;
