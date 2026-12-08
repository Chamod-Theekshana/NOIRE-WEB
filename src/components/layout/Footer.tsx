import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const SHOP_LINKS = [
  { label: "All Fragrances", href: "/shop" },
  { label: "Men's Collection", href: "/collections/men" },
  { label: "Women's Collection", href: "/collections/women" },
  { label: "Unisex", href: "/collections/unisex" },
  { label: "Private Collection", href: "/collections/private-collection" },
];

const CARE_LINKS = [
  { label: "Contact Us", href: "/contact" },
  { label: "Shipping & Returns", href: "/shipping-returns" },
  { label: "FAQs", href: "/faq" },
  { label: "Order Tracking", href: "/track-order" },
];

const ABOUT_LINKS = [
  { label: "Our Story", href: "/our-story" },
  { label: "Our Philosophy", href: "/our-story#philosophy" },
  { label: "Journal", href: "/journal" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "Facebook", href: "https://www.facebook.com" },
  { label: "Pinterest", href: "https://www.pinterest.com" },
];

export function Footer() {
  return (
    <footer className="bg-background pb-[22px] pt-[65px]">
      <div className="container-wide">
        <div className="grid grid-cols-[1.5fr_repeat(4,1fr)] gap-[32px] max-lg:grid-cols-4 max-md:grid-cols-2 max-md:gap-x-[24px] max-md:gap-y-[28px]">
          {/* Brand column */}
          <div className="max-lg:col-span-full">
            <Link href="/" className="inline-block">
              <span className="block font-display text-[43px] leading-none text-foreground">
                NOIRÉ
              </span>
            </Link>
            <p className="mt-3 text-[8px] uppercase tracking-[0.14em] text-muted-foreground">
              BEYOND SCENT. INTO SENSATION.
            </p>
          </div>

          {/* SHOP */}
          <div>
            <h4 className="mb-4 text-[9px] font-normal uppercase text-primary">
              SHOP
            </h4>
            <ul className="space-y-2.5">
              {SHOP_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CUSTOMER CARE */}
          <div>
            <h4 className="mb-4 text-[9px] font-normal uppercase text-primary">
              CUSTOMER CARE
            </h4>
            <ul className="space-y-2.5">
              {CARE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ABOUT NOIRÉ */}
          <div>
            <h4 className="mb-4 text-[9px] font-normal uppercase text-primary">
              ABOUT NOIRÉ
            </h4>
            <ul className="space-y-2.5">
              {ABOUT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* FOLLOW US */}
          <div>
            <h4 className="mb-4 text-[9px] font-normal uppercase text-primary">
              FOLLOW US
            </h4>
            <ul className="space-y-2.5">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-75" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-[50px] flex flex-wrap items-center justify-between gap-4 border-t border-border pt-[25px] text-[9px] text-muted-foreground max-md:text-[8px]">
          <p>© 2026 NOIRÉ. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-foreground">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-foreground">
              Terms &amp; Conditions
            </Link>
          </div>

          <div
            aria-label="Accepted payment methods"
            className="flex items-center gap-4 uppercase tracking-[0.06em]"
          >
            <span>Visa</span>
            <span>Mastercard</span>
            <span>Amex</span>
            <span>PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
