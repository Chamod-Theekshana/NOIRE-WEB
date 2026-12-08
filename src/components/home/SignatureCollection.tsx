import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Reveal } from "@/components/ui/Reveal";

export function SignatureCollection() {
  return (
    <section id="signature" className="section-pad container-wide">
      <Reveal>
        <div className="mb-[36px] flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">THE FRAGRANCES THAT DEFINE US</p>
            <h2 className="mt-2 font-display text-[42px] leading-[1.12] text-foreground max-md:text-[31px]">
              THE SIGNATURE COLLECTION
            </h2>
            <p className="mt-2 text-[12px] leading-[1.9] text-muted-foreground max-md:text-[10px]">
              Distinctive fragrances. Exceptional identities.
            </p>
          </div>

          <Link href="/shop" className="editorial-button">
            <span>View All</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.35} />
          </Link>
        </div>
      </Reveal>

      <ProductGrid products={PRODUCTS} columns={4} />
    </section>
  );
}
