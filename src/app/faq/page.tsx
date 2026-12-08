"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/testimonials";
import { PageHeader } from "@/components/ui/PageHeader";

export default function FaqPage() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? "");

  return (
    <>
      <PageHeader
        eyebrow="CLIENT CARE"
        title="FREQUENTLY ASKED QUESTIONS"
        description="Guidance on fragrance concentrations, longevity, bottle care, complimentary delivery, and returns."
        breadcrumbs={[{ label: "FAQs" }]}
      />

      <section className="section-pad container-wide">
        <div className="max-w-[820px] divide-y divide-border border-y border-border">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? "" : item.id)}
                  className="flex w-full items-center justify-between gap-6 text-left"
                >
                  <div>
                    <p className="eyebrow text-[9px]">{item.category}</p>
                    <h2 className="mt-1.5 font-display text-[26px] leading-snug text-foreground max-md:text-[22px]">
                      {item.question}
                    </h2>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.25}
                  />
                </button>

                {isOpen && (
                  <p className="mt-4 max-w-[700px] text-[12px] leading-[1.9] text-muted-foreground">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12">
          <p className="text-[12px] text-muted-foreground">
            Still have a question for our perfumery concierge?
          </p>
          <Link href="/contact" className="editorial-button mt-2">
            <span>Speak With Concierge</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
