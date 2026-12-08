"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Plus, Search, Star } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, openQuickView, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden border border-transparent bg-card transition-colors duration-300 group-hover:border-border">
        <Link
          href={`/product/${product.slug}`}
          className="relative block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.images[0] ?? "/images/noir-absolu.webp"}
            alt={`${product.name} — ${product.concentration}`}
            fill
            sizes="(max-width: 767px) 46vw, (max-width: 1100px) 24vw, 330px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
        </Link>

        {/* Top-left editorial badge */}
        {product.badge && (
          <span className="pointer-events-none absolute left-[14px] top-[17px] text-[8px] uppercase tracking-[0.06em] text-primary max-md:left-3 max-md:top-3 max-md:text-[7px]">
            {product.badge}
          </span>
        )}

        {/* Top-right wishlist button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={
            saved
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute right-[10px] top-[10px] z-10 inline-flex h-8 w-8 items-center justify-center text-muted-foreground transition-colors hover:text-primary"
        >
          <Heart
            className={`h-4 w-4 ${
              saved ? "fill-primary text-primary" : ""
            }`}
            strokeWidth={1.25}
          />
        </button>

        {/* Slide-up Quick Add & Quick View bar */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex items-center gap-1.5 transition-transform duration-300 ease-out md:translate-y-[65px] md:group-focus-within:translate-y-0 md:group-hover:translate-y-0">
          <button
            type="button"
            onClick={() => addToCart(product, `${product.volumeMl} ML`, 1)}
            className="luxury-button min-h-[38px] flex-1 bg-background/95 px-3 py-2 text-[9px] backdrop-blur-sm max-md:min-h-[34px] max-md:text-[8px]"
          >
            <span>Quick Add</span>
            <Plus className="h-3 w-3" />
          </button>

          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="luxury-button hidden min-h-[38px] w-9 bg-background/95 p-0 backdrop-blur-sm md:inline-flex"
          >
            <Search className="h-3.5 w-3.5" strokeWidth={1.35} />
          </button>
        </div>
      </div>

      {/* Info block */}
      <div className="pt-5 max-md:pt-3.5">
        <h3 className="font-sans text-[11px] font-normal uppercase tracking-[0.04em] text-foreground max-md:text-[10px]">
          <Link
            href={`/product/${product.slug}`}
            className="transition-colors hover:text-primary"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-1.5 flex items-baseline justify-between gap-2 text-[10px] max-md:text-[9px]">
          <span className="text-muted-foreground">
            {product.concentration} · {product.volumeMl} ml
          </span>
          <span className="text-foreground">{formatPrice(product.price)}</span>
        </div>

        <div className="mt-2 flex items-center gap-2">
          <div className="flex items-center gap-0.5" aria-label={`Rated ${product.rating} out of 5`}>
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className="h-[10px] w-[10px] fill-primary text-primary"
              />
            ))}
          </div>
          <span className="text-[9px] text-muted-foreground">
            {product.rating.toFixed(1)} ({product.reviewCount})
          </span>
        </div>
      </div>
    </article>
  );
}
