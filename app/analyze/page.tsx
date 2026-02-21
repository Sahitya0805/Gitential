import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { GridBackground } from "@/components/grid-background";
import { AnalyzeDashboard } from "@/components/analyze-dashboard";

export default function AnalyzePage() {
  return (
    <main className="relative min-h-screen pt-16">
      <GridBackground />
      <Nav />
      <AnalyzeDashboard />
      <Footer />
    </main>
  );
}
