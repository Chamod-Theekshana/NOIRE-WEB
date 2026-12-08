import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { FragranceFinder } from "@/components/home/FragranceFinder";

export const metadata: Metadata = {
  title: "Discover Your Signature",
  description:
    "Explore NOIRÉ by olfactory family—Woody, Oud, Amber, Floral, Fresh, Oriental, Gourmand, and Citrus.",
};

export default function DiscoverPage() {
  return (
    <>
      <PageHeader
        eyebrow="OLFACTORY EXPLORATION"
        title="THE LANGUAGE OF SCENT."
        description="Select the notes that resonate with your instincts to uncover the NOIRÉ creations composed around them."
        breadcrumbs={[{ label: "Discover" }]}
      />

      <FragranceFinder showProducts />

      <section className="border-t border-border bg-secondary py-16">
        <div className="container-wide grid grid-cols-1 gap-10 md:grid-cols-2">
          <div className="border border-border bg-background/40 p-8">
            <p className="eyebrow">18 – 22% AROMATIC OIL</p>
            <h2 className="mt-2 font-display text-[32px] text-foreground">
              Eau de Parfum
            </h2>
            <p className="mt-3 text-[12px] leading-[1.9] text-muted-foreground">
              Balanced for bright top-note lift and 8 to 10 hours of luminous wear. Featured in NOIR ABSOLU, VELVET OUD, and MIDNIGHT ROSE.
            </p>
            <Link href="/shop" className="editorial-button mt-5">
              <span>Explore Eau de Parfum</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="border border-border bg-background/40 p-8">
            <p className="eyebrow">28 – 32% AROMATIC OIL</p>
            <h2 className="mt-2 font-display text-[32px] text-foreground">
              Extrait de Parfum
            </h2>
            <p className="mt-3 text-[12px] leading-[1.9] text-muted-foreground">
              Our highest concentration—composed for skin-close radiance, golden resin depth, and 10 to 12 hours of presence. Exemplified by GOLDEN EMBER.
            </p>
            <Link href="/product/golden-ember" className="editorial-button mt-5">
              <span>Discover Golden Ember</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
