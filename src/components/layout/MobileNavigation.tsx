"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const { wishlist, cartCount } = useStore();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  const primaryLinks = [
    { href: "/shop", label: "Shop Fragrances" },
    { href: "/collections", label: "Collections" },
    { href: "/our-story", label: "Our Story" },
    { href: "/discover", label: "Discover" },
    { href: "/journal", label: "Journal" },
    { href: "/wishlist", label: `Wishlist (${wishlist.length})` },
    { href: "/cart", label: `Shopping Bag (${cartCount})` },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-3/4 max-w-[340px] flex-col justify-between overflow-y-auto border-r border-border bg-background px-7 py-8"
          >
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-display text-[30px] leading-none text-foreground">
                    NOIRÉ
                  </span>
                  <p className="mt-1.5 text-[10px] text-muted-foreground">
                    Beyond scent. Into sensation.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="p-1 text-muted-foreground transition-colors hover:text-primary"
                >
                  <X className="h-5 w-5" strokeWidth={1.25} />
                </button>
              </div>

              <nav aria-label="Mobile links" className="mt-[46px] flex flex-col gap-[22px]">
                {primaryLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className="font-display text-[30px] leading-[1.1] text-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="mt-10 border-t border-border pt-6">
              <p className="eyebrow mb-2 text-[9px]">Client Care</p>
              <div className="flex flex-col gap-2 text-[11px] text-muted-foreground">
                <Link href="/shipping-returns" onClick={onClose} className="hover:text-foreground">
                  Shipping & Returns
                </Link>
                <Link href="/faq" onClick={onClose} className="hover:text-foreground">
                  FAQs
                </Link>
                <Link href="/track-order" onClick={onClose} className="hover:text-foreground">
                  Order Tracking
                </Link>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
