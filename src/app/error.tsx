"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="container-wide flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">UNEXPECTED INTERRUPTION</p>
      <h1 className="mt-3 font-display text-[48px] leading-[1.1] text-foreground max-md:text-[34px]">
        SOMETHING WENT AWRY.
      </h1>
      <p className="mt-4 max-w-[420px] text-[12px] leading-[1.9] text-muted-foreground">
        An unexpected error occurred while rendering this page. Please try refreshing the experience.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-5">
        <button type="button" onClick={reset} className="luxury-button">
          <span>Try Again</span>
          <ArrowRight className="h-4 w-4" />
        </button>
        <Link href="/" className="editorial-button">
          <span>Return Home</span>
        </Link>
      </div>
    </section>
  );
}
