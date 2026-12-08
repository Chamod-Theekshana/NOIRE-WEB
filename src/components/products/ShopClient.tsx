"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { COLLECTIONS, FRAGRANCE_NOTES } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import { ProductGrid } from "@/components/products/ProductGrid";
import type {
  CollectionSlug,
  ConcentrationType,
  FragranceNote,
  GenderCategory,
} from "@/types";

type SortKey = "featured" | "bestselling" | "newest" | "price-asc" | "price-desc";

const GENDERS: GenderCategory[] = ["Men", "Women", "Unisex"];
const CONCENTRATIONS: ConcentrationType[] = [
  "Eau de Parfum",
  "Extrait de Parfum",
];

function mapQueryToCollection(raw: string | null): CollectionSlug | "all" {
  if (!raw) return "all";
  const normalized = raw.trim().toLowerCase();
  if (normalized === "men") return "men";
  if (normalized === "women") return "women";
  if (normalized === "unisex") return "unisex";
  if (normalized === "private-collection" || normalized === "private collection") {
    return "private-collection";
  }
  return "all";
}

function mapQueryToNote(raw: string | null): FragranceNote | null {
  if (!raw) return null;
  const match = FRAGRANCE_NOTES.find(
    (note) => note.toLowerCase() === raw.trim().toLowerCase()
  );
  return match ?? null;
}

