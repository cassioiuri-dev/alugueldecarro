export interface ImageSlot {
  src: string | null;
}

function slot(src: string | null = null): ImageSlot {
  return { src };
}

/**
 * Central manifest of every photo slot on the site. All images live flat
 * under `public/images/` as WebP (no external URLs, no network dependency)
 * and are generated locally via `scripts/generate-placeholders.mjs`.
 * Replace any file in `public/images/` with a real photo exported as
 * `.webp` using the same filename and it's picked up automatically — no
 * code changes needed.
 */
export const IMAGES = {
  hero: slot("/images/hero.webp"),
  fleet: {
    "jeep-commander": slot("/images/commander.webp"),
    "corolla-cross": slot("/images/corolla-cross.webp"),
    hrv: slot("/images/hrv.webp"),
    virtus: slot("/images/virtus.webp"),
  },
  services: {
    "airport-transfer": slot("/images/airport-transfer.webp"),
    "corporate-events": slot("/images/corporate-events.webp"),
    weddings: slot("/images/wedding.webp"),
    "executive-travel": slot("/images/executive-travel.webp"),
    chauffeur: slot("/images/chauffeur.webp"),
    "hotel-vip": slot("/images/hotel-vip.webp"),
  },
} satisfies {
  hero: ImageSlot;
  fleet: Record<string, ImageSlot>;
  services: Record<string, ImageSlot>;
};
