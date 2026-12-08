import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms of use for the NOIRÉ fragrance boutique preview.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="LEGAL"
        title="TERMS & CONDITIONS"
        description="Guidelines governing the NOIRÉ digital flagship preview experience."
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />
      <section className="section-pad container-wide">
        <div className="prose-luxury">
          <h2>Storefront Preview</h2>
          <p>
            All product listings, fragrance notes, customer impressions, and checkout previews on this site serve to demonstrate the NOIRÉ luxury e-commerce experience. No real transactions or shipments are initiated.
          </p>
          <h2>Intellectual Property</h2>
          <p>
            All NOIRÉ wordmarks, campaign photography, editorial copy, and fragrance compositions remain the exclusive creative property of the house of NOIRÉ.
          </p>
        </div>
      </section>
    </>
  );
}
