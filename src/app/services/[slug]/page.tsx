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
import { servicesData } from "@/config/services-data";
import {
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  ChevronDown,
  Sparkles,
  Zap,
  Code2,
  Layers,
  Cpu,
} from "lucide-react";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return Object.keys(servicesData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const service = servicesData[resolvedParams.slug];
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | CodyxWeb`,
    description: service.shortDescription,
  };
}

export default async function DedicatedServicePage({ params }: ServicePageProps) {
  const resolvedParams = await params;
  const service = servicesData[resolvedParams.slug];

  if (!service) {
    notFound();
  }

  const relatedServices = service.relatedSlugs
    .map((slug) => servicesData[slug])
    .filter(Boolean);

  return (
    <div className="relative overflow-hidden bg-white text-zinc-950 pb-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <Container className="pt-8 md:pt-12">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
          className="mb-8"
        />

        {/* 1. HERO SECTION */}
        <AnimatedReveal direction="up">
          <SectionHeader
            badge={service.heroBadge}
            title={service.title}
            description={service.fullDescription}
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
                  Schedule Technical Audit
                </Button>
              </Link>
              <Badge variant="status" ping className="py-2 px-4 text-xs font-semibold">
                Available for New Intake
              </Badge>
            </div>
          </SectionHeader>
        </AnimatedReveal>

        {/* 2. BENEFITS SECTION */}
        <section className="my-16">
          <h3 className="text-xl font-extrabold text-zinc-950 mb-6 flex items-center gap-2">
            <Zap className="h-5 w-5 text-emerald-600" />
            Key Business & Technical Benefits
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.benefits.map((benefit, idx) => (
              <Card key={idx} variant="glass" className="p-6">
                <div className="h-8 w-8 rounded-xl bg-zinc-950 text-white flex items-center justify-center font-bold text-xs mb-4">
                  0{idx + 1}
                </div>
                <h4 className="font-bold text-sm text-zinc-950 mb-2">{benefit.title}</h4>
                <p className="text-xs text-zinc-600 leading-relaxed">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* 3. FEATURES GRID (6 CARDS) */}
        <section className="my-20">
          <SectionHeader
            badge="Technical Capabilities"
            title="Comprehensive Feature Specifications"
            description="Deep dive into the architectural components built into every engagement."
            align="center"
          />

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feat, idx) => (
              <StaggerItem key={idx}>
                <Card variant="default" className="p-6 h-full hover:shadow-md transition-all">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <CardTitle className="text-base font-bold">{feat.title}</CardTitle>
                  </div>
                  <CardDescription className="text-xs text-zinc-600 leading-relaxed">
                    {feat.description}
                  </CardDescription>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* 4. WORKFLOW PROCESS */}
        <section className="my-20 bg-zinc-50 p-8 sm:p-12 rounded-3xl border border-zinc-200/80">
          <SectionHeader
            badge="Implementation Framework"
            title="How We Execute & Deliver"
            description="Our structured 4-phase agile process guarantees zero downtime and total transparency."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {service.process.map((step, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-2xs">
                <span className="text-2xl font-extrabold font-mono text-zinc-300 block mb-2">{step.step}</span>
                <h4 className="text-sm font-bold text-zinc-950 mb-2">{step.title}</h4>
                <p className="text-xs text-zinc-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. TECH STACK MATRIX */}
        <section className="my-16">
          <div className="p-8 rounded-3xl bg-white border border-zinc-200 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
            <div>
              <h4 className="text-lg font-bold text-zinc-950 mb-1">Production Technology Stack</h4>
              <p className="text-xs text-zinc-600">Battle-tested tools and frameworks used for this service.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {service.techStack.map((tech) => (
                <Badge key={tech} variant="dark" className="py-1.5 px-3 text-xs font-semibold">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* 6. FAQS */}
        <section className="my-20 max-w-3xl mx-auto">
          <SectionHeader
            badge="Service FAQs"
            title="Common Technical Questions"
            description="Clear answers regarding project intake, timelines, and technical integration."
            align="center"
          />

          <div className="space-y-4">
            {service.faqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl border border-zinc-200 bg-zinc-50/50">
                <h4 className="font-bold text-sm text-zinc-950 mb-2">{faq.q}</h4>
                <p className="text-xs text-zinc-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. RELATED SERVICES */}
        {relatedServices.length > 0 && (
          <section className="my-20">
            <h3 className="text-xl font-extrabold text-zinc-950 mb-6">Explore Related Services</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <Link key={rel.slug} href={`/services/${rel.slug}`}>
                  <Card variant="glass" className="p-6 h-full hover:translate-y-[-2px] transition-all">
                    <CardTitle className="text-base font-bold mb-2">{rel.title}</CardTitle>
                    <CardDescription className="text-xs text-zinc-600 leading-relaxed mb-4">
                      {rel.shortDescription}
                    </CardDescription>
                    <div className="flex items-center text-xs font-bold text-zinc-950">
                      <span>View Specifications</span>
                      <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 8. CTA BANNER */}
        <div className="mt-20 text-center max-w-4xl mx-auto p-10 sm:p-14 rounded-3xl bg-zinc-950 text-white shadow-2xl">
          <Badge variant="status" ping className="bg-emerald-950 text-emerald-300 border-emerald-800 mb-4">
            Available for Q3 / Q4 Intake
          </Badge>
          <h2 className="text-3xl font-extrabold mb-3">Ready to Deploy {service.title}?</h2>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto mb-8 leading-relaxed">
            Connect directly with a principal architect to review your technical specs and get a detailed proposal.
          </p>
          <Link href="/contact">
            <Button variant="glass" size="lg" className="bg-white text-zinc-950 hover:bg-zinc-100" rightIcon={<ArrowRight className="h-4 w-4" />}>
              Schedule Architecture Audit
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
