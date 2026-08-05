import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedReveal } from "@/components/ui/animated-reveal";
import { portfolioData } from "@/config/portfolio-data";
import {
  ArrowRight,
  TrendingUp,
  Clock,
  Quote,
  CheckCircle2,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";

type PortfolioPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return Object.keys(portfolioData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PortfolioPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const project = portfolioData[resolvedParams.slug];
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | ${project.client} Case Study`,
    description: project.summary,
  };
}

export default async function DedicatedPortfolioPage({ params }: PortfolioPageProps) {
  const resolvedParams = await params;
  const project = portfolioData[resolvedParams.slug];

  if (!project) {
    notFound();
  }

  return (
    <div className="relative overflow-hidden bg-white text-zinc-950 pb-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <Container className="pt-8 md:pt-12">
        <Breadcrumb
          items={[
            { label: "Portfolio", href: "/portfolio" },
            { label: project.client },
          ]}
          className="mb-8"
        />

        {/* Hero */}
        <AnimatedReveal direction="up">
          <SectionHeader
            badge={`${project.category} • ${project.client}`}
            title={project.title}
            description={project.summary}
            align="left"
            className="max-w-4xl"
          >
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Badge variant="status" ping className="py-2 px-4 text-xs font-semibold">
                <Clock className="h-3.5 w-3.5 mr-1 inline" /> {project.timeline}
              </Badge>

              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <Button
                    variant="outline"
                    size="md"
                    className="border-emerald-600/40 text-emerald-950 bg-emerald-50/50 hover:bg-emerald-100/60 shadow-xs"
                    rightIcon={<ExternalLink className="h-4 w-4 text-emerald-600" />}
                  >
                    Visit Live Application ({project.liveUrl.replace("https://", "")})
                  </Button>
                </a>
              )}

              <Link href="/contact">
                <Button variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Schedule Similar Project Audit
                </Button>
              </Link>
            </div>
          </SectionHeader>
        </AnimatedReveal>

        {/* Live Site Verification Banner */}
        {project.liveUrl && (
          <div className="my-8 p-4 sm:p-5 rounded-2xl bg-emerald-50/90 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
            <div className="flex items-center gap-3">
              <Badge variant="status" ping className="bg-emerald-950 text-emerald-300 border-emerald-800">
                Verified Live Platform
              </Badge>
              <span className="text-xs sm:text-sm font-semibold text-emerald-950">
                This web application is currently deployed and active at <strong className="font-mono text-emerald-900 underline">{project.liveUrl}</strong>
              </span>
            </div>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-emerald-950 text-emerald-300 text-xs font-bold hover:bg-zinc-900 transition-colors flex items-center gap-1.5 shrink-0"
            >
              <span>Test Live App</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}

        {/* Business Impact Metrics Grid */}
        <section className="my-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 rounded-3xl bg-zinc-950 text-white shadow-xl">
            {project.impactMetrics.map((metric, idx) => (
              <div key={idx} className="text-center p-4">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-400 block mb-1">
                  {metric.value}
                </span>
                <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Challenge vs Solution Dual Columns */}
        <section className="my-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card variant="glass" className="p-8 border-rose-200/60 bg-rose-50/20">
            <h3 className="text-xl font-bold text-rose-950 mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-rose-500" /> The Technical Challenge
            </h3>
            <p className="text-sm text-zinc-700 leading-relaxed">{project.challenge}</p>
          </Card>

          <Card variant="glass" className="p-8 border-emerald-200/60 bg-emerald-50/20">
            <h3 className="text-xl font-bold text-emerald-950 mb-3 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" /> The Engineering Solution
            </h3>
            <p className="text-sm text-zinc-700 leading-relaxed">{project.solution}</p>
          </Card>
        </section>

        {/* Gallery Visual Placeholders */}
        <section className="my-20">
          <h3 className="text-xl font-extrabold text-zinc-950 mb-6">Architecture & Visual Previews</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.galleryImages.map((img, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-8 bg-gradient-to-br ${img.color} text-white min-h-[220px] flex flex-col justify-end shadow-md border border-zinc-800 relative overflow-hidden group`}
              >
                <div className="absolute top-4 right-4 h-8 w-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-xs font-mono">
                  0{idx + 1}
                </div>
                <h4 className="text-sm font-bold text-white group-hover:translate-x-1 transition-transform">
                  {img.caption}
                </h4>
                <span className="text-[10px] text-zinc-400 font-mono mt-1">Production Schema Verified</span>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack Bar */}
        <section className="my-16 p-8 rounded-3xl bg-white border border-zinc-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-base font-bold text-zinc-950 mb-1">Technologies & Infrastructure Used</h4>
            <p className="text-xs text-zinc-600">Strictly typed open-source standards.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="dark" className="py-1.5 px-3 text-xs font-semibold">
                {tech}
              </Badge>
            ))}
          </div>
        </section>

        {/* Client Testimonial */}
        <section className="my-20">
          <Card variant="glass" className="p-8 sm:p-12 text-center max-w-3xl mx-auto">
            <Quote className="h-10 w-10 text-zinc-300 mx-auto mb-4" />
            <p className="text-base sm:text-lg text-zinc-800 italic font-normal leading-relaxed mb-6">
              "{project.testimonial.quote}"
            </p>
            <h4 className="font-bold text-sm text-zinc-950">{project.testimonial.author}</h4>
            <span className="text-xs text-zinc-600">{project.testimonial.role}</span>
          </Card>
        </section>

        {/* CTA */}
        <div className="mt-20 text-center max-w-4xl mx-auto p-10 sm:p-14 rounded-3xl bg-zinc-950 text-white shadow-2xl">
          <h2 className="text-3xl font-extrabold mb-3">Ready to Achieve Similar Results?</h2>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto mb-8 leading-relaxed">
            Schedule an initial consultation with our principal domain architects to review your technical requirements.
          </p>
          <Link href="/contact">
            <Button variant="glass" size="lg" className="bg-white text-zinc-950 hover:bg-zinc-100" rightIcon={<ArrowRight className="h-4 w-4" />}>
              Contact Engineering Team
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
