"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductGrid } from "@/components/products/ProductGrid";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((product) =>
    wishlist.includes(product.id)
  );

  return (
    <>
      <PageHeader
        eyebrow="SAVED SIGNATURES"
        title="YOUR WISHLIST"
        description="Fragrances saved on this device for future consideration."
        breadcrumbs={[{ label: "Wishlist" }]}
      />

      <section className="section-pad container-wide">
        {savedProducts.length === 0 ? (
          <div className="border border-border bg-secondary/50 px-8 py-16 text-center">
            <p className="eyebrow mb-3">Follow Your Intrigue</p>
            <h2 className="font-display text-[34px] text-foreground">
              Your wishlist is currently empty.
            </h2>
            <p className="mx-auto mt-3 max-w-[400px] text-[12px] leading-[1.9] text-muted-foreground">
              Select the heart icon on any fragrance creation to curate your personal edit.
            </p>
            <Link href="/shop" className="luxury-button mt-7">
              <span>Explore Fragrances</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <ProductGrid products={savedProducts} columns={4} />
        )}
      </section>
    </>
  );
}
