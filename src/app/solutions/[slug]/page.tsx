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
import { AnimatedReveal, StaggerGroup, StaggerItem } from "@/components/ui/animated-reveal";
import { solutionsData } from "@/config/solutions-data";
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Award,
  Zap,
  Building,
} from "lucide-react";

type SolutionPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return Object.keys(solutionsData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: SolutionPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const solution = solutionsData[resolvedParams.slug];
  if (!solution) return { title: "Solution Not Found" };

  return {
    title: `${solution.title} | CodyxWeb`,
    description: solution.heroDescription,
  };
}

export default async function DedicatedSolutionPage({ params }: SolutionPageProps) {
  const resolvedParams = await params;
  const solution = solutionsData[resolvedParams.slug];

  if (!solution) {
    notFound();
  }

  return (
    <div className="relative overflow-hidden bg-white text-zinc-950 pb-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <Container className="pt-8 md:pt-12">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: "Solutions", href: "/solutions" },
            { label: solution.industry },
          ]}
          className="mb-8"
        />

        {/* 1. HERO SECTION */}
        <AnimatedReveal direction="up">
          <SectionHeader
            badge={solution.heroBadge}
            title={solution.title}
            description={solution.heroDescription}
            align="left"
            className="max-w-4xl"
          >
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/contact">
                <Button
                  variant="primary"
                  size="lg"
                  className="shadow-xl shadow-zinc-950/15"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Request {solution.industry} Audit
                </Button>
              </Link>
              <Badge variant="status" ping className="py-2 px-4 text-xs font-semibold">
                Domain SLA Verified
              </Badge>
            </div>
          </SectionHeader>
        </AnimatedReveal>

        {/* 2. MEASURABLE OUTCOMES STATS GRID */}
        <section className="my-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 rounded-3xl bg-zinc-950 text-white shadow-xl">
            {solution.outcomes.map((out, idx) => (
              <div key={idx} className="text-center p-4">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-400 block mb-1">
                  {out.metric}
                </span>
                <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider">
                  {out.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. BUSINESS CHALLENGES */}
        <section className="my-20">
          <SectionHeader
            badge="Industry Friction"
            title="Core Business & Technical Challenges"
            description="The key operational bottlenecks we eliminate for our partners."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solution.challenges.map((chal, idx) => (
              <Card key={idx} variant="glass" className="p-6">
                <div className="h-10 w-10 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mb-4">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <CardTitle className="text-base font-bold mb-2">{chal.title}</CardTitle>
                <CardDescription className="text-xs text-zinc-600 leading-relaxed">
                  {chal.description}
                </CardDescription>
              </Card>
            ))}
          </div>
        </section>

        {/* 4. PROPOSED SOLUTIONS & STRATEGY */}
        <section className="my-20">
          <SectionHeader
            badge="Engineered Strategy"
            title={`Our Tailored ${solution.industry} Solution`}
            description="Proven architectural solutions designed for maximum reliability and compliance."
            align="center"
          />

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {solution.proposedSolutions.map((sol, idx) => (
              <StaggerItem key={idx}>
                <Card variant="default" className="p-6 h-full hover:shadow-md transition-all">
                  <div className="h-10 w-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-4">
                    <Zap className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-base font-bold mb-2">{sol.title}</CardTitle>
                  <CardDescription className="text-xs text-zinc-600 leading-relaxed">
                    {sol.description}
                  </CardDescription>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* 5. IMPLEMENTATION WORKFLOW */}
        <section className="my-20 bg-zinc-50 p-8 sm:p-12 rounded-3xl border border-zinc-200/80">
          <SectionHeader
            badge="Execution Roadmap"
            title="Implementation & Rollout Workflow"
            description="Structured phases ensuring zero operational downtime and 100% data integrity."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {solution.workflow.map((step, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-2xs">
                <span className="text-2xl font-extrabold font-mono text-zinc-300 block mb-2">{step.step}</span>
                <h4 className="text-sm font-bold text-zinc-950 mb-2">{step.title}</h4>
                <p className="text-xs text-zinc-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. FEATURED CASE STUDY */}
        <section className="my-20">
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-zinc-200 shadow-sm relative overflow-hidden">
            <div className="max-w-3xl space-y-4">
              <Badge variant="accent">{solution.caseStudy.client} • Case Study</Badge>
              <h3 className="text-2xl font-extrabold text-zinc-950">{solution.caseStudy.headline}</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{solution.caseStudy.description}</p>
              <div className="pt-4 flex items-center gap-3">
                <TrendingUp className="h-5 w-5 text-emerald-600" />
                <span className="font-extrabold text-sm text-zinc-950 font-mono">{solution.caseStudy.result}</span>
              </div>
            </div>
          </div>
        </section>

        {/* 7. CTA BANNER */}
        <div className="mt-20 text-center max-w-4xl mx-auto p-10 sm:p-14 rounded-3xl bg-zinc-950 text-white shadow-2xl">
          <Badge variant="status" ping className="bg-emerald-950 text-emerald-300 border-emerald-800 mb-4">
            Domain Specialist Available
          </Badge>
          <h2 className="text-3xl font-extrabold mb-3">Ready to Scale Your {solution.industry} Platform?</h2>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto mb-8 leading-relaxed">
            Schedule an initial consultation with our principal domain architects to review your specs and compliance rules.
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
