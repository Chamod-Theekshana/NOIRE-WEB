"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, wishlist, openCart, openSearch, openAccount } = useStore();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solidHeader = !isHome || scrolled;

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-[94px] border-b border-border/50 transition-colors duration-300 max-md:h-[75px] ${
          isHome ? "-mb-[94px] max-md:-mb-[75px]" : ""
        } ${
          solidHeader
            ? "bg-background/95 backdrop-blur-sm"
            : "bg-transparent"
        }`}
      >
        <div className="container-wide grid h-full grid-cols-[1fr_auto_1fr] items-center">
          {/* Left: Desktop navigation or Mobile menu trigger */}
          <div className="flex items-center">
            <DesktopNavigation />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center text-foreground transition-colors hover:text-primary md:hidden"
            >
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.25} />
            </button>
          </div>

          {/* Center: NOIRÉ Wordmark */}
          <Link
            href="/"
            className="flex flex-col items-center text-center"
            aria-label="NOIRÉ Home"
          >
            <span className="font-display text-[38px] leading-none text-foreground max-md:text-[30px]">
              NOIRÉ
            </span>
            <span className="mt-2 text-[6px] uppercase tracking-[0.22em] text-muted-foreground max-md:mt-1.5 max-md:text-[5px]">
              PARFUMS &amp; FRAGRANCES
            </span>
          </Link>

          {/* Right: Utility icons */}
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search fragrances"
              className="inline-flex h-9 w-9 items-center justify-center text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <Search className="h-[18px] w-[18px] max-md:h-[17px] max-md:w-[17px]" strokeWidth={1.25} />
            </button>

            <button
              type="button"
              onClick={openAccount}
              aria-label="Client account"
              className="hidden h-9 w-9 items-center justify-center text-foreground transition-colors hover:bg-accent hover:text-accent-foreground md:inline-flex"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.25} />
            </button>

            <Link
              href="/wishlist"
              aria-label={`Wishlist (${wishlist.length} saved)`}
              className="relative hidden h-9 w-9 items-center justify-center text-foreground transition-colors hover:bg-accent hover:text-accent-foreground md:inline-flex"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.25} />
              {wishlist.length > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-primary"
                />
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag with ${cartCount} items`}
              className="inline-flex h-9 items-center justify-center gap-1.5 px-1.5 text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <ShoppingBag
                className="h-[18px] w-[18px] max-md:h-[17px] max-md:w-[17px]"
                strokeWidth={1.25}
              />
              <span className="text-[9px] font-medium text-primary">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
