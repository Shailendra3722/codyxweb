import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { solutionsData } from "@/config/solutions-data";
import { ArrowUpRight, ArrowRight, Activity, GraduationCap, Building2, Factory, ShoppingBag, Rocket, Building } from "lucide-react";

export const metadata: Metadata = {
  title: "Industry Solutions & Vertical Engineering",
  description: "Explore web Technologies' tailored industry solution architectures for Healthcare, Education, Real Estate, Manufacturing, Retail, Startups, and Enterprise.",
};

export default function SolutionsIndexPage() {
  const solutionsList = Object.values(solutionsData);

  const getSolutionIcon = (slug: string) => {
    switch (slug) {
      case "healthcare":
        return <Activity className="h-6 w-6 text-zinc-950" />;
      case "education":
        return <GraduationCap className="h-6 w-6 text-zinc-950" />;
      case "real-estate":
        return <Building2 className="h-6 w-6 text-zinc-950" />;
      case "manufacturing":
        return <Factory className="h-6 w-6 text-zinc-950" />;
      case "retail":
        return <ShoppingBag className="h-6 w-6 text-zinc-950" />;
      case "startups":
        return <Rocket className="h-6 w-6 text-zinc-950" />;
      case "enterprise":
        return <Building className="h-6 w-6 text-zinc-950" />;
      default:
        return <Building className="h-6 w-6 text-zinc-950" />;
    }
  };

  return (
    <div className="relative overflow-hidden bg-white text-zinc-950 pb-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <Container className="pt-8 md:pt-12">
        <Breadcrumb items={[{ label: "Solutions" }]} className="mb-8" />

        <SectionHeader
          badge="Industry Specialization"
          title="Engineered Solutions for Complex Industries"
          description="Tailored software architecture, compliance frameworks, and cloud engineering designed specifically for your industry's operational challenges."
          align="center"
        />

        {/* 7 Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12">
          {solutionsList.map((sol) => (
            <Link key={sol.slug} href={`/solutions/${sol.slug}`} className="group">
              <Card variant="glass" className="h-full flex flex-col justify-between p-6 sm:p-8 group-hover:translate-y-[-2px] transition-all">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="h-12 w-12 rounded-2xl bg-zinc-100 border border-zinc-200 flex items-center justify-center shadow-2xs group-hover:bg-zinc-950 group-hover:text-white transition-colors">
                      {getSolutionIcon(sol.slug)}
                    </div>
                    <Badge variant="accent" className="text-[10px]">
                      {sol.heroBadge}
                    </Badge>
                  </div>

                  <CardTitle className="text-xl font-bold mb-3 group-hover:text-zinc-800 transition-colors">
                    {sol.title}
                  </CardTitle>

                  <CardDescription className="text-xs text-zinc-600 leading-relaxed mb-6">
                    {sol.heroDescription}
                  </CardDescription>
                </div>

                <div>
                  {/* Top Outcome Stat */}
                  <div className="p-3 rounded-xl bg-zinc-100/90 border border-zinc-200/80 mb-6 flex items-center justify-between text-xs">
                    <span className="font-extrabold text-zinc-950 font-mono">{sol.outcomes[0]?.metric}</span>
                    <span className="text-[11px] text-zinc-600 font-medium">{sol.outcomes[0]?.label}</span>
                  </div>

                  <div className="pt-4 border-t border-zinc-100 flex items-center justify-between text-xs font-bold text-zinc-950 group-hover:text-zinc-700 transition-colors">
                    <span>Read Solution Blueprint</span>
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center max-w-2xl mx-auto p-10 rounded-3xl bg-zinc-950 text-white shadow-xl">
          <h3 className="text-2xl font-bold mb-2">Need an Industry-Specific Architecture Audit?</h3>
          <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
            Our domain principal architects can assess your current software setup and compliance requirements.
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
