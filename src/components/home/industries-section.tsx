"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Landmark, Activity, ShoppingBag, Layers, Cpu, Truck } from "lucide-react";

export function IndustriesSection() {
  const getIndustryIcon = (iconName: string) => {
    switch (iconName) {
      case "Landmark":
        return <Landmark className="h-6 w-6 text-zinc-950" />;
      case "Activity":
        return <Activity className="h-6 w-6 text-zinc-950" />;
      case "ShoppingBag":
        return <ShoppingBag className="h-6 w-6 text-zinc-950" />;
      case "Layers":
        return <Layers className="h-6 w-6 text-zinc-950" />;
      case "Cpu":
        return <Cpu className="h-6 w-6 text-zinc-950" />;
      case "Truck":
        return <Truck className="h-6 w-6 text-zinc-950" />;
      default:
        return <Layers className="h-6 w-6 text-zinc-950" />;
    }
  };

  return (
    <section className="py-20 md:py-32 bg-white border-t border-zinc-200/80">
      <Container>
        <SectionHeader
          badge="Domain Expertise"
          title="Industries We Empower"
          description="Specialized technical architecture tailored to complex compliance frameworks, high transaction volumes, and mission-critical SLAs."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.industries.map((ind, idx) => (
            <Card key={idx} variant="default" className="p-6 hover:shadow-md transition-all">
              <div className="h-12 w-12 rounded-2xl bg-zinc-100 border border-zinc-200/80 flex items-center justify-center mb-4">
                {getIndustryIcon(ind.icon)}
              </div>
              <CardTitle className="text-lg font-bold mb-2">{ind.title}</CardTitle>
              <CardDescription className="text-xs text-zinc-600 leading-relaxed">
                {ind.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
