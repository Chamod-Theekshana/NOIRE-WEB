import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { StoreProvider } from "@/context/StoreContext";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { ProductQuickView } from "@/components/products/ProductQuickView";
import { SearchModal } from "@/components/layout/SearchModal";
import { AccountModal } from "@/components/layout/AccountModal";
import { ToastViewport } from "@/components/layout/ToastViewport";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "NOIRÉ — Luxury Perfume & Fragrance House",
    template: "%s | NOIRÉ",
  },
  description:
    "Discover the essence of extraordinary. A collection of luxury fragrances crafted for those who leave an impression without saying a word.",
  openGraph: {
    title: "NOIRÉ — Luxury Perfume & Fragrance House",
    description:
      "Beyond scent. Into sensation. Fine Eau de Parfum and Extrait de Parfum creations by NOIRÉ.",
    type: "website",
    images: [
      {
        url: "/images/noire-hero.webp",
        width: 1672,
        height: 940,
        alt: "NOIRÉ Noir Absolu fragrance campaign",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <StoreProvider>
          <AnnouncementBar />
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <ProductQuickView />
          <SearchModal />
          <AccountModal />
          <ToastViewport />
        </StoreProvider>
      </body>
    </html>
  );
}
