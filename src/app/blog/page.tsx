"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { blogPosts } from "@/config/resources-data";
import { Search, Clock, ArrowUpRight } from "lucide-react";
import { NewsletterSection } from "@/components/home/newsletter-section";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", "Engineering", "AI & Security", "Cloud & DevOps", "Design Systems"];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="relative overflow-hidden bg-white text-zinc-950 pb-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <Container className="pt-8 md:pt-12">
        <Breadcrumb items={[{ label: "Blog & Insights" }]} className="mb-8" />

        <SectionHeader
          badge="Engineering Insights"
          title="Architectural Whitepapers & Tech Dispatches"
          description="Technical deep-dives written by our principal engineers on Next.js 15, vector search RAG pipelines, cloud microservices, and SOC2 compliance."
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

          <div className="relative w-full md:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full text-xs pl-10 pr-4 py-2 rounded-full border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 bg-zinc-50"
            />
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <Card key={post.slug} variant="glass" className="p-6 sm:p-8 flex flex-col justify-between hover:translate-y-[-2px] transition-all group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="accent" className="text-[10px]">
                    {post.category}
                  </Badge>
                  <span className="text-xs text-zinc-400 font-medium flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {post.readTime}
                  </span>
                </div>

                <CardTitle className="text-xl font-bold mb-3 leading-snug group-hover:text-zinc-800 transition-colors">
                  {post.title}
                </CardTitle>

                <CardDescription className="text-xs text-zinc-600 leading-relaxed mb-6">
                  {post.excerpt}
                </CardDescription>
              </div>

              <div>
                <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
                  <div>
                    <h5 className="text-xs font-bold text-zinc-950">{post.author.name}</h5>
                    <span className="text-[11px] text-zinc-500">{post.author.role}</span>
                  </div>

                  <div className="flex items-center text-xs font-bold text-zinc-950 group-hover:text-zinc-700">
                    <span>Read Article</span>
                    <ArrowUpRight className="h-4 w-4 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Newsletter Component */}
        <div className="mt-20">
          <NewsletterSection />
        </div>
      </Container>
    </div>
  );
}
