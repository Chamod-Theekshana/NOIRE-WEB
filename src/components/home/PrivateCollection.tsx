import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function PrivateCollection() {
  return (
    <section className="relative flex min-h-[530px] items-center overflow-hidden max-md:min-h-[430px]">
      <Image
        src="/images/private.webp"
        alt="NOIRÉ Privé matte-black flacon draped in champagne-gold silk"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div aria-hidden="true" className="hero-scrim absolute inset-0 z-[1]" />

      <div className="container-wide relative z-10 py-16">
        <Reveal>
          <p className="eyebrow">THE EXTRAORDINARY, REDEFINED</p>
          <h2 className="mt-3 font-display text-[56px] leading-[1.08] text-foreground max-md:text-[39px]">
            THE PRIVATE
            <br />
            COLLECTION
          </h2>
          <p className="mt-4 max-w-[340px] text-[12px] leading-[1.9] text-muted-foreground max-md:text-[11px]">
            Reserved for those who understand that true luxury is never loud.
          </p>
          <Link
            href="/collections/private-collection"
            className="luxury-button mt-7"
          >
            <span>Discover the Exclusive Edition</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.35} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
