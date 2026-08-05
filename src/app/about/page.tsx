import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedReveal, StaggerGroup, StaggerItem } from "@/components/ui/animated-reveal";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import {
  ShieldCheck,
  Cpu,
  Zap,
  Users,
  Target,
  Award,
  Globe,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about web Technologies' engineering culture, leadership team, core values, and mission to architect resilient IT systems.",
};

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Shailendra Singh",
      role: "Frontend Developer",
      bio: "Specializing in high-performance Next.js 15 web applications, responsive component design systems, and dynamic UI engineering.",
      avatarBg: "from-sky-500 to-indigo-600",
      initials: "SS",
      linkedin: "https://www.linkedin.com/in/shailendrasingh225",
    },
    {
      name: "Dheeraj Singh",
      role: "ERP Management & Data Analytics",
      bio: "Specializing in enterprise ERP system architecture, data analytics pipelines, operational automation, and business intelligence telemetry.",
      avatarBg: "from-emerald-500 to-teal-700",
      initials: "DS",
      linkedin: "https://www.linkedin.com/in/dheeraj-singh-738b77416",
    },
    {
      name: "Vikas Tiwari",
      role: "Accountant & Editor",
      bio: "Managing financial accounting, digital asset editing, media curation, corporate compliance, and content operations.",
      avatarBg: "from-amber-500 to-orange-600",
      initials: "VT",
      linkedin: "#",
    },
  ];

  const coreValues = [
    {
      title: "Technical Excellence Without Compromise",
      description:
        "We don't take shortcuts. Every line of code is strictly typed, covered by automated integration tests, and reviewed by senior engineers.",
      icon: <Award className="h-6 w-6 text-zinc-950" />,
    },
    {
      title: "Radical Engineering Transparency",
      description:
        "Direct access to your dedicated engineering pod. Real-time telemetry, open architecture decision records (ADRs), and honest velocity metrics.",
      icon: <Users className="h-6 w-6 text-zinc-950" />,
    },
    {
      title: "Zero-Trust Security Standard",
      description:
        "Security is embedded into the initial blueprint—never patched on later. Built for SOC2 Type II compliance, encryption at rest, and IAM RBAC.",
      icon: <ShieldCheck className="h-6 w-6 text-zinc-950" />,
    },
    {
      title: "Long-Term Scalability First",
      description:
        "We build digital infrastructure designed to withstand 10x traffic spikes without requiring expensive architectural rewrites.",
      icon: <Target className="h-6 w-6 text-zinc-950" />,
    },
  ];

  const milestones = [
    {
      year: "2024",
      title: "CodyxWeb Established",
      description: "Founded with a mission to deliver modern web applications, ERP management tools, and custom software architecture.",
    },
    {
      year: "2025",
      title: "Digital & E-Commerce Scale",
      description: "Successfully delivered live platforms including tiffin-seva.com and rvvisualcraft.shop digital asset storefronts.",
    },
    {
      year: "2026",
      title: "AI Integration & Expansion",
      description: "Pioneered CodyxWeb AI assistant, enterprise ERP solutions, and full-stack software development for growing businesses.",
    },
  ];

  return (
    <div className="relative overflow-hidden bg-white text-zinc-950 pb-20">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      {/* Header Container */}
      <Container className="pt-8 md:pt-12">
        <Breadcrumb items={[{ label: "About Us" }]} className="mb-8" />

        <AnimatedReveal direction="up">
          <SectionHeader
            badge="Engineering Culture & Mission"
            title="Building Mission-Critical Software for the Modern Web"
            description="CodyxWeb is a senior engineering consultancy and cloud systems partner dedicated to eliminating technical debt and accelerating enterprise digital transformation."
            align="center"
          />
        </AnimatedReveal>

        {/* Hero Mission Card */}
        <AnimatedReveal direction="up" delay={0.2} className="mb-20">
          <div className="bg-zinc-950 text-white rounded-3xl p-8 sm:p-12 md:p-16 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 -mt-16 -mr-16 w-96 h-96 bg-zinc-800/40 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-4">
              <Badge variant="status" ping className="bg-emerald-950 text-emerald-300 border-emerald-800">
                Our Engineering Mission
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                We measure success in system reliability, zero vulnerabilities, and clean architecture.
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                CodyxWeb brings together specialized engineering talent across full-stack web applications, ERP management systems, UI/UX design, and artificial intelligence. We partner with teams who demand technical quality and clear execution.
              </p>
            </div>
          </div>
        </AnimatedReveal>

        {/* Core Principles */}
        <section className="mb-24">
          <SectionHeader
            badge="Our Foundation"
            title="Core Engineering Principles"
            description="The rules that govern every architecture decision, code review, and deployment pipeline at web."
            align="center"
          />

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {coreValues.map((val, idx) => (
              <StaggerItem key={idx}>
                <Card variant="glass" className="h-full">
                  <div className="h-12 w-12 rounded-2xl bg-zinc-100 border border-zinc-200 flex items-center justify-center mb-4">
                    {val.icon}
                  </div>
                  <CardTitle className="text-lg font-bold mb-2">{val.title}</CardTitle>
                  <CardDescription className="text-sm text-zinc-600 leading-relaxed">
                    {val.description}
                  </CardDescription>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* Leadership Team */}
        <section className="mb-24">
          <SectionHeader
            badge="Leadership Team"
            title="Guided by Veteran Software Architects"
            description="Our leaders remain hands-on in code reviews, technical strategy, and client advisory."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembers.map((member, idx) => (
              <Card key={idx} variant="default" className="text-center flex flex-col items-center p-6">
                <div
                  className={`h-20 w-20 rounded-full bg-gradient-to-tr ${member.avatarBg} text-white flex items-center justify-center font-bold text-xl mb-4 shadow-md ring-4 ring-zinc-50`}
                >
                  {member.initials}
                </div>
                <h3 className="font-bold text-base text-zinc-950">{member.name}</h3>
                <p className="text-xs text-emerald-700 font-semibold mt-0.5 mb-3">{member.role}</p>
                <p className="text-xs text-zinc-600 leading-relaxed mb-4">{member.bio}</p>
                <div className="mt-auto pt-3 border-t border-zinc-100 w-full flex justify-center">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-zinc-600 hover:text-zinc-950 flex items-center gap-1 transition-colors"
                  >
                    <span>LinkedIn Profile</span>
                    <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Milestones Timeline */}
        <section className="mb-24 bg-zinc-50 p-8 sm:p-12 rounded-3xl border border-zinc-200/80">
          <SectionHeader
            badge="Company Growth"
            title="Key Milestones & Journey"
            description="From our first cloud architecture deployment to serving global enterprise platforms."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {milestones.map((ms, idx) => (
              <div key={idx} className="relative p-6 rounded-2xl bg-white border border-zinc-200 shadow-2xs">
                <span className="text-2xl font-bold font-mono text-zinc-950 block mb-1">{ms.year}</span>
                <h4 className="text-sm font-bold text-zinc-900 mb-2">{ms.title}</h4>
                <p className="text-xs text-zinc-600 leading-relaxed">{ms.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Callout */}
        <AnimatedReveal direction="up">
          <div className="text-center max-w-2xl mx-auto py-12 px-6 rounded-3xl bg-zinc-950 text-white">
            <h3 className="text-2xl sm:text-3xl font-bold mb-3">
              Partner With CodyxWeb for Your Next Enterprise Project
            </h3>
            <p className="text-sm text-zinc-400 mb-6">
              Our engineering leadership is available for technical audits, architecture roadmap planning, and team scaling.
            </p>
            <Link href="/contact">
              <Button variant="glass" size="lg" className="bg-white text-zinc-950 hover:bg-zinc-100">
                Contact Engineering Team
              </Button>
            </Link>
          </div>
        </AnimatedReveal>
      </Container>
    </div>
  );
}
