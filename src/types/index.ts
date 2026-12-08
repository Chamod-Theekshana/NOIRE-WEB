export type FragranceNote =
  | "Woody"
  | "Oud"
  | "Amber"
  | "Floral"
  | "Fresh"
  | "Oriental"
  | "Gourmand"
  | "Citrus";

export type CollectionSlug = "men" | "women" | "unisex" | "private-collection";

export type GenderCategory = "Men" | "Women" | "Unisex";

export type ConcentrationType = "Eau de Parfum" | "Extrait de Parfum";

export interface ProductSizeOption {
  label: string;
  volumeMl: number;
  price: number;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  quote: string;
  date: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  concentration: ConcentrationType;
  volumeMl: number;
  price: number;
  sizes: ProductSizeOption[];
  rating: number;
  reviewCount: number;
  badge?: "Bestseller" | "New Arrival" | "The Signature";
  gender: GenderCategory;
  primaryFamily: FragranceNote;
  notes: FragranceNote[];
  collections: CollectionSlug[];
  shortDescription: string;
  story: string;
  longevity: string;
  sillage: string;
  notePyramid: {
    top: string[];
    heart: string[];
    base: string[];
  };
  images: string[];
  reviews: ProductReview[];
  featuredOrder: number;
  bestsellerRank: number;
  arrivalRank: number;
}

export interface CollectionItem {
  slug: CollectionSlug;
  title: string;
  tagline: string;
  eyebrow: string;
  description: string;
  editorialNote: string;
  image: string;
}

export interface FragranceEdit {
  note: FragranceNote;
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  image: string;
}

export interface Testimonial {
  id: string;
  author: string;
  productName: string;
  productSlug: string;
  rating: number;
  quote: string;
}

export interface BrandValue {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
}

export interface JournalArticle {
  slug: string;
  category: string;
  title: string;
  readTime: string;
  date: string;
  excerpt: string;
  image: string;
  paragraphs: string[];
}

export interface FaqItem {
  id: string;
  category: "Fragrances" | "Shipping & Packaging" | "Orders & Returns" | "Gifting";
  question: string;
  answer: string;
}

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  concentration: ConcentrationType;
  sizeLabel: string;
  price: number;
  image: string;
  quantity: number;
}

export interface ToastMessage {
  id: string;
  message: string;
}
