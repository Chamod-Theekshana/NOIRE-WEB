"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Heart, Minus, Plus, Star } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/format";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/products/ProductGrid";
import type { Product } from "@/types";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({
  product,
  related,
}: ProductDetailClientProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes[product.sizes.length - 1]?.label ?? `${product.volumeMl} ML`
  );
  const [quantity, setQuantity] = useState(1);

  const saved = isWishlisted(product.id);
  const activeSizeOption =
    product.sizes.find((s) => s.label === selectedSize) ??
    product.sizes[product.sizes.length - 1];
  const currentPrice = activeSizeOption?.price ?? product.price;
  const activeImage =
    product.images[activeImageIdx] ??
    product.images[0] ??
    "/images/noir-absolu.webp";

  return (
    <>
      <section className="container-wide py-12 max-md:py-8">
        <Breadcrumbs
          items={[
            { label: "Shop", href: "/shop" },
            { label: product.name },
          ]}
        />

        <div className="mt-4 grid grid-cols-1 gap-[70px] lg:grid-cols-[1.05fr_1fr] max-lg:gap-10">
          {/* Left: Imagery Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-border bg-card">
              <Image
                src={activeImage}
                alt={`${product.name} — view ${activeImageIdx + 1}`}
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 560px"
                className="object-cover"
              />
              {product.badge && (
                <span className="absolute left-5 top-5 text-[9px] uppercase tracking-[0.08em] text-primary">
                  {product.badge}
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3 sm:flex sm:gap-3">
              {product.images.map((img, idx) => {
                const isSelected = idx === activeImageIdx;
                return (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    className={`relative h-[86px] w-full overflow-hidden border bg-card transition-colors sm:w-[74px] ${
                      isSelected
                        ? "border-primary"
                        : "border-border opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Editorial Details & Purchase */}
          <div className="flex flex-col">
            <p className="eyebrow">
              {product.primaryFamily} · {product.concentration}
            </p>

            <h1 className="mt-2 font-display text-[53px] leading-[1.04] text-foreground max-md:text-[38px]">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <p className="text-[21px] text-primary">
                {formatPrice(currentPrice)}
              </p>
              <div className="flex items-center gap-2 border-l border-border pl-4">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3 w-3 fill-primary text-primary"
                    />
                  ))}
                </div>
                <span className="text-[11px] text-muted-foreground">
                  {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
              </div>
            </div>

            <p className="mt-5 text-[12px] leading-[1.9] text-muted-foreground">
              {product.shortDescription}
            </p>

            {/* Fragrance Notes Pyramid */}
            <div className="mt-7 grid grid-cols-3 gap-4 border-y border-border py-6 max-sm:grid-cols-1">
              <div>
                <p className="eyebrow text-[9px]">Top Notes</p>
                <p className="mt-2 text-[11px] leading-relaxed text-foreground">
                  {product.notePyramid.top.join(" · ")}
                </p>
              </div>
              <div>
                <p className="eyebrow text-[9px]">Heart Notes</p>
                <p className="mt-2 text-[11px] leading-relaxed text-foreground">
                  {product.notePyramid.heart.join(" · ")}
                </p>
              </div>
              <div>
                <p className="eyebrow text-[9px]">Base Notes</p>
                <p className="mt-2 text-[11px] leading-relaxed text-foreground">
                  {product.notePyramid.base.join(" · ")}
                </p>
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <div className="mb-2.5 flex items-center justify-between text-[10px] uppercase">
                <span className="text-muted-foreground">Select Volume</span>
                <span className="text-primary">{selectedSize}</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {product.sizes.map((size) => {
                  const active = size.label === selectedSize;
                  return (
                    <button
                      key={size.label}
                      type="button"
                      onClick={() => setSelectedSize(size.label)}
                      className={`border py-3 text-center transition-colors ${
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-transparent text-foreground hover:border-primary"
                      }`}
                    >
                      <span className="block text-[10px] font-medium uppercase">
                        {size.label}
                      </span>
                      <span
                        className={`mt-0.5 block text-[10px] ${
                          active ? "text-primary-foreground/80" : "text-muted-foreground"
                        }`}
                      >
                        {formatPrice(size.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Add to Bag + Wishlist */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex h-[49px] items-center border border-border">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-11 items-center justify-center text-muted-foreground transition-colors hover:text-primary"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[32px] text-center text-[12px] text-foreground">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-full w-11 items-center justify-center text-muted-foreground transition-colors hover:text-primary"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product, selectedSize, quantity)}
                className="luxury-button flex-1"
              >
                <span>
                  Add to Bag — {formatPrice(currentPrice * quantity)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
                className="inline-flex h-[49px] w-[49px] items-center justify-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Heart
                  className={`h-4 w-4 ${saved ? "fill-primary text-primary" : ""}`}
                  strokeWidth={1.25}
                />
              </button>
            </div>

            <p className="mt-4 text-[10px] text-muted-foreground">
              Complimentary shipping on orders over $150 · Presented in a NOIRÉ coffret.
            </p>

            {/* Editorial Accordions */}
            <div className="mt-8 divide-y divide-border border-y border-border">
              <details open className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[10px] uppercase tracking-[0.06em] text-foreground">
                  <span>The Fragrance Story</span>
                  <ChevronDown className="h-4 w-4 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-[12px] leading-[1.9] text-muted-foreground">
                  {product.story}
                </p>
              </details>

              <details className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[10px] uppercase tracking-[0.06em] text-foreground">
                  <span>Product Details</span>
                  <ChevronDown className="h-4 w-4 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <dl className="mt-3 grid grid-cols-2 gap-y-2 text-[11px]">
                  <dt className="text-muted-foreground">Concentration</dt>
                  <dd className="text-foreground">{product.concentration}</dd>
                  <dt className="text-muted-foreground">Olfactory Family</dt>
                  <dd className="text-foreground">{product.primaryFamily}</dd>
                  <dt className="text-muted-foreground">Longevity</dt>
                  <dd className="text-foreground">{product.longevity}</dd>
                  <dt className="text-muted-foreground">Sillage</dt>
                  <dd className="text-foreground">{product.sillage}</dd>
                </dl>
              </details>

              <details className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[10px] uppercase tracking-[0.06em] text-foreground">
                  <span>Shipping &amp; Returns</span>
                  <ChevronDown className="h-4 w-4 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-[12px] leading-[1.9] text-muted-foreground">
                  Orders over $150 receive complimentary standard insured delivery. Unopened flacons in their sealed coffret may be returned within 30 days.{" "}
                  <Link href="/shipping-returns" className="text-primary underline">
                    Read policy
                  </Link>
                  .
                </p>
              </details>

              <details className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[10px] uppercase tracking-[0.06em] text-foreground">
                  <span>Sample Impressions ({product.reviews.length})</span>
                  <ChevronDown className="h-4 w-4 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <div className="mt-3 space-y-4">
                  {product.reviews.map((rev) => (
                    <div key={rev.id} className="border-l border-primary/50 pl-3.5">
                      <p className="font-display text-[19px] leading-snug text-foreground">
                        &ldquo;{rev.quote}&rdquo;
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {rev.author} · {rev.date}
                      </p>
                    </div>
                  ))}
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* Related Fragrances */}
      <section className="section-pad container-wide border-t border-border">
        <div className="mb-9">
          <p className="eyebrow">CONTINUE YOUR DISCOVERY</p>
          <h2 className="mt-2 font-display text-[38px] text-foreground max-md:text-[30px]">
            ANOTHER SIDE OF YOU.
          </h2>
        </div>

        <ProductGrid products={related} columns={3} />
      </section>
    </>
  );
}
