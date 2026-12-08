import type { CollectionSlug, FragranceNote, Product } from "@/types";

export const PRODUCTS: Product[] = [
  {
    id: "noir-absolu",
    slug: "noir-absolu",
    name: "NOIR ABSOLU",
    concentration: "Eau de Parfum",
    volumeMl: 100,
    price: 185,
    sizes: [
      { label: "30 ML", volumeMl: 30, price: 93 },
      { label: "50 ML", volumeMl: 50, price: 130 },
      { label: "100 ML", volumeMl: 100, price: 185 },
    ],
    rating: 4.9,
    reviewCount: 128,
    badge: "Bestseller",
    gender: "Men",
    primaryFamily: "Woody",
    notes: ["Woody", "Fresh", "Citrus"],
    collections: ["men"],
    shortDescription:
      "Crisp Calabrian bergamot and crushed black pepper settle into smoked Atlas cedarwood, powdery iris, and luminous sandalwood.",
    story:
      "Conceived as the cornerstone of the house, NOIR ABSOLU captures the quiet magnetism of tailored obsidian wool and rain-cooled marble. A crisp opening of Calabrian bergamot and black pepper yields to an architectural heart of iris and cedarwood before resting on creamy Australian sandalwood and skin-warm musk.",
    longevity: "8 – 10 Hours",
    sillage: "Moderate to Intimate",
    notePyramid: {
      top: ["Bergamot", "Black Pepper"],
      heart: ["Cedarwood", "Iris"],
      base: ["Sandalwood", "Musk"],
    },
    images: [
      "/images/noir-absolu.webp",
      "/images/ingredients.webp",
      "/images/men.webp",
    ],
    reviews: [
      {
        id: "na-1",
        author: "Alexandra M.",
        rating: 5,
        quote:
          "A fragrance that feels like a part of me. Understated, yet absolutely unforgettable.",
        date: "Sample Review",
      },
      {
        id: "na-2",
        author: "Julian V.",
        rating: 5,
        quote:
          "Dry cedarwood and iris done with remarkable restraint. Lasts cleanly from morning meetings into evening.",
        date: "Sample Review",
      },
    ],
    featuredOrder: 1,
    bestsellerRank: 1,
    arrivalRank: 3,
  },
  {
    id: "golden-ember",
    slug: "golden-ember",
    name: "GOLDEN EMBER",
    concentration: "Extrait de Parfum",
    volumeMl: 100,
    price: 210,
    sizes: [
      { label: "30 ML", volumeMl: 30, price: 105 },
      { label: "50 ML", volumeMl: 50, price: 147 },
      { label: "100 ML", volumeMl: 100, price: 210 },
    ],
    rating: 4.9,
    reviewCount: 96,
    gender: "Unisex",
    primaryFamily: "Amber",
    notes: ["Amber", "Oriental", "Gourmand"],
    collections: ["unisex", "women", "private-collection"],
    shortDescription:
      "Luminous saffron and bitter mandarin melt into liquid golden amber, Siamese benzoin, and roasted tonka bean.",
    story:
      "Composed at Extrait de Parfum concentration, GOLDEN EMBER evokes the last amber light spilling across dark stone. Warm threads of red saffron illuminate molten resin and benzoin tears, softened by Madagascar vanilla and roasted tonka bean for a skin-close glow that lingers past midnight.",
    longevity: "10 – 12 Hours",
    sillage: "Enveloping",
    notePyramid: {
      top: ["Saffron", "Mandarin"],
      heart: ["Amber", "Benzoin"],
      base: ["Vanilla", "Tonka Bean"],
    },
    images: [
      "/images/golden-ember.webp",
      "/images/ingredients.webp",
      "/images/private.webp",
    ],
    reviews: [
      {
        id: "ge-1",
        author: "Sofia L.",
        rating: 5,
        quote:
          "Golden Ember is pure warmth. Every time I wear it, someone asks what it is.",
        date: "Sample Review",
      },
      {
        id: "ge-2",
        author: "Camille D.",
        rating: 5,
        quote:
          "Rich without ever turning cloying. The saffron and benzoin balance feels genuinely artisanal.",
        date: "Sample Review",
      },
    ],
    featuredOrder: 2,
    bestsellerRank: 2,
    arrivalRank: 4,
  },
  {
    id: "velvet-oud",
    slug: "velvet-oud",
    name: "VELVET OUD",
    concentration: "Eau de Parfum",
    volumeMl: 100,
    price: 195,
    sizes: [
      { label: "30 ML", volumeMl: 30, price: 98 },
      { label: "50 ML", volumeMl: 50, price: 137 },
      { label: "100 ML", volumeMl: 100, price: 195 },
    ],
    rating: 4.8,
    reviewCount: 84,
    gender: "Unisex",
    primaryFamily: "Oud",
    notes: ["Oud", "Woody", "Oriental"],
    collections: ["unisex", "men", "private-collection"],
    shortDescription:
      "Spiced green cardamom and aged agarwood draped over Bulgarian rose, brushed suede, and dark Indonesian patchouli.",
    story:
      "VELVET OUD reimagines precious agarwood through a tailored modern lens. Rather than overwhelming with smoke, spiced cardamom and crimson rose wrap the resinous oud core in supple suede and earthy patchouli—commanding presence without raising its voice.",
    longevity: "9 – 11 Hours",
    sillage: "Refined & Persistent",
    notePyramid: {
      top: ["Cardamom", "Saffron"],
      heart: ["Oud", "Bulgarian Rose"],
      base: ["Suede", "Patchouli"],
    },
    images: [
      "/images/velvet-oud.webp",
      "/images/ingredients.webp",
      "/images/unisex.webp",
    ],
    reviews: [
      {
        id: "vo-1",
        author: "James R.",
        rating: 5,
        quote:
          "Velvet Oud is extraordinary. Rich, refined, and unlike anything in my collection.",
        date: "Sample Review",
      },
      {
        id: "vo-2",
        author: "Henrik S.",
        rating: 5,
        quote:
          "The suede dry-down softens the oud beautifully. Deeply memorable in cooler air.",
        date: "Sample Review",
      },
    ],
    featuredOrder: 3,
    bestsellerRank: 3,
    arrivalRank: 2,
  },
  {
    id: "midnight-rose",
    slug: "midnight-rose",
    name: "MIDNIGHT ROSE",
    concentration: "Eau de Parfum",
    volumeMl: 100,
    price: 175,
    sizes: [
      { label: "30 ML", volumeMl: 30, price: 88 },
      { label: "50 ML", volumeMl: 50, price: 122 },
      { label: "100 ML", volumeMl: 100, price: 175 },
    ],
    rating: 4.9,
    reviewCount: 112,
    badge: "New Arrival",
    gender: "Women",
    primaryFamily: "Floral",
    notes: ["Floral", "Fresh"],
    collections: ["women"],
    shortDescription:
      "Dark blackcurrant bud and pink pepper open onto nocturnal Damask rose, night-blooming jasmine, and sheer white musk.",
    story:
      "Far removed from sunlit garden florals, MIDNIGHT ROSE is a study in velvet chiaroscuro. Tart blackcurrant and bright pink pepper spark against lush Damask rose petals gathered after dusk, grounded by cool patchouli leaf and luminous white musk.",
    longevity: "8 – 9 Hours",
    sillage: "Graceful & Luminous",
    notePyramid: {
      top: ["Blackcurrant", "Pink Pepper"],
      heart: ["Damask Rose", "Jasmine"],
      base: ["White Musk", "Patchouli"],
    },
    images: [
      "/images/midnight-rose.webp",
      "/images/ingredients.webp",
      "/images/women.webp",
    ],
    reviews: [
      {
        id: "mr-1",
        author: "Elena K.",
        rating: 5,
        quote:
          "A dark, architectural rose with sparkling berries at the top. Effortlessly elegant.",
        date: "Sample Review",
      },
      {
        id: "mr-2",
        author: "Nadia P.",
        rating: 5,
        quote:
          "Mysterious yet airy enough for daily wear. The bottle looks sculptural on my vanity.",
        date: "Sample Review",
      },
    ],
    featuredOrder: 4,
    bestsellerRank: 4,
    arrivalRank: 1,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductsByCollection(slug: CollectionSlug): Product[] {
  return PRODUCTS.filter((product) => product.collections.includes(slug));
}

export function getProductsByNote(note: FragranceNote): Product[] {
  return PRODUCTS.filter((product) => product.notes.includes(note));
}

export function getRelatedProducts(product: Product, count = 3): Product[] {
  return PRODUCTS.filter((candidate) => candidate.id !== product.id).slice(
    0,
    count
  );
}
