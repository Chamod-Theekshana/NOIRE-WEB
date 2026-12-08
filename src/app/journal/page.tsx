"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/data/testimonials";
import { PageHeader } from "@/components/ui/PageHeader";
import type { JournalArticle } from "@/types";

export default function JournalPage() {
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  return (
    <>
      <PageHeader
        eyebrow="EDITORIAL ARCHIVE"
        title="THE NOIRÉ JOURNAL"
        description="Essays on olfactory architecture, botanical provenance, and the ritual of quiet presence."
        breadcrumbs={[{ label: "Journal" }]}
      />

      <section className="section-pad container-wide">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {JOURNAL_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col border border-border bg-secondary/40"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-card">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 767px) 92vw, 30vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <p className="eyebrow text-[9px]">
                    {article.category} · {article.readTime}
                  </p>
                  <h2 className="mt-2 font-display text-[30px] leading-[1.15] text-foreground">
                    {article.title}
                  </h2>
                  <p className="mt-3 text-[12px] leading-[1.85] text-muted-foreground">
                    {article.excerpt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="editorial-button mt-6 w-fit"
                >
                  <span>Read Essay</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
        >
          <div
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 bg-black/75 backdrop-blur-[2px]"
          />
          <article className="relative z-10 max-h-[88vh] w-full max-w-[680px] overflow-y-auto border border-border bg-secondary p-8 shadow-[0_20px_80px_rgba(0,0,0,0.7)]">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close essay"
              className="absolute right-5 top-5 p-1.5 text-muted-foreground hover:text-primary"
            >
              <X className="h-5 w-5" strokeWidth={1.25} />
            </button>

            <p className="eyebrow">
              {activeArticle.category} · {activeArticle.date} · {activeArticle.readTime}
            </p>
            <h2 className="mt-2 font-display text-[40px] leading-[1.1] text-foreground max-md:text-[32px]">
              {activeArticle.title}
            </h2>

            <div className="relative my-6 aspect-[16/9] w-full overflow-hidden bg-card">
              <Image
                src={activeArticle.image}
                alt={activeArticle.title}
                fill
                sizes="640px"
                className="object-cover"
              />
            </div>

            <div className="space-y-4">
              {activeArticle.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-[13px] leading-[1.95] text-muted-foreground"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
              <Link
                href="/shop"
                onClick={() => setActiveArticle(null)}
                className="editorial-button"
              >
                <span>Explore the Collection</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="text-[10px] uppercase text-muted-foreground hover:text-foreground"
              >
                Close
              </button>
            </div>
          </article>
        </div>
      )}
    </>
  );
}
