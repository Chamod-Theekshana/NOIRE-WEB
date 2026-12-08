"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FRAGRANCE_EDITS, FRAGRANCE_NOTES } from "@/data/collections";
import { getProductsByNote } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import type { FragranceNote } from "@/types";

interface FragranceFinderProps {
  initialNote?: FragranceNote;
  showProducts?: boolean;
}

export function FragranceFinder({
  initialNote = "Woody",
  showProducts = true,
}: FragranceFinderProps) {
  const [selectedNote, setSelectedNote] = useState<FragranceNote>(initialNote);

  const activeEdit = FRAGRANCE_EDITS[selectedNote];
  const matchingProducts = useMemo(
    () => getProductsByNote(selectedNote),
    [selectedNote]
  );

  return (
    <section className="section-pad container-wide">
      <div className="mb-8">
        <p className="eyebrow">A PERSONAL DISCOVERY</p>
        <h2 className="mt-2 font-display text-[42px] leading-[1.12] text-foreground max-md:text-[31px]">
          FIND YOUR SIGNATURE.
        </h2>
        <p className="mt-2 text-[12px] leading-[1.9] text-muted-foreground max-md:text-[10px]">
          Follow your instincts. Discover the notes that speak to you.
        </p>
      </div>

      {/* Interactive Note Filter Tabs */}
      <div
        role="tablist"
        aria-label="Fragrance notes"
        className="flex flex-wrap gap-3 border-b border-border pb-6 max-md:gap-2"
      >
        {FRAGRANCE_NOTES.map((note) => {
          const active = note === selectedNote;
          return (
            <button
              key={note}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedNote(note)}
              className={`h-9 border px-4 text-[12px] transition-colors max-md:h-8 max-md:px-3 max-md:text-[11px] ${
                active
                  ? "border-primary bg-accent text-primary"
                  : "border-transparent bg-transparent text-muted-foreground hover:border-border hover:text-foreground"
              }`}
            >
              {note}
            </button>
          );
        })}
      </div>

      {/* Featured Note Edit Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedNote}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 items-center gap-[60px] pt-8 md:grid-cols-2 max-md:gap-7"
        >
          <div className="relative h-[370px] w-full overflow-hidden bg-card max-md:h-[300px]">
            <Image
              src={activeEdit.image}
              alt={`${activeEdit.eyebrow} botanical ingredients`}
              fill
              sizes="(max-width: 767px) 100vw, 44vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="eyebrow">{activeEdit.eyebrow}</p>
            <h3 className="mt-3 font-display text-[46px] leading-[1.15] text-foreground max-md:text-[34px]">
              {activeEdit.heading}
            </h3>
            <p className="mt-4 max-w-[440px] text-[12px] leading-[1.9] text-muted-foreground max-md:text-[11px]">
              {activeEdit.description}
            </p>
            <Link
              href={`/shop?note=${encodeURIComponent(selectedNote)}`}
              className="editorial-button mt-6"
            >
              <span>{activeEdit.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.35} />
            </Link>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Dynamically filtered matching fragrances */}
      {showProducts && (
        <div className="mt-12 border-t border-border pt-10">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <p className="eyebrow">
              COMPOSITIONS FEATURING {selectedNote.toUpperCase()} ({matchingProducts.length})
            </p>
            <Link
              href={`/shop?note=${encodeURIComponent(selectedNote)}`}
              className="text-[10px] uppercase text-muted-foreground transition-colors hover:text-primary"
            >
              Filter in Shop →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-[25px] md:grid-cols-4 max-md:gap-x-3 max-md:gap-y-7">
            {matchingProducts.map((product) => (
              <ProductCard key={`${selectedNote}-${product.id}`} product={product} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