export function ShopClient() {
  const searchParams = useSearchParams();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCollection, setSelectedCollection] = useState<
    CollectionSlug | "all"
  >("all");
  const [selectedNotes, setSelectedNotes] = useState<FragranceNote[]>([]);
  const [selectedGenders, setSelectedGenders] = useState<GenderCategory[]>([]);
  const [selectedConcentrations, setSelectedConcentrations] = useState<
    ConcentrationType[]
  >([]);
  const [selectedBadge, setSelectedBadge] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(250);
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const colParam = mapQueryToCollection(searchParams.get("category"));
    const noteParam = mapQueryToNote(
      searchParams.get("note") ?? searchParams.get("family")
    );
    const qParam = searchParams.get("q");
    const badgeParam = searchParams.get("badge");

    setSelectedCollection(colParam);
    setSelectedNotes(noteParam ? [noteParam] : []);
    setSearchQuery(qParam ?? "");
    setSelectedBadge(badgeParam ?? "all");
  }, [searchParams]);

  const toggleNote = (note: FragranceNote) => {
    setSelectedNotes((prev) =>
      prev.includes(note) ? prev.filter((item) => item !== note) : [...prev, note]
    );
  };

  const toggleGender = (gender: GenderCategory) => {
    setSelectedGenders((prev) =>
      prev.includes(gender)
        ? prev.filter((item) => item !== gender)
        : [...prev, gender]
    );
  };

  const toggleConcentration = (conc: ConcentrationType) => {
    setSelectedConcentrations((prev) =>
      prev.includes(conc) ? prev.filter((item) => item !== conc) : [...prev, conc]
    );
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCollection("all");
    setSelectedNotes([]);
    setSelectedGenders([]);
    setSelectedConcentrations([]);
    setSelectedBadge("all");
    setMaxPrice(250);
    setSortBy("featured");
  };

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCollection !== "all" ||
    selectedNotes.length > 0 ||
    selectedGenders.length > 0 ||
    selectedConcentrations.length > 0 ||
    selectedBadge !== "all" ||
    maxPrice < 250;

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (
        selectedCollection !== "all" &&
        !product.collections.includes(selectedCollection)
      ) {
        return false;
      }

      if (
        selectedNotes.length > 0 &&
        !selectedNotes.some((note) => product.notes.includes(note))
      ) {
        return false;
      }

      if (
        selectedGenders.length > 0 &&
        !selectedGenders.includes(product.gender)
      ) {
        return false;
      }

      if (
        selectedConcentrations.length > 0 &&
        !selectedConcentrations.includes(product.concentration)
      ) {
        return false;
      }

      if (
        selectedBadge !== "all" &&
        (product.badge ?? "").toLowerCase() !== selectedBadge.toLowerCase()
      ) {
        return false;
      }

      if (product.price > maxPrice) {
        return false;
      }

      if (q) {
        const haystack = [
          product.name,
          product.concentration,
          product.primaryFamily,
          product.shortDescription,
          ...product.notes,
          ...product.notePyramid.top,
          ...product.notePyramid.heart,
          ...product.notePyramid.base,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case "bestselling":
          return a.bestsellerRank - b.bestsellerRank;
        case "newest":
          return a.arrivalRank - b.arrivalRank;
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        default:
          return a.featuredOrder - b.featuredOrder;
      }
    });
  }, [
    searchQuery,
    selectedCollection,
    selectedNotes,
    selectedGenders,
    selectedConcentrations,
    selectedBadge,
    maxPrice,
    sortBy,
  ]);

  const filterSidebarContent = (
    <div className="space-y-8">
      {/* Collection / Category */}
      <div>
        <h3 className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[0.06em] text-primary">
          Collection
        </h3>
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setSelectedCollection("all")}
            className={`block text-left text-[11px] transition-colors ${
              selectedCollection === "all"
                ? "text-foreground underline underline-offset-4"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All Fragrances ({PRODUCTS.length})
          </button>
          {COLLECTIONS.map((col) => (
            <button
              key={col.slug}
              type="button"
              onClick={() => setSelectedCollection(col.slug)}
              className={`block text-left text-[11px] transition-colors ${
                selectedCollection === col.slug
                  ? "text-primary underline underline-offset-4"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {col.title}
            </button>
          ))}
        </div>
      </div>

      {/* Fragrance Notes */}
      <div className="border-t border-border pt-6">
        <h3 className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[0.06em] text-primary">
          Fragrance Notes
        </h3>
        <div className="space-y-2">
          {FRAGRANCE_NOTES.map((note) => {
            const checked = selectedNotes.includes(note);
            return (
              <label
                key={note}
                className="flex cursor-pointer items-center gap-2.5 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleNote(note)}
                  className="h-3.5 w-3.5 accent-[#c1a36d]"
                />
                <span className={checked ? "text-foreground" : ""}>{note}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="border-t border-border pt-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-sans text-[10px] font-medium uppercase tracking-[0.06em] text-primary">
            Max Price
          </h3>
          <span className="text-[11px] text-foreground">${maxPrice}</span>
        </div>
        <input
          type="range"
          min={150}
          max={250}
          step={5}
          value={maxPrice}
          onChange={(event) => setMaxPrice(Number(event.target.value))}
          aria-label="Maximum price filter"
          className="w-full accent-[#c1a36d]"
        />
        <div className="mt-1 flex justify-between text-[9px] text-muted-foreground">
          <span>$150</span>
          <span>$250</span>
        </div>
      </div>

      {/* Gender */}
      <div className="border-t border-border pt-6">
        <h3 className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[0.06em] text-primary">
          Expression
        </h3>
        <div className="space-y-2">
          {GENDERS.map((gender) => {
            const checked = selectedGenders.includes(gender);
            return (
              <label
                key={gender}
                className="flex cursor-pointer items-center gap-2.5 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleGender(gender)}
                  className="h-3.5 w-3.5 accent-[#c1a36d]"
                />
                <span className={checked ? "text-foreground" : ""}>{gender}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Concentration */}
      <div className="border-t border-border pt-6">
        <h3 className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[0.06em] text-primary">
          Concentration
        </h3>
        <div className="space-y-2">
          {CONCENTRATIONS.map((conc) => {
            const checked = selectedConcentrations.includes(conc);
            return (
              <label
                key={conc}
                className="flex cursor-pointer items-center gap-2.5 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleConcentration(conc)}
                  className="h-3.5 w-3.5 accent-[#c1a36d]"
                />
                <span className={checked ? "text-foreground" : ""}>{conc}</span>
              </label>
            );
          })}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="editorial-button"
        >
          <span>Reset All Filters</span>
        </button>
      )}
    </div>
  );

  return (
    <section className="section-pad container-wide">
      {/* Top Toolbar: Search, Mobile Filter Toggle, Sort */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div className="relative w-full max-w-[340px]">
          <Search
            className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-primary"
            strokeWidth={1.25}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search fragrances or notes..."
            aria-label="Search shop products"
            className="w-full border-b border-border bg-transparent py-2.5 pl-6 pr-6 text-[12px] text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-0 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 border border-border px-3.5 py-2 text-[10px] uppercase text-foreground transition-colors hover:border-primary lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-primary" />
            <span>{mobileFiltersOpen ? "Hide Filters" : "Filters"}</span>
          </button>

          <p className="text-[11px] text-muted-foreground">
            Showing {filteredProducts.length} of {PRODUCTS.length} creations
          </p>

          <div className="flex items-center gap-2">
            <label
              htmlFor="shop-sort"
              className="text-[10px] uppercase text-muted-foreground"
            >
              Sort
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortKey)}
              className="border border-border bg-secondary px-3 py-2 text-[11px] text-foreground focus:border-primary focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="bestselling">Bestselling</option>
              <option value="newest">New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Collapsible mobile filters */}
      {mobileFiltersOpen && (
        <div className="mb-10 border border-border bg-secondary p-6 lg:hidden">
          {filterSidebarContent}
        </div>
      )}

      {/* Main 2-column Shop Layout */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[210px_1fr]">
        <aside className="hidden lg:block">{filterSidebarContent}</aside>

        <div>
          {filteredProducts.length === 0 ? (
            <div className="border border-border bg-secondary/40 px-8 py-16 text-center">
              <p className="eyebrow mb-2">No Matches Found</p>
              <h2 className="font-display text-[32px] text-foreground">
                No fragrances match your current selection.
              </h2>
              <p className="mx-auto mt-3 max-w-[400px] text-[12px] text-muted-foreground">
                Adjust your note filters, maximum price, or search query to explore our signature creations.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="luxury-button mt-7"
              >
                <span>Clear All Filters</span>
              </button>
            </div>
          ) : (
            <ProductGrid products={filteredProducts} columns={3} />
          )}
        </div>
      </div>
    </section>
  );
}
