"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function WorkflowSection() {
  return (
    <section className="py-20 md:py-32 bg-white border-t border-zinc-200/80">
      <Container>
        <SectionHeader
          badge="High-Velocity Framework"
          title="From Concept to Zero-Downtime Launch"
          description="Our structured 5-phase delivery process ensures complete transparency, rapid sprint cycles, and zero production regressions."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {siteConfig.workflow.map((item, idx) => (
            <AnimatedReveal key={idx} direction="up" delay={idx * 0.1}>
              <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200/90 h-full flex flex-col justify-between hover:bg-white hover:border-zinc-300 hover:shadow-md transition-all duration-300 group">
                <div>
                  <span className="text-3xl font-extrabold font-mono text-zinc-300 group-hover:text-zinc-950 transition-colors block mb-4">
                    {item.step}
                  </span>
                  <h4 className="text-sm font-bold text-zinc-950 mb-2 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-zinc-600 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-200/60 flex items-center text-[11px] font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                  <span>Phase Verified</span>
                </div>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
