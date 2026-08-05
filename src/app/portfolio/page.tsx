"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { portfolioData } from "@/config/portfolio-data";
import { ArrowUpRight, TrendingUp, Search, ArrowRight, ExternalLink } from "lucide-react";

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", "FinTech", "Cloud", "AI", "HealthTech", "SaaS", "E-Commerce"];

  const projects = Object.values(portfolioData);

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === "All" || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="relative overflow-hidden bg-white text-zinc-950 pb-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <Container className="pt-8 md:pt-12">
        <Breadcrumb items={[{ label: "Portfolio" }]} className="mb-8" />

        <SectionHeader
          badge="Featured Engineering Case Studies"
          title="Proven Technical Triumphs & Client Impact"
          description="Explore real-world case studies demonstrating zero-downtime cloud migrations, HIPAA-compliant AI pipelines, and high-conversion web applications."
          align="center"
        />

        {/* Filter Controls & Search */}
        <div className="max-w-4xl mx-auto mb-12 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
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

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full text-xs pl-10 pr-4 py-2 rounded-full border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 bg-zinc-50"
            />
          </div>
        </div>

        {/* Portfolio Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProjects.map((project) => (
            <Link key={project.slug} href={`/portfolio/${project.slug}`} className="group">
              <Card variant="glass" className="h-full flex flex-col justify-between p-6 sm:p-8 group-hover:translate-y-[-2px] transition-all">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1.5">
                      <Badge variant="accent" className="text-[10px]">
                        {project.category}
                      </Badge>
                      {project.liveUrl && (
                        <Badge variant="status" ping className="text-[9px] py-0.5 px-2 bg-emerald-50 text-emerald-900 border-emerald-300">
                          Live Site
                        </Badge>
                      )}
                    </div>
                    <span className="text-xs font-bold text-zinc-600">{project.client}</span>
                  </div>

                  {/* Impact Metric Callout */}
                  <div className="mb-6 p-4 rounded-2xl bg-zinc-950 text-white shadow-sm">
                    <div className="flex items-center gap-2 mb-1">
                      <TrendingUp className="h-4 w-4 text-emerald-400" />
                      <span className="text-2xl font-extrabold font-mono tracking-tight text-white">
                        {project.impactMetrics[0]?.value}
                      </span>
                    </div>
                    <span className="text-xs text-zinc-400 font-medium">{project.impactMetrics[0]?.label}</span>
                  </div>

                  <CardTitle className="text-lg font-bold mb-3 leading-snug group-hover:text-zinc-800 transition-colors">
                    {project.title}
                  </CardTitle>

                  <CardDescription className="text-xs text-zinc-600 leading-relaxed mb-6">
                    {project.summary}
                  </CardDescription>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="default" className="text-[10px]">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-zinc-100 flex items-center justify-between text-xs font-bold text-zinc-950 group-hover:text-zinc-700 transition-colors">
                    <span>Read Full Case Study</span>
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center max-w-2xl mx-auto p-10 rounded-3xl bg-zinc-950 text-white shadow-xl">
          <h3 className="text-2xl font-bold mb-2">Have a Similar Engineering Challenge?</h3>
          <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
            Partner with our senior software architects to scope your architecture and deliver measurable impact.
          </p>
          <Link href="/contact">
            <Button variant="glass" size="lg" className="bg-white text-zinc-950 hover:bg-zinc-100" rightIcon={<ArrowRight className="h-4 w-4" />}>
              Schedule Technical Audit
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
