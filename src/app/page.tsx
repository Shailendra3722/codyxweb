"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnimatedReveal, StaggerGroup, StaggerItem } from "@/components/ui/animated-reveal";
import { OrbitalGraphic } from "@/components/ui/orbital-graphic";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { TechMarquee } from "@/components/home/tech-marquee";
import { CaseStudiesSection } from "@/components/home/case-studies-section";
import { WorkflowSection } from "@/components/home/workflow-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { IndustriesSection } from "@/components/home/industries-section";
import { HomeFaqSection } from "@/components/home/home-faq-section";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import {
  Cloud,
  Code2,
  Cpu,
  ShieldCheck,
  Layout,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
  Terminal,
  Zap,
  Lock,
  ArrowUpRight,
  Server,
} from "lucide-react";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"buttons" | "badges" | "cards" | "breadcrumbs">("buttons");

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "Cloud":
        return <Cloud className="h-6 w-6 text-zinc-900" />;
      case "Code2":
        return <Code2 className="h-6 w-6 text-zinc-900" />;
      case "Cpu":
        return <Cpu className="h-6 w-6 text-zinc-900" />;
      case "ShieldCheck":
        return <ShieldCheck className="h-6 w-6 text-zinc-900" />;
      case "Layout":
        return <Layout className="h-6 w-6 text-zinc-900" />;
      case "RefreshCw":
        return <RefreshCw className="h-6 w-6 text-zinc-900" />;
      default:
        return <Terminal className="h-6 w-6 text-zinc-900" />;
    }
  };

  return (
    <div className="relative overflow-hidden bg-white text-zinc-950">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      {/* 1. ORBIT HERO SECTION */}
      <section className="relative pt-10 pb-20 md:pt-16 md:pb-28 overflow-hidden">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[580px]">
            {/* Left Column: Perfectly Aligned Headline & CTA (7 cols) */}
            <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
              {/* 3-Line High-Impact Headline */}
              <AnimatedReveal direction="up" delay={0.2}>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-[900] tracking-[-0.035em] text-zinc-950 leading-[1.08] max-w-2xl">
                  End-to-End IT Services &{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-indigo-600 to-zinc-950">
                    Custom Software Development
                  </span>{" "}
                 for Growing Businesses{" "}
                  {/* <span className="inline-block text-zinc-950 underline decoration-sky-400/60 decoration-wavy decoration-2 underline-offset-8">
                    Across Every Cloud
                  </span> */}
                </h1>
              </AnimatedReveal>

              {/* Subheadline with Scannable Hierarchy */}
              <AnimatedReveal direction="up" delay={0.3}>
                <p className="mt-8 text-lg sm:text-xl text-zinc-600 leading-[1.7] font-normal max-w-xl">
                 Custom software, web & mobile apps,{" "}
                  <strong className="font-semibold text-zinc-950">
                    ERP systems, cloud solutions, and managed
                  </strong>{" "}
                  IT services{" "}
                  <strong className="font-semibold text-zinc-950">
                    —all under
                  </strong>{" "}
                 one trusted technology partner.
                </p>
              </AnimatedReveal>

              {/* CTA Action Buttons */}
              <AnimatedReveal direction="up" delay={0.4} className="mt-10 flex flex-wrap items-center gap-4">
                <Link href="/contact">
                  <Button
                    variant="primary"
                    size="lg"
                    className="h-14 px-8 text-base font-semibold rounded-2xl bg-zinc-950 text-white shadow-xl shadow-zinc-950/15 hover:shadow-2xl hover:bg-zinc-800 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                  >
                    Build once. Scale everywhere.
                  </Button>
                </Link>

                {/* <Button
                  variant="ghost"
                  size="lg"
                  className="h-14 px-6 text-base font-semibold text-zinc-900 rounded-2xl hover:bg-zinc-100/80 hover:text-zinc-950 transition-all duration-200"
                  rightIcon={<ArrowRight className="h-4 w-4 text-zinc-700 group-hover:translate-x-1 transition-transform" />}
                  onClick={() => {
                    const el = document.getElementById("services");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Explore Capabilities
                </Button> */}
              </AnimatedReveal>
            </div>

            {/* Right Column: Centered Minimalist Orbital Graphic (5 cols) */}
            <div className="lg:col-span-5 flex items-center justify-center relative w-full overflow-hidden sm:overflow-visible">
              <AnimatedReveal direction="none" delay={0.3} className="w-full">
                <OrbitalGraphic />
              </AnimatedReveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. TRUSTED TECH MATRIX */}
      <TechMarquee />

      {/* 3. SERVICES HIGHLIGHTS */}
      <section id="services" className="py-20 md:py-32 relative">
        <Container>
          <SectionHeader
            badge="Engineering Capabilities"
            title="End-to-End Solutions for Scaling Platforms"
            description="From zero-downtime cloud migration to high-throughput web applications and enterprise AI automation, we turn complex technical debt into competitive advantage."
            align="center"
          />

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {siteConfig.services.map((service) => (
              <StaggerItem key={service.id}>
                <Card variant="glass" className="h-full flex flex-col justify-between hover:translate-y-[-2px] transition-all">
                  <div>
                    <div className="h-12 w-12 rounded-2xl bg-zinc-100 border border-zinc-200/80 flex items-center justify-center mb-6 shadow-2xs group-hover:bg-zinc-950 group-hover:text-white transition-colors duration-300">
                      {getServiceIcon(service.icon)}
                    </div>
                    <CardTitle className="text-xl font-bold mb-2">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-sm text-zinc-600 leading-relaxed mb-6">
                      {service.description}
                    </CardDescription>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {service.tags.map((tag) => (
                        <Badge key={tag} variant="default" className="text-[11px]">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <Link href="/contact" className="pt-4 border-t border-zinc-100 flex items-center text-xs font-semibold text-zinc-950 group-hover:text-zinc-700 transition-colors">
                      <span>Schedule Technical Audit</span>
                      <ArrowUpRight className="h-3.5 w-3.5 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      {/* 4. INDUSTRIES SERVED */}
      <IndustriesSection />

      {/* 5. WORKFLOW PROCESS TIMELINE */}
      <WorkflowSection />

      {/* 6. FEATURED CASE STUDIES */}
      <CaseStudiesSection />

      {/* 7. ARCHITECTURE PIPELINE HIGHLIGHT */}
      <section id="capabilities" className="py-20 md:py-32 bg-zinc-50 border-t border-zinc-200/80 relative">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <Badge variant="accent">Production-Grade Infrastructure</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 leading-tight">
                Built for High Reliability & Zero Technical Debt
              </h2>
              <p className="text-zinc-600 leading-relaxed">
                We strictly enforce modular design systems, automated CI/CD security pipelines, strict static typing, and cloud-native IaC to ensure long-term stability and effortless maintainability.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "100% Type-Safe React 19, TypeScript & Next.js 15 App Architecture",
                  "Automated SOC2 Type II Security & IAM RBAC Enforcements",
                  "Global Edge CDN Acceleration & Distributed Caching",
                  "Comprehensive Observability & Real-Time Telemetry",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm text-zinc-800 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link href="/contact">
                  <Button variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
                    Schedule Architecture Audit
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Card variant="default" className="p-6 sm:p-8 bg-zinc-950 text-white shadow-xl border-zinc-800">
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-rose-500/80" />
                    <div className="h-3 w-3 rounded-full bg-amber-500/80" />
                    <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 font-mono text-xs text-zinc-400">codyxweb-pipeline.yml</span>
                  </div>
                  <Badge variant="status" ping className="bg-emerald-950 text-emerald-400 border-emerald-800">
                    Live Build Passed
                  </Badge>
                </div>

                <div className="space-y-4 font-mono text-xs sm:text-sm text-zinc-300">
                  <div className="p-3 rounded-lg bg-zinc-900/90 border border-zinc-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Server className="h-4 w-4 text-cyan-400" />
                      <span>AWS ECS Cluster Deploy</span>
                    </div>
                    <span className="text-emerald-400 font-semibold">SUCCESS (1.2s)</span>
                  </div>

                  <div className="p-3 rounded-lg bg-zinc-900/90 border border-zinc-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Lock className="h-4 w-4 text-amber-400" />
                      <span>SOC2 Compliance Vulnerability Audit</span>
                    </div>
                    <span className="text-emerald-400 font-semibold">0 Vulnerabilities</span>
                  </div>

                  <div className="p-3 rounded-lg bg-zinc-900/90 border border-zinc-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Zap className="h-4 w-4 text-purple-400" />
                      <span>React 19 & Next.js 15 Static Page Generation</span>
                    </div>
                    <span className="text-emerald-400 font-semibold">100/100 Lighthouse</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* 8. CLIENT TESTIMONIALS */}
      <TestimonialsSection />

      {/* 9. REUSABLE DESIGN SYSTEM TOKEN SHOWCASE */}
      <section id="process" className="py-20 md:py-32 border-t border-zinc-200/80 bg-white">
        <Container>
          <SectionHeader
            badge="Phase 1-3 Design System Tokens"
            title="Production-Ready Modular Foundation"
            description="Explore the live token system, responsive buttons, rounded glass cards, status badges, and accessible controls built into this Next.js 15 foundation."
            align="center"
          />

          <div className="bg-white rounded-3xl border border-zinc-200/90 p-6 md:p-10 shadow-sm max-w-4xl mx-auto">
            {/* Interactive Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8 pb-6 border-b border-zinc-100">
              <button
                onClick={() => setActiveTab("buttons")}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${activeTab === "buttons"
                  ? "bg-zinc-950 text-white shadow-xs"
                  : "bg-zinc-100 text-zinc-600 hover:text-zinc-950"
                  }`}
              >
                Button Tokens
              </button>
              <button
                onClick={() => setActiveTab("badges")}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${activeTab === "badges"
                  ? "bg-zinc-950 text-white shadow-xs"
                  : "bg-zinc-100 text-zinc-600 hover:text-zinc-950"
                  }`}
              >
                Badge & Tag Tokens
              </button>
              <button
                onClick={() => setActiveTab("cards")}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${activeTab === "cards"
                  ? "bg-zinc-950 text-white shadow-xs"
                  : "bg-zinc-100 text-zinc-600 hover:text-zinc-950"
                  }`}
              >
                Card Variants
              </button>
              <button
                onClick={() => setActiveTab("breadcrumbs")}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${activeTab === "breadcrumbs"
                  ? "bg-zinc-950 text-white shadow-xs"
                  : "bg-zinc-100 text-zinc-600 hover:text-zinc-950"
                  }`}
              >
                Breadcrumbs
              </button>
            </div>

            {/* Tab 1: Buttons */}
            {activeTab === "buttons" && (
              <div className="space-y-6">
                <h4 className="text-sm font-semibold text-zinc-950">Button Variants & Sizes</h4>
                <div className="flex flex-wrap items-center gap-4">
                  <Button variant="primary" size="md">Primary Obsidian</Button>
                  <Button variant="secondary" size="md">Secondary Slate</Button>
                  <Button variant="outline" size="md">Outline Border</Button>
                  <Button variant="ghost" size="md">Ghost Link</Button>
                  <Button variant="glass" size="md">Glassmorphic</Button>
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button variant="primary" size="sm">Small</Button>
                  <Button variant="primary" size="md">Medium</Button>
                  <Button variant="primary" size="lg">Large CTA</Button>
                  <Button variant="primary" size="md" isLoading>Loading</Button>
                </div>
              </div>
            )}

            {/* Tab 2: Badges */}
            {activeTab === "badges" && (
              <div className="space-y-6">
                <h4 className="text-sm font-semibold text-zinc-950">Badge & Tag System</h4>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="default">Standard Tag</Badge>
                  <Badge variant="outline">Outline Tag</Badge>
                  <Badge variant="dark">Dark Tag</Badge>
                  <Badge variant="accent">Accent Pill</Badge>
                  <Badge variant="status" ping>Live Status Ping</Badge>
                </div>
              </div>
            )}

            {/* Tab 3: Cards */}
            {activeTab === "cards" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card variant="default">
                  <CardTitle className="text-base">Default Rounded Card</CardTitle>
                  <CardDescription className="text-xs mt-1">Soft border with smooth hover elevation.</CardDescription>
                </Card>
                <Card variant="glass">
                  <CardTitle className="text-base">Glassmorphic Card</CardTitle>
                  <CardDescription className="text-xs mt-1">Backdrop blur with soft light outline.</CardDescription>
                </Card>
              </div>
            )}

            {/* Tab 4: Breadcrumbs */}
            {activeTab === "breadcrumbs" && (
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-zinc-950">Accessible Route Breadcrumbs</h4>
                <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200">
                  <Breadcrumb
                    items={[
                      { label: "Capabilities", href: "#capabilities" },
                      { label: "Cloud Architecture", href: "#services" },
                      { label: "AWS Multi-Region ECS" },
                    ]}
                  />
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* 10. FAQ ACCORDION */}
      <HomeFaqSection />

      {/* 11. NEWSLETTER MODULE */}
      <NewsletterSection />

      {/* 12. CALL TO ACTION BANNER */}
      <section id="contact" className="py-20 md:py-32 relative">
        <Container>
          <div className="bg-zinc-950 text-white rounded-3xl p-8 sm:p-12 md:p-16 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-zinc-800/40 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl">
              <Badge variant="status" ping className="bg-emerald-950 text-emerald-300 border-emerald-800 mb-6">
                Q3 / Q4 Intake Open
              </Badge>

              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Ready to Modernize Your Technical Stack?
              </h2>

              <p className="mt-4 text-zinc-400 text-base sm:text-lg leading-relaxed">
                Connect with our principal software architects for an initial code audit, cloud roadmap, or project scope estimation.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/contact">
                  <Button
                    variant="glass"
                    size="lg"
                    className="bg-white text-zinc-950 hover:bg-zinc-100"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Contact Engineering Team
                  </Button>
                </Link>

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sm font-medium text-zinc-400 hover:text-white transition-colors underline underline-offset-4"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
