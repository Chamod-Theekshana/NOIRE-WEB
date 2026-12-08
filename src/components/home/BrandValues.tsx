import { BRAND_VALUES } from "@/data/testimonials";
import { Reveal } from "@/components/ui/Reveal";

export function BrandValues() {
  return (
    <section className="section-pad container-wide">
      <div className="grid grid-cols-1 gap-[45px] md:grid-cols-3 max-md:gap-8">
        {BRAND_VALUES.map((item, idx) => (
          <Reveal key={item.number} delay={idx * 0.08}>
            <div className="border-t border-border pt-[25px]">
              <p className="eyebrow">{item.eyebrow}</p>
              <h3 className="mt-3 font-display text-[25px] leading-[1.35] text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-[12px] leading-[1.85] text-muted-foreground">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
