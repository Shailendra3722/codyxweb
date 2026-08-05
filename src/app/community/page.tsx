import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Code2, MessageSquare, Calendar, ExternalLink, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Engineering Community",
  description: "Join web's global developer community, open-source repositories, and monthly engineering webinars.",
};

export default function CommunityPage() {
  const openSourceRepos = [
    {
      name: "codyxweb-rag-pipeline",
      description: "High-speed vector search RAG ingestion engine for OpenAI & Pinecone.",
      stars: "1.4k",
      language: "Python / TypeScript",
    },
    {
      name: "nextjs-15-design-tokens",
      description: "Enterprise design system tokens and accessible UI primitive components.",
      stars: "920",
      language: "TypeScript",
    },
    {
      name: "terraform-aws-ecs-multi-az",
      description: "Production-ready Terraform IaC scripts for zero-downtime containerized apps.",
      stars: "2.1k",
      language: "HCL / Terraform",
    },
  ];

  const webinars = [
    {
      date: "Aug 18, 2026",
      title: "Building Zero-Downtime AWS ECS Microservices with Terraform",
      speaker: "Marcus Chen (Principal Cloud Architect)",
    },
    {
      date: "Sep 04, 2026",
      title: "Optimizing Vector Hybrid Search Accuracy in HIPAA Environments",
      speaker: "Dr. Elena Rostova (VP AI Engineering)",
    },
  ];

  return (
    <div className="relative overflow-hidden bg-white text-zinc-950 pb-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <Container className="pt-8 md:pt-12">
        <Breadcrumb items={[{ label: "Community" }]} className="mb-8" />

        <SectionHeader
          badge="Global Developer Community"
          title="Open Engineering & Knowledge Sharing"
          description="We contribute back to open-source software, host monthly technical webinars, and maintain an active Slack community for software architects."
          align="center"
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <Card variant="glass" className="p-6 text-center">
            <Users className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
            <span className="text-3xl font-extrabold font-mono text-zinc-950 block">4,800+</span>
            <span className="text-xs text-zinc-600 font-medium">Developer Slack Members</span>
          </Card>

          <Card variant="glass" className="p-6 text-center">
            <Code2 className="h-8 w-8 text-zinc-950 mx-auto mb-2" />
            <span className="text-3xl font-extrabold font-mono text-zinc-950 block">4.4k+</span>
            <span className="text-xs text-zinc-600 font-medium">GitHub Repository Stars</span>
          </Card>

          <Card variant="glass" className="p-6 text-center">
            <Calendar className="h-8 w-8 text-sky-600 mx-auto mb-2" />
            <span className="text-3xl font-extrabold font-mono text-zinc-950 block">24</span>
            <span className="text-xs text-zinc-600 font-medium">Annual Engineering Webinars</span>
          </Card>
        </div>

        {/* Open Source Repos */}
        <section className="mb-20">
          <h3 className="text-2xl font-bold text-zinc-950 mb-6 flex items-center gap-2">
            <Code2 className="h-6 w-6" /> Featured Open Source Tools
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {openSourceRepos.map((repo, idx) => (
              <Card key={idx} variant="default" className="p-6 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-sm font-bold text-zinc-950">{repo.name}</span>
                    <Badge variant="accent" className="text-[10px]">
                      ★ {repo.stars}
                    </Badge>
                  </div>
                  <CardDescription className="text-xs text-zinc-600 leading-relaxed mb-4">
                    {repo.description}
                  </CardDescription>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold text-zinc-900">
                  <span>{repo.language}</span>
                  <a href="#" className="flex items-center gap-1 hover:underline">
                    <span>View Repository</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Webinars Section */}
        <section className="mb-20 bg-zinc-950 text-white p-8 sm:p-12 rounded-3xl">
          <div className="max-w-3xl space-y-6">
            <Badge variant="status" ping className="bg-emerald-950 text-emerald-300 border-emerald-800">
              Live Webinars
            </Badge>
            <h3 className="text-3xl font-extrabold">Upcoming Architecture Masterclasses</h3>
            <p className="text-sm text-zinc-400">Join our monthly live technical sessions with interactive Q&A.</p>

            <div className="space-y-4 pt-4">
              {webinars.map((web, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono text-emerald-400 font-bold block mb-1">{web.date}</span>
                    <h4 className="text-sm font-bold text-white mb-1">{web.title}</h4>
                    <span className="text-xs text-zinc-400">{web.speaker}</span>
                  </div>
                  <Button variant="glass" size="sm" className="bg-white text-zinc-950 hover:bg-zinc-100 shrink-0">
                    RSVP Free
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
