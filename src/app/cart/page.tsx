import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { CartPageClient } from "@/components/cart/CartPageClient";

export const metadata: Metadata = {
  title: "Shopping Bag",
  description:
    "Review your selected NOIRÉ fragrances, adjust bottle quantities, and preview complimentary shipping over $150.",
};

export default function CartPage() {
  return (
    <>
      <PageHeader
        eyebrow="YOUR SELECTION"
        title="SHOPPING BAG"
        description="Complimentary shipping on orders over $150. Thoughtfully packaged in our signature matte-black coffret."
        breadcrumbs={[{ label: "Shopping Bag" }]}
      />
      <CartPageClient />
    </>
  );
}
