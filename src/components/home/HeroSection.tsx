"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative flex h-[min(790px,calc(100svh-30px))] min-h-[680px] items-center overflow-hidden max-md:h-[730px] max-md:items-end max-md:pb-[95px]">
      <Image
        src="/images/noire-hero.webp"
        alt="NOIRÉ Noir Absolu luxury fragrance bottle on dark gold-veined marble"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center max-md:object-[67%_center]"
      />

      <div aria-hidden="true" className="hero-scrim absolute inset-0 z-[1]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/55 via-transparent to-black/65"
      />

      <div className="container-wide relative z-10 pt-[70px] max-md:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow max-md:text-[8px]">
            NOIRÉ — THE ESSENCE OF INDIVIDUALITY
          </p>

          <h1 className="my-[23px] max-w-[640px] font-display text-[76px] leading-[1.02] text-foreground min-[1500px]:text-[88px] max-md:my-4 max-md:text-[45px] max-md:leading-[1.06]">
            THE ART OF
            <br />
            BEING <em className="italic text-primary">UNFORGETTABLE.</em>
          </h1>

          <p className="max-w-[365px] text-[12px] leading-[1.9] text-muted-foreground max-md:max-w-[320px] max-md:text-[11px] max-md:leading-[1.85]">
            Discover the essence of extraordinary. A collection of fragrances crafted for those who leave an impression without saying a word.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-[28px] max-md:mt-6 max-md:gap-5">
            <Link href="/shop" className="luxury-button">
              <span>Discover the Collection</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.35} />
            </Link>

            <Link href="/our-story" className="editorial-button">
              <span>Explore Our World</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.35} />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom Hero Metadata Bar */}
      <div className="absolute bottom-[35px] left-[6%] right-[6%] z-10 flex items-center justify-between text-[9px] uppercase tracking-[0.06em] text-muted-foreground max-md:bottom-5 max-md:text-[8px]">
        <a
          href="#signature"
          className="inline-flex items-center gap-3 transition-colors hover:text-primary"
        >
          <span aria-hidden="true" className="block h-[32px] w-px bg-primary max-md:h-5" />
          <span>Scroll to Discover</span>
        </a>
        <span className="hidden sm:inline">BEYOND SCENT. INTO SENSATION.</span>
      </div>
    </section>
  );
}
