import { COLLECTIONS } from "@/data/collections";
import { CollectionCard } from "@/components/collections/CollectionCard";
import { Reveal } from "@/components/ui/Reveal";

export function CollectionCategories() {
  return (
    <section className="section-pad container-wide border-t border-border">
      <Reveal>
        <div className="mb-[36px]">
          <p className="eyebrow">A WORLD OF EXPRESSION</p>
          <h2 className="mt-2 font-display text-[42px] leading-[1.12] text-foreground max-md:text-[31px]">
            EXPLORE THE WORLD OF NOIRÉ
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-4 gap-[20px] max-md:grid-cols-2 max-md:gap-[12px]">
        {COLLECTIONS.map((collection) => (
          <CollectionCard key={collection.slug} collection={collection} />
        ))}
      </div>
    </section>
  );
}
