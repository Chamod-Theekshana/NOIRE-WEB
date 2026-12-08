import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ShopClient } from "@/components/products/ShopClient";

export const metadata: Metadata = {
  title: "Shop All Fragrances",
  description:
    "Explore NOIRÉ's signature Eau de Parfum and Extrait de Parfum creations. Filter by fragrance note, collection, and price.",
};

export default function ShopPage() {
  return (
    <>
      <PageHeader
        eyebrow="NOIRÉ ATELIER"
        title="THE FRAGRANCE COLLECTION"
        description="Distinctive Eau de Parfum and Extrait de Parfum creations crafted for enduring presence."
        breadcrumbs={[{ label: "Shop" }]}
      />

      <Suspense
        fallback={
          <div className="section-pad container-wide text-[12px] text-muted-foreground">
            Loading fragrances...
          </div>
        }
      >
        <ShopClient />
      </Suspense>
    </>
  );
}
