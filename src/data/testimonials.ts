import type { BrandValue, FaqItem, JournalArticle, Testimonial } from "@/types";

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "review-1",
    author: "Alexandra M.",
    productName: "NOIR ABSOLU",
    productSlug: "noir-absolu",
    rating: 5,
    quote:
      "“A fragrance that feels like a part of me. Understated, yet absolutely unforgettable.”",
  },
  {
    id: "review-2",
    author: "James R.",
    productName: "VELVET OUD",
    productSlug: "velvet-oud",
    rating: 5,
    quote:
      "“Velvet Oud is extraordinary. Rich, refined, and unlike anything in my collection.”",
  },
  {
    id: "review-3",
    author: "Sofia L.",
    productName: "GOLDEN EMBER",
    productSlug: "golden-ember",
    rating: 5,
    quote:
      "“Golden Ember is pure warmth. Every time I wear it, someone asks what it is.”",
  },
];

export const BRAND_VALUES: BrandValue[] = [
  {
    number: "01",
    eyebrow: "01 — THE NOIRÉ STANDARD",
    title: "Exceptional Ingredients",
    description: "Carefully selected fragrance ingredients.",
  },
  {
    number: "02",
    eyebrow: "02 — THE NOIRÉ STANDARD",
    title: "Artisanal Craftsmanship",
    description: "Every detail reflects our commitment to quality.",
  },
  {
    number: "03",
    eyebrow: "03 — THE NOIRÉ STANDARD",
    title: "Timeless Identity",
    description: "Scents designed to transcend trends.",
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "the-art-of-a-signature",
    category: "PHILOSOPHY",
    title: "The art of a signature",
    readTime: "4 MIN READ",
    date: "AUTUMN EDITION",
    excerpt:
      "Why true presence arrives quietly—and how restraint creates the most enduring memory in modern perfumery.",
    image: "/images/noire-hero.webp",
    paragraphs: [
      "A remarkable fragrance rarely announces itself across a crowded room. Instead, it reveals its architecture at conversational distance—an intimate trace left on wool, silk, and skin long after the wearer has moved on.",
      "At NOIRÉ, every composition begins with negative space. By stripping away ornamental sweetness and synthetic noise, our perfumers allow rare woods, cold-pressed citrus peels, and aged resins to breathe with clarity.",
      "Finding a signature is less about chasing seasonal releases and more about recognizing a chord that mirrors your own temperament—whether dry cedarwood, molten amber, or shadowed Damask rose.",
    ],
  },
  {
    slug: "the-extraordinary-depth-of-oud",
    category: "INGREDIENTS",
    title: "The extraordinary depth of oud",
    readTime: "5 MIN READ",
    date: "CRAFT SERIES",
    excerpt:
      "Tracing the centuries-old craft of resinous agarwood and how suede and rose temper its dark intensity.",
    image: "/images/ingredients.webp",
    paragraphs: [
      "Revered for centuries as liquid gold, genuine oud forms only when Aquilaria heartwood responds to nature by producing a dark, aromatic resin of extraordinary complexity.",
      "In VELVET OUD, we pair responsibly sourced agarwood with cool green cardamom and velvet Bulgarian rose petals. The floral bridge lifts the resin's smoky facets while supple suede rounds out its edges.",
      "The result is an oud composition designed for quiet evening sophistication—textured, nuanced, and remarkably wearable across seasons.",
    ],
  },
  {
    slug: "a-ritual-of-restraint",
    category: "RITUAL",
    title: "A ritual of restraint",
    readTime: "3 MIN READ",
    date: "HOUSE NOTES",
    excerpt:
      "From pulse-point placement to flacon preservation, thoughtful practices that let fine fragrance unfold as intended.",
    image: "/images/private.webp",
    paragraphs: [
      "Perfume behaves as living matter on skin. Applying two measured sprays to warm pulse points—the inner wrists, collarbone, or behind the ear—allows top notes of bergamot or saffron to bloom without bruising delicate molecules.",
      "Avoid rubbing wrists together after misting; friction accelerates top-note evaporation and flattens the transition into the heart.",
      "Store heavy smoked-glass flacons away from direct heat and sunlight so every drop retains the exact clarity intended on the day it was macerated.",
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Fragrances",
    question: "What is the difference between Eau de Parfum and Extrait de Parfum?",
    answer:
      "Eau de Parfum contains a 18–22% aromatic oil concentration balanced for luminous projection and 8–10 hour wear. Extrait de Parfum, such as GOLDEN EMBER, carries a higher 28–32% concentration for deeper warmth, skin-close radiance, and 10–12+ hours of longevity.",
  },
  {
    id: "faq-2",
    category: "Fragrances",
    question: "How should I store my NOIRÉ fragrance flacon?",
    answer:
      "Keep your flacon upright in a cool, shaded place away from direct sunlight and bathroom humidity. Our thick smoked and dark glass bottles are designed to help shield delicate botanical extracts from UV light.",
  },
  {
    id: "faq-3",
    category: "Shipping & Packaging",
    question: "Do you offer complimentary shipping?",
    answer:
      "Yes. All orders over $150 qualify for complimentary insured standard shipping. Orders below $150 incur a flat $15 shipping rate. Every 100 ml flacon qualifies automatically for complimentary delivery.",
  },
  {
    id: "faq-4",
    category: "Shipping & Packaging",
    question: "How are NOIRÉ orders packaged?",
    answer:
      "Each fragrance arrives nestled inside a rigid matte-black presentation coffret sealed with champagne-gold foil detailing and accompanied by an editorial scent card.",
  },
  {
    id: "faq-5",
    category: "Orders & Returns",
    question: "What is your return and exchange policy?",
    answer:
      "Unopened fragrances in their original sealed coffret may be returned or exchanged within 30 days of delivery. Contact our client care concierge with your order number to initiate a complimentary return label.",
  },
  {
    id: "faq-6",
    category: "Gifting",
    question: "Can I include a personalized gift note with my order?",
    answer:
      "Yes. Every order may include a complimentary embossed ivory message card prepared by hand prior to dispatch.",
  },
];
