import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { BrandStory } from "@/components/home/BrandStory";
import { BrandValues } from "@/components/home/BrandValues";

export const metadata: Metadata = {
  title: "Our Story & Philosophy",
  description:
    "The philosophy and craftsmanship behind NOIRÉ — fragrances sculpted with restraint, exceptional botanicals, and timeless identity.",
};

export default function OurStoryPage() {
  return (
    <>
      <PageHeader
        eyebrow="THE HOUSE OF NOIRÉ"
        title="A PRESENCE. NOT A PROMISE."
        description="Founded on the belief that true luxury is quiet, enduring, and deeply personal."
        breadcrumbs={[{ label: "Our Story" }]}
      />

      <BrandStory />

      <section id="philosophy" className="section-pad container-wide">
        <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-2">
          <div>
            <p className="eyebrow">OUR PHILOSOPHY</p>
            <h2 className="mt-3 font-display text-[44px] leading-[1.12] text-foreground max-md:text-[32px]">
              THE BEAUTY OF RESTRAINT.
            </h2>
            <p className="mt-5 text-[12px] leading-[2] text-muted-foreground">
              Modern perfumery often chases volume over resonance. At NOIRÉ, we compose in negative space—allowing rare Atlas cedarwood, Calabrian bergamot, aged agarwood, and midnight-harvested Damask rose to breathe naturally on skin.
            </p>
            <p className="mt-4 text-[12px] leading-[2] text-muted-foreground">
              Each batch is macerated in dark glass for weeks before bottling, ensuring seamless transitions from the first luminous spark to the lingering dry-down hours later.
            </p>

            <div className="mt-8 flex flex-wrap gap-5">
              <Link href="/shop" className="luxury-button">
                <span>Explore the Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/discover" className="editorial-button">
                <span>Find Your Signature</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative h-[430px] w-full overflow-hidden border border-border bg-card max-md:h-[320px]">
            <Image
              src="/images/ingredients.webp"
              alt="Raw oud wood chips, amber resin, Damask rose, bergamot, and vanilla pods"
              fill
              sizes="(max-width: 767px) 92vw, 44vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <div className="border-t border-border">
        <BrandValues />
      </div>
    </>
  );
}
