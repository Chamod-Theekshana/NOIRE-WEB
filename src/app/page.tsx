import { HeroSection } from "@/components/home/HeroSection";
import { SignatureCollection } from "@/components/home/SignatureCollection";
import { CollectionCategories } from "@/components/home/CollectionCategories";
import { BrandStory } from "@/components/home/BrandStory";
import { FragranceFinder } from "@/components/home/FragranceFinder";
import { PrivateCollection } from "@/components/home/PrivateCollection";
import { BrandValues } from "@/components/home/BrandValues";
import { Testimonials } from "@/components/home/Testimonials";
import { Newsletter } from "@/components/home/Newsletter";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SignatureCollection />
      <CollectionCategories />
      <BrandStory />
      <FragranceFinder />
      <PrivateCollection />
      <BrandValues />
      <Testimonials />
      <Newsletter />
    </>
  );
}
