"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { StaggerGroup, StaggerItem } from "@/components/ui/animated-reveal";
import { ArrowUpRight, TrendingUp } from "lucide-react";

export function CaseStudiesSection() {
  return (
    <section id="work" className="py-20 md:py-32 bg-zinc-50 border-t border-zinc-200/80 relative">
      <Container>
        <SectionHeader
          badge="Featured Engineering Case Studies"
          title="Measurable Results for High-Growth Enterprises"
          description="Explore how we transformed complex legacy bottlenecks into resilient, high-throughput cloud infrastructure and modern web applications."
          align="center"
        />

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {siteConfig.caseStudies.map((study) => (
            <StaggerItem key={study.id}>
              <Link href={`/portfolio/${study.id}`} className="block h-full group cursor-pointer">
                <Card variant="glass" className="h-full flex flex-col justify-between p-6 sm:p-8 hover:translate-y-[-4px] hover:border-zinc-400 hover:shadow-xl transition-all duration-300">
                  <div>
                    {/* Top Bar */}
                    <div className="flex items-center justify-between mb-4">
                      <Badge variant="accent" className="text-[11px]">
                        {study.industry}
                      </Badge>
                      <span className="text-xs font-bold text-zinc-600">{study.client}</span>
                    </div>

                    {/* Impact Metric Callout */}
                    <div className="mb-6 p-4 rounded-2xl bg-zinc-950 text-white shadow-sm group-hover:bg-zinc-900 transition-colors">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="h-4 w-4 text-emerald-400" />
                        <span className="text-2xl font-extrabold font-mono tracking-tight text-white">
                          {study.metric}
                        </span>
                      </div>
                      <span className="text-xs text-zinc-400 font-medium">{study.subMetric}</span>
                    </div>

                    <CardTitle className="text-lg sm:text-xl font-bold mb-3 leading-snug group-hover:text-sky-700 transition-colors">
                      {study.title}
                    </CardTitle>
                    <CardDescription className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-6">
                      {study.description}
                    </CardDescription>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {study.tags.map((tag) => (
                        <Badge key={tag} variant="default" className="text-[10px]">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-zinc-100 flex items-center justify-between text-xs font-bold text-zinc-950 group-hover:text-sky-700 transition-colors">
                      <span>Read Architecture Blueprint</span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-950 group-hover:text-sky-700 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                  </div>
                </Card>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}
