import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="container-wide flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">404 — NOT FOUND</p>
      <h1 className="mt-3 font-display text-[56px] leading-[1.06] text-foreground max-md:text-[38px]">
        A SCENT UNDISCOVERED.
      </h1>
      <p className="mt-4 max-w-[420px] text-[12px] leading-[1.9] text-muted-foreground">
        The page you requested cannot be found. Return to the house collection to continue your discovery.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-5">
        <Link href="/" className="luxury-button">
          <span>Return Home</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link href="/shop" className="editorial-button">
          <span>Browse All Fragrances</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
