"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { COLLECTIONS, FRAGRANCE_NOTES } from "@/data/collections";

export function DesktopNavigation() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<"shop" | "collections" | null>(null);

  return (
    <nav
      aria-label="Primary navigation"
      className="hidden items-center gap-[12px] lg:gap-[28px] md:flex"
      onMouseLeave={() => setOpenMenu(null)}
    >
      {/* SHOP with dropdown */}
      <div
        className="relative"
        onMouseEnter={() => setOpenMenu("shop")}
        onFocus={() => setOpenMenu("shop")}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setOpenMenu(null);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpenMenu(null);
        }}
      >
        <Link
          href="/shop"
          aria-expanded={openMenu === "shop"}
          className={`group relative inline-flex items-center gap-1 whitespace-nowrap py-[10px] text-[9px] uppercase transition-colors lg:text-[10px] ${
            pathname.startsWith("/shop") || pathname.startsWith("/product")
              ? "text-primary"
              : "text-foreground hover:text-primary"
          }`}
        >
          <span>Shop</span>
          <ChevronDown className="hidden h-3 w-3 opacity-60 transition-transform duration-300 group-hover:rotate-180 lg:inline" />
          <span
            aria-hidden="true"
            className={`absolute bottom-1 left-0 h-px bg-primary transition-all duration-300 ${
              pathname.startsWith("/shop") ? "w-full" : "w-0 group-hover:w-full"
            }`}
          />
        </Link>

        {openMenu === "shop" && (
          <div className="absolute left-0 top-full z-50 w-[260px] border border-border bg-secondary p-5 shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
            <p className="eyebrow mb-3 text-[9px]">Fragrance Atelier</p>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/shop"
                  onClick={() => setOpenMenu(null)}
                  className="block text-[11px] uppercase text-foreground transition-colors hover:text-primary"
                >
                  All Fragrances
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?badge=Bestseller"
                  onClick={() => setOpenMenu(null)}
                  className="block text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  Bestsellers
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?badge=New+Arrival"
                  onClick={() => setOpenMenu(null)}
                  className="block text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  New Arrivals
                </Link>
              </li>
            </ul>
            <div className="mt-4 border-t border-border pt-3">
              <p className="eyebrow mb-2.5 text-[9px]">By Note</p>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                {FRAGRANCE_NOTES.map((note) => (
                  <Link
                    key={note}
                    href={`/shop?note=${encodeURIComponent(note)}`}
                    onClick={() => setOpenMenu(null)}
                    className="text-[11px] text-muted-foreground transition-colors hover:text-primary"
                  >
                    {note}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* COLLECTIONS with dropdown */}
      <div
        className="relative"
        onMouseEnter={() => setOpenMenu("collections")}
        onFocus={() => setOpenMenu("collections")}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setOpenMenu(null);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpenMenu(null);
        }}
      >
        <Link
          href="/collections"
          aria-expanded={openMenu === "collections"}
          className={`group relative inline-flex items-center gap-1 whitespace-nowrap py-[10px] text-[9px] uppercase transition-colors lg:text-[10px] ${
            pathname.startsWith("/collections")
              ? "text-primary"
              : "text-foreground hover:text-primary"
          }`}
        >
          <span>Collections</span>
          <ChevronDown className="hidden h-3 w-3 opacity-60 transition-transform duration-300 group-hover:rotate-180 lg:inline" />
          <span
            aria-hidden="true"
            className={`absolute bottom-1 left-0 h-px bg-primary transition-all duration-300 ${
              pathname.startsWith("/collections")
                ? "w-full"
                : "w-0 group-hover:w-full"
            }`}
          />
        </Link>

        {openMenu === "collections" && (
          <div className="absolute left-0 top-full z-50 w-[260px] border border-border bg-secondary p-5 shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
            <p className="eyebrow mb-3 text-[9px]">Curated Worlds</p>
            <ul className="space-y-3">
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <Link
                    href={`/collections/${col.slug}`}
                    onClick={() => setOpenMenu(null)}
                    className="group/item block"
                  >
                    <span className="block text-[11px] uppercase text-foreground transition-colors group-hover/item:text-primary">
                      {col.title}
                    </span>
                    <span className="block text-[10px] text-muted-foreground">
                      {col.tagline}
                    </span>
                  </Link>
                </li>
              ))}
              <li className="border-t border-border pt-2.5">
                <Link
                  href="/collections"
                  onClick={() => setOpenMenu(null)}
                  className="text-[10px] uppercase text-primary hover:underline"
                >
                  View All Collections →
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* OUR STORY */}
      <Link
        href="/our-story"
        className={`group relative whitespace-nowrap py-[10px] text-[9px] uppercase transition-colors lg:text-[10px] ${
          pathname === "/our-story"
            ? "text-primary"
            : "text-foreground hover:text-primary"
        }`}
      >
        <span>Our Story</span>
        <span
          aria-hidden="true"
          className={`absolute bottom-1 left-0 h-px bg-primary transition-all duration-300 ${
            pathname === "/our-story" ? "w-full" : "w-0 group-hover:w-full"
          }`}
        />
      </Link>

      {/* DISCOVER */}
      <Link
        href="/discover"
        className={`group relative whitespace-nowrap py-[10px] text-[9px] uppercase transition-colors lg:text-[10px] ${
          pathname === "/discover"
            ? "text-primary"
            : "text-foreground hover:text-primary"
        }`}
      >
        <span>Discover</span>
        <span
          aria-hidden="true"
          className={`absolute bottom-1 left-0 h-px bg-primary transition-all duration-300 ${
            pathname === "/discover" ? "w-full" : "w-0 group-hover:w-full"
          }`}
        />
      </Link>
    </nav>
  );
}
