import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { servicesData } from "@/config/services-data";
import { ArrowUpRight, ArrowRight, Code2, Cloud, Cpu, ShieldCheck, Layout, RefreshCw, Terminal, Layers, Database, Smartphone, Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: "Enterprise IT Services & Engineering Capabilities",
  description: "Explore CodyxWeb's 11 dedicated software engineering services: ERP, Web Apps, Mobile Apps, Cloud & DevOps, AI Integration, Security, and Custom Software.",
};

export default function ServicesIndexPage() {
  const servicesList = Object.values(servicesData);

  const getServiceIcon = (slug: string) => {
    switch (slug) {
      case "erp-development":
        return <Layers className="h-6 w-6 text-zinc-950" />;
      case "web-applications":
        return <Code2 className="h-6 w-6 text-zinc-950" />;
      case "mobile-apps":
        return <Smartphone className="h-6 w-6 text-zinc-950" />;
      case "wordpress-development":
        return <Code2 className="h-6 w-6 text-zinc-950" />;
      case "website-maintenance":
        return <Wrench className="h-6 w-6 text-zinc-950" />;
      case "ui-ux-design":
        return <Layout className="h-6 w-6 text-zinc-950" />;
      case "ai-integration":
        return <Cpu className="h-6 w-6 text-zinc-950" />;
      case "crm-development":
        return <Database className="h-6 w-6 text-zinc-950" />;
      case "api-development":
        return <Terminal className="h-6 w-6 text-zinc-950" />;
      case "cloud-devops":
        return <Cloud className="h-6 w-6 text-zinc-950" />;
      case "custom-software":
        return <RefreshCw className="h-6 w-6 text-zinc-950" />;
      default:
        return <Code2 className="h-6 w-6 text-zinc-950" />;
    }
  };

  return (
    <div className="relative overflow-hidden bg-white text-zinc-950 pb-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <Container className="pt-8 md:pt-12">
        <Breadcrumb items={[{ label: "Services" }]} className="mb-8" />

        <SectionHeader
          badge="Complete Service Offerings"
          title="Enterprise IT Services & Software Engineering"
          description="From custom cloud ERPs and Next.js 15 web applications to AI RAG pipelines and 24/7 SLA maintenance, we engineer platforms that scale."
          align="center"
        />

        {/* 11 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12">
          {servicesList.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className="group">
              <Card variant="glass" className="h-full flex flex-col justify-between p-6 sm:p-8 group-hover:translate-y-[-2px] transition-all">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="h-12 w-12 rounded-2xl bg-zinc-100 border border-zinc-200 flex items-center justify-center shadow-2xs group-hover:bg-zinc-950 group-hover:text-white transition-colors">
                      {getServiceIcon(service.slug)}
                    </div>
                    <Badge variant="accent" className="text-[10px]">
                      {service.heroBadge}
                    </Badge>
                  </div>

                  <CardTitle className="text-xl font-bold mb-3 group-hover:text-zinc-800 transition-colors">
                    {service.title}
                  </CardTitle>

                  <CardDescription className="text-xs text-zinc-600 leading-relaxed mb-6">
                    {service.shortDescription}
                  </CardDescription>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1 mb-6">
                    {service.techStack.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="default" className="text-[10px]">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-zinc-100 flex items-center justify-between text-xs font-bold text-zinc-950 group-hover:text-zinc-700 transition-colors">
                    <span>Explore Service Specs</span>
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Bottom Contact Trigger */}
        <div className="mt-20 text-center max-w-2xl mx-auto p-10 rounded-3xl bg-zinc-950 text-white shadow-xl">
          <h3 className="text-2xl font-bold mb-2">Need a Custom Engineering Solution?</h3>
          <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
            Our principal architects can scope your project requirements, estimate timeline velocity, and prepare a custom proposal.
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
