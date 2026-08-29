function resolveSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, "");

  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim();
  if (vercel) {
    return vercel.startsWith("http") ? vercel.replace(/\/$/, "") : `https://${vercel}`;
  }

  return "https://loffter.by";
}

export const site = {
  name: "LOFFTER.BY",
  tagline: "МЕБЕЛЬ НА ЗАКАЗ",
  phone: "+375 44 573 01 29",
  phoneHref: "tel:+375445730129",
  instagram: "https://www.instagram.com/loffter.by",
  instagramHandle: "@loffter.by",
  url: resolveSiteUrl(),
  country: "Беларусь",
  description:
    "Собственное производство. Металл и дерево. От обувницы до мебели для лофт-апартаментов. Ворота, заборы и сварка металлоконструкций.",
} as const;
