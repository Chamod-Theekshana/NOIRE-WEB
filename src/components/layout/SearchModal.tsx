"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { formatPrice } from "@/lib/format";

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!isSearchOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeSearch();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS;
    return PRODUCTS.filter((product) => {
      const haystack = [
        product.name,
        product.concentration,
        product.primaryFamily,
        product.gender,
        ...product.notes,
        ...product.notePyramid.top,
        ...product.notePyramid.heart,
        ...product.notePyramid.base,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search fragrances"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-[560px] border border-border bg-secondary p-7 shadow-[0_20px_80px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-display text-[30px] leading-tight text-foreground">
                  Discover your signature
                </h2>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Fragrances, notes and collections.
                </p>
              </div>
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="p-1 text-muted-foreground transition-colors hover:text-primary"
              >
                <X className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-3 border-b border-primary pb-2">
              <Search className="h-4 w-4 text-primary" strokeWidth={1.25} />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by fragrance or note (e.g. Oud, Rose, Amber)"
                autoFocus
                className="w-full bg-transparent font-display text-[22px] text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
              />
            </div>

            <div className="mt-5 max-h-[340px] divide-y divide-border overflow-y-auto">
              {results.length === 0 ? (
                <p className="py-8 text-center text-[12px] text-muted-foreground">
                  No fragrances found matching &ldquo;{query}&rdquo;.
                </p>
              ) : (
                results.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    onClick={closeSearch}
                    className="group flex items-center justify-between gap-4 py-3.5 transition-colors hover:bg-card/50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative h-[80px] w-[65px] shrink-0 overflow-hidden bg-card">
                        <Image
                          src={product.images[0] ?? "/images/noir-absolu.webp"}
                          alt={product.name}
                          fill
                          sizes="65px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-[11px] uppercase text-foreground transition-colors group-hover:text-primary">
                          {product.name}
                        </p>
                        <p className="mt-1 text-[10px] text-muted-foreground">
                          {product.primaryFamily} · {formatPrice(product.price)}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                  </Link>
                ))
              )}
            </div>

            <div className="mt-5 flex justify-end border-t border-border pt-4">
              <Link
                href={
                  query.trim()
                    ? `/shop?q=${encodeURIComponent(query.trim())}`
                    : "/shop"
                }
                onClick={closeSearch}
                className="editorial-button"
              >
                <span>View All in Shop</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
