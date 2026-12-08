import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  COLLECTIONS,
  getCollectionBySlug,
  isValidCollectionSlug,
} from "@/data/collections";
import { getProductsByCollection } from "@/data/products";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function generateStaticParams() {
  return COLLECTIONS.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) {
    return { title: "Collection Not Found" };
  }
  return {
    title: `${collection.title} Collection`,
    description: collection.description,
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isValidCollectionSlug(slug)) {
    notFound();
  }

  const collection = getCollectionBySlug(slug);
  if (!collection) {
    notFound();
  }

  const items = getProductsByCollection(collection.slug);

  return (
    <>
      <section className="border-b border-border bg-secondary">
        <div className="container-wide grid grid-cols-1 items-center gap-12 py-16 md:grid-cols-[1.1fr_0.9fr] max-md:py-12">
          <div>
            <Breadcrumbs
              items={[
                { label: "Collections", href: "/collections" },
                { label: collection.title },
              ]}
            />
            <p className="eyebrow">{collection.eyebrow}</p>
            <h1 className="mt-3 font-display text-[56px] leading-[1.06] text-foreground max-md:text-[38px]">
              {collection.title}
            </h1>
            <p className="mt-2 font-display text-[22px] italic text-primary">
              {collection.tagline}
            </p>
            <p className="mt-5 max-w-[480px] text-[12px] leading-[1.95] text-muted-foreground">
              {collection.description}
            </p>
            <p className="mt-3 max-w-[480px] text-[12px] leading-[1.95] text-muted-foreground">
              {collection.editorialNote}
            </p>
            <Link href="/shop" className="editorial-button mt-7">
              <span>Browse Full Atelier</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="relative aspect-[4/5] w-full max-w-[460px] justify-self-end overflow-hidden bg-card max-md:max-w-full">
            <Image
              src={collection.image}
              alt={collection.title}
              fill
              priority
              sizes="(max-width: 767px) 90vw, 460px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section-pad container-wide">
        <div className="mb-9 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">CURATED CREATIONS</p>
            <h2 className="mt-2 font-display text-[36px] text-foreground">
              FRAGRANCES IN {collection.title}
            </h2>
          </div>
          <span className="text-[11px] text-muted-foreground">
            {items.length} {items.length === 1 ? "Creation" : "Creations"}
          </span>
        </div>

        <ProductGrid products={items} columns={3} />
      </section>
    </>
  );
}
