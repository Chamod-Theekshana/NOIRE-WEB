"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function AccountModal() {
  const { isAccountOpen, closeAccount, wishlist } = useStore();

  useEffect(() => {
    if (!isAccountOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAccount();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isAccountOpen, closeAccount]);

  return (
    <AnimatePresence>
      {isAccountOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Private client account"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAccount}
            className="fixed inset-0 bg-black/70 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-[440px] border border-border bg-secondary p-8 shadow-[0_20px_80px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="eyebrow mb-2">Private Client World</p>
                <h2 className="font-display text-[32px] leading-tight text-foreground">
                  Your private world
                </h2>
              </div>
              <button
                type="button"
                onClick={closeAccount}
                aria-label="Close account modal"
                className="p-1 text-muted-foreground transition-colors hover:text-primary"
              >
                <X className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>

            <p className="mt-4 text-[12px] leading-[1.85] text-muted-foreground">
              Personal member profiles are reserved for our upcoming boutique release. In this preview, your shopping bag and wishlist ({wishlist.length}) remain saved locally on this device.
            </p>

            <div className="mt-7 flex flex-col gap-3">
              <Link
                href="/wishlist"
                onClick={closeAccount}
                className="luxury-button w-full"
              >
                <span>View Your Wishlist ({wishlist.length})</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/track-order"
                onClick={closeAccount}
                className="editorial-button justify-center"
              >
                <span>Order Tracking &amp; Assistance</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
