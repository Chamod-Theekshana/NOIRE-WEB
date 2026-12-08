"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/format";
import { CartItem } from "./CartItem";

export function CartDrawer() {
  const {
    cart,
    subtotal,
    shippingCost,
    total,
    freeShippingRemaining,
    isCartOpen,
    closeCart,
  } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isCartOpen, closeCart]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/65 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-[470px] flex-col justify-between border-l border-border bg-background px-[28px] py-[35px]"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-border pb-6">
              <div>
                <h2 className="font-display text-[32px] leading-tight text-foreground">
                  Your shopping bag
                </h2>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  A signature worth keeping.
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag"
                className="p-1.5 text-muted-foreground transition-colors hover:text-primary"
              >
                <X className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>

            {/* Body */}
            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
                <p className="eyebrow mb-3">Your next signature awaits.</p>
                <p className="font-display text-[26px] text-foreground">
                  Your shopping bag is empty.
                </p>
                <p className="mt-2 max-w-[280px] text-[11px] leading-relaxed text-muted-foreground">
                  Explore our signature Eau de Parfum and Extrait creations to begin your collection.
                </p>
                <Link
                  href="/shop"
                  onClick={closeCart}
                  className="luxury-button mt-7"
                >
                  <span>Explore Fragrances</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto py-6">
                  {cart.map((item) => (
                    <CartItem key={item.key} item={item} onNavigate={closeCart} />
                  ))}
                </div>

                {/* Summary */}
                <div className="border-t border-border pt-6">
                  {freeShippingRemaining > 0 ? (
                    <p className="mb-4 text-[10px] text-muted-foreground">
                      Add{" "}
                      <span className="text-primary">
                        {formatPrice(freeShippingRemaining)}
                      </span>{" "}
                      more for complimentary shipping.
                    </p>
                  ) : (
                    <p className="mb-4 text-[10px] text-primary">
                      You have unlocked complimentary shipping.
                    </p>
                  )}

                  <div className="space-y-2 text-[11px]">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Subtotal</span>
                      <span className="text-foreground">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Shipping</span>
                      <span className="text-foreground">
                        {shippingCost === 0 ? "Complimentary" : formatPrice(shippingCost)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-border pt-3 text-[12px] text-foreground">
                      <span>Total</span>
                      <span className="font-medium text-primary">{formatPrice(total)}</span>
                    </div>
                  </div>

                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="luxury-button mt-6 w-full"
                  >
                    <span>View Bag &amp; Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <p className="mt-4 text-center text-[10px] text-muted-foreground">
                    Thoughtfully packaged. Beautifully delivered.
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
