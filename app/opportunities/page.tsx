import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { GridBackground } from "@/components/grid-background";
import { OpportunitiesExplorer } from "@/components/opportunities-explorer";

export default function OpportunitiesPage() {
  return (
    <main className="relative min-h-screen pt-16">
      <GridBackground />
      <Nav />
      <OpportunitiesExplorer />
      <Footer />
    </main>
  );
}
