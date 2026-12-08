import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function BrandStory() {
  return (
    <section className="grid grid-cols-1 bg-secondary md:grid-cols-2">
      <div className="relative h-[620px] w-full overflow-hidden max-md:h-[390px]">
        <Image
          src="/images/men.webp"
          alt="NOIRÉ sculpted obsidian bottle alongside dark volcanic stone"
          fill
          sizes="(max-width: 767px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="flex items-center px-[12%] py-[80px] max-md:px-[6%] max-md:py-[52px]">
        <Reveal>
          <p className="eyebrow">THE ESSENCE OF NOIRÉ</p>
          <h2 className="mt-3 font-display text-[48px] leading-[1.12] text-foreground max-lg:text-[38px] max-md:text-[36px]">
            NOT JUST A FRAGRANCE.
            <br />A SIGNATURE OF YOU.
          </h2>
          <p className="mt-5 max-w-[440px] text-[12px] leading-[2] text-muted-foreground max-md:text-[11px]">
            At NOIRÉ, fragrance is an expression of individuality. Every creation is designed to evoke emotion, create memories, and define an unmistakable presence.
          </p>
          <Link href="/our-story" className="editorial-button mt-7">
            <span>Discover Our Philosophy</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.35} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
