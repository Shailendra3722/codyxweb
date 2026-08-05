"use client";

import React from "react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowRight, MapPin, Briefcase, Zap } from "lucide-react";

export default function CareersPage() {
  const jobPositions = [
    {
      title: "Principal Cloud Solutions Architect",
      department: "Engineering",
      location: "Remote / San Francisco",
      type: "Full-time",
      description: "Lead enterprise cloud modernization projects across AWS and Kubernetes platforms.",
    },
    {
      title: "Senior Full Stack Engineer (Next.js & TypeScript)",
      department: "Product Development",
      location: "Remote",
      type: "Full-time",
      description: "Build high-performance web interfaces and design system infrastructure.",
    },
    {
      title: "Site Reliability & DevSecOps Engineer",
      department: "Infrastructure",
      location: "Remote / London",
      type: "Full-time",
      description: "Enforce zero-downtime deployment pipelines, SOC2 compliance, and global observability.",
    },
  ];

  return (
    <div className="py-16 md:py-24 bg-white text-zinc-950">
      <Container>
        <SectionHeader
          badge="Careers at CodyxWeb"
          title="Join Our High-Velocity Engineering Team"
          description="We are building the next generation of enterprise software tools. Work alongside world-class architects on high-impact cloud systems."
          align="center"
        />

        <div className="mt-12 max-w-4xl mx-auto space-y-6">
          {jobPositions.map((job, idx) => (
            <Card key={idx} variant="glass" className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="accent">{job.department}</Badge>
                  <Badge variant="outline">{job.type}</Badge>
                </div>
                <CardTitle className="text-xl font-bold">{job.title}</CardTitle>
                <CardDescription className="text-sm text-zinc-600 mt-1">{job.description}</CardDescription>
                <div className="flex items-center gap-4 mt-3 text-xs text-zinc-500 font-medium">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-zinc-400" />
                    {job.location}
                  </span>
                </div>
              </div>

              <Link href="/contact" className="shrink-0">
                <Button variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Apply Now
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
