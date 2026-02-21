import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { FeaturesSection } from "@/components/features-section";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import { GridBackground } from "@/components/grid-background";

export default function HomePage() {
  return (
    <main className="relative min-h-screen">
      <GridBackground />
      <Nav />
      <Hero />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </main>
  );
}
