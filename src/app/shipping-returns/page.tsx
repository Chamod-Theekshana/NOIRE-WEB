import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description:
    "Complimentary shipping over $150, presentation packaging, delivery timelines, and 30-day return policy at NOIRÉ.",
};

export default function ShippingReturnsPage() {
  return (
    <>
      <PageHeader
        eyebrow="CLIENT CARE"
        title="SHIPPING & RETURNS"
        description="Thoughtfully packaged. Beautifully delivered. Everything to expect when your NOIRÉ flacon leaves our atelier."
        breadcrumbs={[{ label: "Shipping & Returns" }]}
      />

      <section className="section-pad container-wide">
        <div className="prose-luxury">
          <h2>Complimentary Shipping</h2>
          <p>
            All orders totaling $150 or more qualify automatically for complimentary insured standard delivery. Because every 100 ml flacon in our Signature Collection exceeds this threshold, full-sized bottle orders ship free of charge. Orders under $150 are delivered for a flat $15 standard shipping fee.
          </p>

          <h2>Dispatch &amp; Delivery Timelines</h2>
          <p>
            Orders placed Monday through Friday before 14:00 local time are prepared in our presentation coffret and dispatched within one business day. Standard insured courier delivery arrives within 3–5 business days, while Express Courier (optional $25 upgrade at checkout) arrives within 1–2 business days.
          </p>

          <h2>Signature Presentation</h2>
          <p>
            Every flacon arrives encased in a rigid matte-black presentation coffret embossed in champagne gold, accompanied by an archival scent blotter and protective outer transit box.
          </p>

          <h2>Returns &amp; Exchanges</h2>
          <p>
            If your selection does not resonate as expected, unopened fragrances in their original sealed cellophane packaging may be returned or exchanged within 30 days of delivery for a full refund to the original payment method.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <Link href="/track-order" className="luxury-button">
              <span>Track an Order</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="editorial-button">
              <span>Contact Concierge</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
