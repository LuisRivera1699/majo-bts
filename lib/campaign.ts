/** Fondo por defecto si no defines `NEXT_PUBLIC_CAMPAIGN_BG_URL` (host en next.config → remotePatterns). */
const CAMPAIGN_HERO_IMAGE_FALLBACK =
  "https://wallpapers.com/images/featured/bts-utd6rlso6dvav5az.jpg";

/**
 * Imagen de fondo del hero y OG.
 * Pon tu foto en `public/` (ej. `public/majo-bg.jpg`) y usa `NEXT_PUBLIC_CAMPAIGN_BG_URL=/majo-bg.jpg`
 * en `.env.local`, o una URL absoluta (añade el host en `next.config.mjs` → `images.remotePatterns` si aplica).
 */
export function getCampaignHeroImageUrl(): string {
  const url = process.env.NEXT_PUBLIC_CAMPAIGN_BG_URL?.trim();
  if (url) return url;
  return CAMPAIGN_HERO_IMAGE_FALLBACK;
}

/** @deprecated Preferir `getCampaignHeroImageUrl()` */
export const CAMPAIGN_HERO_IMAGE = CAMPAIGN_HERO_IMAGE_FALLBACK;

export const CAMPAIGN_OG_IMAGE = getCampaignHeroImageUrl();
