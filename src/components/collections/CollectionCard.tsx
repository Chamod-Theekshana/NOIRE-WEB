import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CollectionItem } from "@/types";

export function CollectionCard({ collection }: { collection: CollectionItem }) {
  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="group relative block aspect-[3/4] w-full overflow-hidden bg-card"
    >
      <Image
        src={collection.image}
        alt={`${collection.title} — ${collection.tagline}`}
        fill
        sizes="(max-width: 767px) 46vw, 24vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div aria-hidden="true" className="tile-scrim absolute inset-0" />

      <div className="absolute bottom-[27px] left-[24px] right-[20px] z-10 max-md:bottom-4 max-md:left-4 max-md:right-4">
        <h3 className="font-display text-[31px] leading-[1.15] text-foreground max-md:text-[22px]">
          {collection.title}
        </h3>
        <p className="mt-1 text-[11px] text-muted-foreground max-md:text-[10px]">
          {collection.tagline}
        </p>
        <span className="mt-3 inline-flex items-center gap-1.5 border-b border-primary pb-1 text-[9px] uppercase tracking-[0.06em] text-foreground transition-colors group-hover:text-primary">
          <span>Explore</span>
          <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
