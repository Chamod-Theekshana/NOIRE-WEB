"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { CartItem } from "./CartItem";
import { ProductGrid } from "@/components/products/ProductGrid";

export function CartPageClient() {
  const {
    cart,
    subtotal,
    shippingCost,
    freeShippingThreshold,
    freeShippingRemaining,
    clearCart,
    showToast,
  } = useStore();

  const [deliveryMethod, setDeliveryMethod] = useState<"standard" | "express">(
    "standard"
  );
  const [demoOrderRef, setDemoOrderRef] = useState<string | null>(null);

  const expressFee = 25;
  const resolvedShipping =
    cart.length === 0
      ? 0
      : deliveryMethod === "express"
        ? expressFee
        : shippingCost;
  const resolvedTotal = subtotal + resolvedShipping;
  const progressPct = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  const handleDemoCheckout = () => {
    const code = `NR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setDemoOrderRef(code);
    clearCart();
    showToast("Demo order preview recorded.");
  };

  if (demoOrderRef) {
    return (
      <section className="section-pad container-wide">
        <div className="mx-auto max-w-[620px] border border-primary/60 bg-secondary p-10 text-center">
          <CheckCircle2
            className="mx-auto h-10 w-10 text-primary"
            strokeWidth={1.25}
          />
          <p className="eyebrow mt-5">Preview Order Confirmation</p>
          <h2 className="mt-2 font-display text-[38px] text-foreground">
            Thank you for exploring NOIRÉ.
          </h2>
          <p className="mt-3 text-[12px] leading-[1.9] text-muted-foreground">
            Reference <span className="text-foreground">{demoOrderRef}</span> has been generated for this frontend demonstration. No payment was processed and no order was transmitted to a backend.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/track-order" className="luxury-button">
              <span>Try Order Tracking Demo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/shop" className="editorial-button">
              <span>Continue Exploring</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="section-pad container-wide">
        <div className="border border-border bg-secondary/50 px-8 py-16 text-center">
          <p className="eyebrow mb-3">Your Shopping Bag</p>
          <h2 className="font-display text-[36px] text-foreground">
            Your next signature awaits.
          </h2>
          <p className="mx-auto mt-3 max-w-[400px] text-[12px] leading-[1.9] text-muted-foreground">
            Your bag is currently empty. Discover our signature Eau de Parfum and Extrait creations.
          </p>
          <Link href="/shop" className="luxury-button mt-7">
            <span>Explore Fragrances</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-16">
          <p className="eyebrow mb-2">SIGNATURE RECOMMENDATIONS</p>
          <h3 className="mb-8 font-display text-[32px] text-foreground">
            CURATED FOR YOUR COLLECTION
          </h3>
          <ProductGrid products={PRODUCTS} columns={4} />
        </div>
      </section>
    );
  }

  return (
    <section className="section-pad container-wide">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.25fr_0.9fr]">
        {/* Left: Items */}
        <div>
          <div className="mb-6 border border-border bg-secondary p-5">
            <div className="flex items-center justify-between text-[11px]">
              {freeShippingRemaining > 0 ? (
                <span className="text-muted-foreground">
                  Add{" "}
                  <span className="text-primary">
                    {formatPrice(freeShippingRemaining)}
                  </span>{" "}
                  more for complimentary standard shipping.
                </span>
              ) : (
                <span className="text-primary">
                  Complimentary standard shipping unlocked.
                </span>
              )}
              <span className="text-muted-foreground">{progressPct}%</span>
            </div>
            <div className="mt-3 h-px w-full bg-border">
              <div
                className="h-px bg-primary transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="divide-y divide-border border-t border-border">
            {cart.map((item) => (
              <CartItem key={item.key} item={item} />
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <Link href="/shop" className="editorial-button">
              <span>Continue Shopping</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={clearCart}
              className="text-[10px] uppercase text-muted-foreground transition-colors hover:text-foreground"
            >
              Clear Bag
            </button>
          </div>
        </div>

        {/* Right: Order Summary */}
        <aside className="h-fit border border-border bg-secondary p-8">
          <p className="eyebrow">Order Summary</p>
          <h2 className="mt-2 font-display text-[32px] text-foreground">
            YOUR SELECTION
          </h2>

          <div className="mt-6 border-t border-border pt-5">
            <p className="mb-3 text-[10px] uppercase text-muted-foreground">
              Delivery Method
            </p>
            <div className="space-y-2.5 text-[11px]">
              <label className="flex cursor-pointer items-center justify-between border border-border p-3.5 transition-colors hover:border-primary/60">
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === "standard"}
                    onChange={() => setDeliveryMethod("standard")}
                    className="accent-[#c1a36d]"
                  />
                  <span>Standard Insured Delivery (3–5 days)</span>
                </span>
                <span className="text-primary">
                  {shippingCost === 0 ? "Complimentary" : formatPrice(shippingCost)}
                </span>
              </label>

              <label className="flex cursor-pointer items-center justify-between border border-border p-3.5 transition-colors hover:border-primary/60">
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === "express"}
                    onChange={() => setDeliveryMethod("express")}
                    className="accent-[#c1a36d]"
                  />
                  <span>Express Courier (1–2 days)</span>
                </span>
                <span>{formatPrice(expressFee)}</span>
              </label>
            </div>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-border pt-5 text-[12px]">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span className="text-foreground">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span className="text-foreground">
                {resolvedShipping === 0
                  ? "Complimentary"
                  : formatPrice(resolvedShipping)}
              </span>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-[14px]">
              <span>Estimated Total</span>
              <span className="font-medium text-primary">
                {formatPrice(resolvedTotal)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDemoCheckout}
            className="luxury-button mt-7 w-full"
          >
            <span>Complete Preview Order</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <p className="mt-4 text-center text-[10px] leading-relaxed text-muted-foreground">
            Frontend demonstration only — no payment is collected.
          </p>
        </aside>
      </div>
    </section>
  );
}
