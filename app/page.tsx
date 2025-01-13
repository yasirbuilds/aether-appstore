import CTASection from "./UI/components/ctaSection";
import { HeroSection } from "./UI/components/heroSection";
import { ProductListing } from "./UI/components/productListing";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProductListing />
      <CTASection />
    </main>
  );
}
