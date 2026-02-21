"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, GitCompare } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  const router = useRouter();

  return (
    <section className="relative py-24 px-4">
      <div className="w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="p-12 rounded-2xl engraved-box relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
            <div className="relative">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance text-foreground">
                Ready to Unlock Your{" "}
                <span className="text-accent glow-text-yellow">Full Potential</span>?
              </h2>
              <p className="mt-4 text-muted-foreground max-w-lg mx-auto leading-relaxed">
                Start analyzing your GitHub profile today, compare with peers, and discover
                the insights, opportunities, and growth paths waiting for you.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button
                  size="lg"
                  onClick={() => router.push("/analyze")}
                  className="px-8 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-semibold glow-box"
                >
                  Start Analysis
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => router.push("/compare")}
                  className="px-8 rounded-xl border-accent/30 text-accent hover:bg-accent/10 hover:text-accent"
                >
                  <GitCompare className="w-4 h-4 mr-2" />
                  Compare Profiles
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
