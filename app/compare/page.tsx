import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { GridBackground } from "@/components/grid-background";
import { CompareDashboard } from "@/components/compare-dashboard";

export default function ComparePage() {
  return (
    <main className="relative min-h-screen pt-16">
      <GridBackground />
      <Nav />
      <CompareDashboard />
      <Footer />
    </main>
  );
}
