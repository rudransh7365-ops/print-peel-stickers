/**
 * PRINT&PEEL site configuration.
 * The WhatsApp destination lives here only — it is never rendered on the site.
 * Replace the digits below with your number in international format (no + / spaces).
 */
export const WHATSAPP_NUMBER = "918517022565";

export const BRAND = {
  name: "PRINT&PEEL",
  tagline: "Print it. Peel it. Make it yours.",
};

/** Free delivery threshold in ₹ — change here and the whole site follows. */
export const FREE_DELIVERY_THRESHOLD = 180;
export const DELIVERY_FEE_LOCAL = 40;
export const DELIVERY_FEE_STANDARD = 80;

export const CURRENCY = "₹";

export const formatPrice = (n: number) => `${CURRENCY}${n}`;

/** Sticker finish options. Posters are unaffected. */
export const FINISH_MATTE_PRICE = 10;
export const FINISH_GLOSSY_PRICE = 12;

export type StickerFinish = "Vinyl Matte" | "Vinyl Glossy";

export const STICKER_FINISHES: {
  label: StickerFinish;
  price: number;
  tagline: string;
}[] = [
  { label: "Vinyl Matte", price: FINISH_MATTE_PRICE, tagline: "Matte (Non-glare, soft finish)" },
  {
    label: "Vinyl Glossy",
    price: FINISH_GLOSSY_PRICE,
    tagline: "Glossy (Shiny, high-reflection finish)",
  },
];

/** Final unit price for a sticker line, given its finish. */
export function stickerPriceForFinish(basePrice: number, finish: StickerFinish): number {
  return finish === "Vinyl Glossy" ? basePrice + 2 : basePrice;
}

export function finishTagline(finish: StickerFinish): string {
  return STICKER_FINISHES.find((f) => f.label === finish)?.tagline ?? finish;
}

/** Only Gwalior/GWL is currently serviceable. */
export function isServiceableCity(city: string): boolean {
  const lower = city.trim().toLowerCase();
  return lower.includes("gwl") || lower.includes("gwalior");
}

/** Returns the delivery fee based on the customer's city. */
export function deliveryFeeForCity(city: string): number {
  const lower = city.trim().toLowerCase();
  if (lower.includes("gwl") || lower.includes("gwalior")) return DELIVERY_FEE_LOCAL;
  return DELIVERY_FEE_STANDARD;
}
