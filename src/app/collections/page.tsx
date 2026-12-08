import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { CollectionCard } from "@/components/collections/CollectionCard";
import { PrivateCollection } from "@/components/home/PrivateCollection";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore Men, Women, Unisex, and the Private Collection from the house of NOIRÉ.",
};

export default function CollectionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="A WORLD OF EXPRESSION"
        title="THE NOIRÉ COLLECTIONS"
        description="Four distinct olfactory worlds—from crisp architectural woods to rare small-batch Extraits."
        breadcrumbs={[{ label: "Collections" }]}
      />

      <section className="section-pad container-wide">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((collection) => (
            <div key={collection.slug} className="flex flex-col">
              <CollectionCard collection={collection} />
              <p className="mt-4 text-[12px] leading-[1.8] text-muted-foreground">
                {collection.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-border pt-10 text-center">
          <p className="eyebrow">PERSONAL DISCOVERY</p>
          <p className="mt-2 font-display text-[28px] text-foreground">
            Prefer to explore by olfactory note?
          </p>
          <Link href="/discover" className="luxury-button mt-6">
            <span>Open Fragrance Finder</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <PrivateCollection />
    </>
  );
}
