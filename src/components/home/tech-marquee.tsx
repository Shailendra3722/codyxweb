"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Cpu, Server, Code2, Database, ShieldCheck } from "lucide-react";

export function TechMarquee() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Frontend", "DevOps", "AI/ML", "Backend", "Database"];

  const filteredTech = selectedCategory === "All"
    ? siteConfig.technologies
    : siteConfig.technologies.filter((t) => t.category === selectedCategory);

  return (
    <section className="py-20 md:py-28 bg-white border-y border-zinc-200/80">
      <Container>
        <SectionHeader
          badge="Production Stack"
          title="Battle-Tested Technologies We Master"
          description="We select proven open-source standards and cloud-native frameworks engineered for performance, security, and long-term maintainability."
          align="center"
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? "bg-zinc-950 text-white shadow-xs"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200/80 hover:text-zinc-950"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tech Grid Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredTech.map((tech, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl border border-zinc-200/90 bg-zinc-50/50 hover:bg-white hover:border-zinc-300 hover:shadow-md transition-all duration-200 flex flex-col items-center justify-center text-center group"
            >
              <div className="h-10 w-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center mb-3 shadow-2xs group-hover:scale-110 transition-transform">
                <Code2 className="h-5 w-5 text-zinc-950" />
              </div>
              <span className="font-bold text-xs text-zinc-900 mb-1">{tech.name}</span>
              <span className="text-[10px] text-zinc-600 font-medium">{tech.category}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
