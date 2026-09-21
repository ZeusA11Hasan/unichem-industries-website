import { products } from "./products";

/** Hero bag product skins — diffuse maps in /public/textures */
export interface BagSkin {
  id: string;
  productId: string;
  name: string;
  shortName: string;
  category: string;
  blurb: string;
  price: number;
  originalPrice: number;
  mapUrl: string;
}

const HERO_PRODUCT_IDS = ["1", "2", "3", "4", "5", "6"] as const;

const MAP_BY_PRODUCT_ID: Record<string, string> = {
  "1": "/textures/bag-skin-skm-ready-mix.jpg",
  "2": "/textures/bag-skin-skm-sand-free.jpg",
  "3": "/textures/bag-skin-skm-block-fix.jpg",
  "4": "/textures/bag-skin-skm-bond-premium.jpg",
  "5": "/textures/bag-skin-skm-bond-silver.jpg",
  "6": "/textures/bag-skin-skm-bond-gold.jpg",
};

const SHORT_NAME: Record<string, string> = {
  "1": "Ready Mix",
  "2": "Sand Free",
  "3": "Block Fix",
  "4": "Bond Premium",
  "5": "Bond Silver",
  "6": "Bond Gold",
};

function firstSentence(text: string): string {
  const cleaned = text.replace(/\s+/g, " ").trim();
  const match = cleaned.match(/^(.+?[.!?])(?:\s|$)/);
  return match ? match[1] : cleaned.slice(0, 140);
}

export const bagSkins: BagSkin[] = HERO_PRODUCT_IDS.map((productId) => {
  const product = products.find((p) => p.id === productId);
  if (!product) throw new Error(`Missing product ${productId} for hero bag skin`);
  return {
    id: product.slug,
    productId: product.id,
    name: product.name,
    shortName: SHORT_NAME[productId] ?? product.name,
    category: product.category,
    blurb: firstSentence(product.desc),
    price: product.price,
    originalPrice: product.originalPrice,
    mapUrl: MAP_BY_PRODUCT_ID[productId],
  };
});
