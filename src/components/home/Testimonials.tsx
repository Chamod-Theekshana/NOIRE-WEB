import Link from "next/link";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <section className="section-pad container-wide border-t border-border">
      <Reveal>
        <div className="mb-[36px]">
          <p className="eyebrow">WORDS THAT LINGER · SAMPLE REVIEWS</p>
          <h2 className="mt-2 font-display text-[42px] leading-[1.12] text-foreground max-md:text-[31px]">
            THE IMPRESSION REMAINS.
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-[45px] md:grid-cols-3 max-md:gap-5">
        {TESTIMONIALS.map((review, idx) => (
          <Reveal key={review.id} delay={idx * 0.08}>
            <article className="flex h-full flex-col justify-between border border-border bg-transparent p-[30px]">
              <div>
                <div
                  className="mb-5 flex items-center gap-1"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-[10px] w-[10px] fill-primary text-primary"
                    />
                  ))}
                </div>

                <blockquote className="font-display text-[24px] leading-[1.4] text-foreground">
                  {review.quote}
                </blockquote>
              </div>

              <div className="mt-7">
                <p className="text-[12px] text-foreground">{review.author}</p>
                <Link
                  href={`/product/${review.productSlug}`}
                  className="mt-0.5 inline-block text-[10px] uppercase tracking-[0.05em] text-muted-foreground transition-colors hover:text-primary"
                >
                  {review.productName}
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
