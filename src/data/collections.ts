import type { CollectionItem, CollectionSlug, FragranceEdit, FragranceNote } from "@/types";

export const COLLECTIONS: CollectionItem[] = [
  {
    slug: "men",
    title: "MEN",
    tagline: "Bold & Distinctive",
    eyebrow: "TAILORED ARCHITECTURE",
    description:
      "Dry cedarwood, smoked vetiver, and black pepper compositions sculpted for quiet authority and enduring poise.",
    editorialNote:
      "Designed for sharp lines and shadowed warmth, the Men's Collection pairs crisp mineral openings with deep woody foundations.",
    image: "/images/men.webp",
  },
  {
    slug: "women",
    title: "WOMEN",
    tagline: "Elegant & Captivating",
    eyebrow: "CHIAROSCURO GRACE",
    description:
      "Velvet Damask rose, nocturnal jasmine, and golden resins that balance luminous delicacy with unmistakable depth.",
    editorialNote:
      "Crafted to move fluidly from daylight clarity to evening intrigue, each composition celebrates presence without excess.",
    image: "/images/women.webp",
  },
  {
    slug: "unisex",
    title: "UNISEX",
    tagline: "Beyond Boundaries",
    eyebrow: "FORM WITHOUT CONVENTION",
    description:
      "Gender-free olfactory studies uniting saffron, suede, amber, and rare agarwood into pure personal expression.",
    editorialNote:
      "Created for skin rather than labels—adaptable, layered compositions that evolve uniquely on every wearer.",
    image: "/images/unisex.webp",
  },
  {
    slug: "private-collection",
    title: "PRIVATE COLLECTION",
    tagline: "Rare & Exclusive",
    eyebrow: "THE EXTRAORDINARY, REDEFINED",
    description:
      "Reserved small-batch Extraits and aged resinous blends distilled with our most coveted botanical harvests.",
    editorialNote:
      "Numbered releases aged slowly in dark glass, crafted for collectors who value stillness, texture, and rarity.",
    image: "/images/private.webp",
  },
];

export const FRAGRANCE_NOTES: FragranceNote[] = [
  "Woody",
  "Oud",
  "Amber",
  "Floral",
  "Fresh",
  "Oriental",
  "Gourmand",
  "Citrus",
];

export const FRAGRANCE_EDITS: Record<FragranceNote, FragranceEdit> = {
  Woody: {
    note: "Woody",
    eyebrow: "THE WOODY EDIT",
    heading: "Woody. Unmistakably you.",
    description:
      "Grounded in warmth. A lasting impression of cedar, sandalwood and quiet strength.",
    ctaLabel: "EXPLORE WOODY FRAGRANCES",
    image: "/images/ingredients.webp",
  },
  Oud: {
    note: "Oud",
    eyebrow: "THE OUD EDIT",
    heading: "Oud. Unmistakably you.",
    description:
      "Rare, resinous and captivating. The extraordinary depth of precious agarwood.",
    ctaLabel: "EXPLORE OUD FRAGRANCES",
    image: "/images/ingredients.webp",
  },
  Amber: {
    note: "Amber",
    eyebrow: "THE AMBER EDIT",
    heading: "Amber. Unmistakably you.",
    description:
      "Golden warmth. Sensual resins and soft spices, glowing long into the evening.",
    ctaLabel: "EXPLORE AMBER FRAGRANCES",
    image: "/images/ingredients.webp",
  },
  Floral: {
    note: "Floral",
    eyebrow: "THE FLORAL EDIT",
    heading: "Floral. Unmistakably you.",
    description:
      "Petals with presence. A modern expression of rose, jasmine and luminous elegance.",
    ctaLabel: "EXPLORE FLORAL FRAGRANCES",
    image: "/images/ingredients.webp",
  },
  Fresh: {
    note: "Fresh",
    eyebrow: "THE FRESH EDIT",
    heading: "Fresh. Unmistakably you.",
    description:
      "Effortlessly luminous. Crisp green notes and airy, invigorating compositions.",
    ctaLabel: "EXPLORE FRESH FRAGRANCES",
    image: "/images/ingredients.webp",
  },
  Oriental: {
    note: "Oriental",
    eyebrow: "THE ORIENTAL EDIT",
    heading: "Oriental. Unmistakably you.",
    description:
      "An opulent encounter. Rich spices, precious woods and enveloping resins.",
    ctaLabel: "EXPLORE ORIENTAL FRAGRANCES",
    image: "/images/ingredients.webp",
  },
  Gourmand: {
    note: "Gourmand",
    eyebrow: "THE GOURMAND EDIT",
    heading: "Gourmand. Unmistakably you.",
    description:
      "A delicious intrigue. Vanilla and tonka, balanced with sophisticated depth.",
    ctaLabel: "EXPLORE GOURMAND FRAGRANCES",
    image: "/images/ingredients.webp",
  },
  Citrus: {
    note: "Citrus",
    eyebrow: "THE CITRUS EDIT",
    heading: "Citrus. Unmistakably you.",
    description:
      "A brilliant beginning. Bergamot and sparkling citrus with an elegant finish.",
    ctaLabel: "EXPLORE CITRUS FRAGRANCES",
    image: "/images/ingredients.webp",
  },
};

export function getCollectionBySlug(slug: string): CollectionItem | undefined {
  return COLLECTIONS.find((item) => item.slug === slug);
}

export function isValidCollectionSlug(slug: string): slug is CollectionSlug {
  return COLLECTIONS.some((item) => item.slug === slug);
}
