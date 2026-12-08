"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Star, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/format";

export function ProductQuickView() {
  const { quickViewProduct, closeQuickView, addToCart } = useStore();
  const [selectedSize, setSelectedSize] = useState<string>("100 ML");

  useEffect(() => {
    if (!quickViewProduct) return;
    setSelectedSize(
      quickViewProduct.sizes[quickViewProduct.sizes.length - 1]?.label ?? "100 ML"
    );
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeQuickView();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [quickViewProduct, closeQuickView]);

  const activeSizeOption =
    quickViewProduct?.sizes.find((s) => s.label === selectedSize) ??
    quickViewProduct?.sizes[quickViewProduct.sizes.length - 1];

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${quickViewProduct.name}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuickView}
            className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.28 }}
            className="relative z-10 grid w-full max-w-[740px] grid-cols-1 border border-border bg-secondary shadow-[0_20px_80px_rgba(0,0,0,0.7)] md:grid-cols-[1fr_1.15fr]"
          >
            <button
              type="button"
              onClick={closeQuickView}
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-20 p-1.5 text-muted-foreground transition-colors hover:text-primary"
            >
              <X className="h-5 w-5" strokeWidth={1.25} />
            </button>

            <div className="relative aspect-[4/5] w-full bg-card">
              <Image
                src={quickViewProduct.images[0] ?? "/images/noir-absolu.webp"}
                alt={quickViewProduct.name}
                fill
                sizes="(max-width: 768px) 90vw, 340px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-7">
              <div>
                <p className="eyebrow">
                  {quickViewProduct.primaryFamily} · {quickViewProduct.concentration}
                </p>
                <h2 className="mt-2 font-display text-[36px] leading-none text-foreground">
                  {quickViewProduct.name}
                </h2>

                <div className="mt-3 flex items-center gap-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-2.5 w-2.5 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-muted-foreground">
                    {quickViewProduct.rating.toFixed(1)} ({quickViewProduct.reviewCount})
                  </span>
                </div>

                <p className="mt-4 text-[18px] text-primary">
                  {formatPrice(activeSizeOption?.price ?? quickViewProduct.price)}
                </p>

                <p className="mt-4 text-[12px] leading-[1.85] text-muted-foreground">
                  {quickViewProduct.shortDescription}
                </p>

                <div className="mt-5">
                  <p className="mb-2 text-[9px] uppercase text-muted-foreground">
                    Select Size
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.sizes.map((size) => {
                      const active = size.label === selectedSize;
                      return (
                        <button
                          key={size.label}
                          type="button"
                          onClick={() => setSelectedSize(size.label)}
                          className={`border px-3.5 py-2 text-[10px] uppercase transition-colors ${
                            active
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border text-foreground hover:border-primary"
                          }`}
                        >
                          {size.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct, selectedSize, 1);
                    closeQuickView();
                  }}
                  className="luxury-button w-full"
                >
                  <span>
                    Add to Bag —{" "}
                    {formatPrice(activeSizeOption?.price ?? quickViewProduct.price)}
                  </span>
                </button>

                <Link
                  href={`/product/${quickViewProduct.slug}`}
                  onClick={closeQuickView}
                  className="editorial-button justify-center"
                >
                  <span>View the Fragrance</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
