import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "NOIRÉ privacy statement and local browser storage disclosure.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="LEGAL"
        title="PRIVACY POLICY"
        description="Transparency regarding local browser preferences and this preview storefront."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="section-pad container-wide">
        <div className="prose-luxury">
          <h2>Local Storage Only</h2>
          <p>
            This NOIRÉ storefront demonstration persists your shopping bag and saved wishlist exclusively inside your own browser using LocalStorage. No personal data, email addresses, or payment details are sent to external servers.
          </p>
          <h2>Newsletter &amp; Contact Forms</h2>
          <p>
            Submissions made through the newsletter invitation or concierge contact form are validated locally on your device to demonstrate interactive feedback and are not stored remotely.
          </p>
        </div>
      </section>
    </>
  );
}
