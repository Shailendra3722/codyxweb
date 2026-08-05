"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { docsCategories } from "@/config/resources-data";
import { BookOpen, Search, Terminal, Code2, ChevronRight, FileText } from "lucide-react";

export default function DocsPage() {
  const [activeSnippet, setActiveSnippet] = useState<"terraform" | "rag" | "nextjs">("terraform");

  const snippets = {
    terraform: `module "ecs_cluster" {
  source       = "git::https://github.com/codyxweb/terraform-aws-ecs-multi-az"
  cluster_name = "codyxweb-prod-ecs"
  environment  = "production"
  vpc_id       = module.vpc.vpc_id
  subnets      = module.vpc.private_subnets
  
  enable_container_insights = true
  auto_scaling_min_capacity = 4
  auto_scaling_max_capacity = 64
}`,
    rag: `import { CodyxWebVectorSearch } from "@codyxweb/ai-rag";

const ragClient = new CodyxWebVectorSearch({
  apiKey: process.env.CODYXWEB_AI_KEY,
  vectorDB: "pinecone",
  encryption: "HIPAA-BAA-AES256"
});

const result = await ragClient.query({
  prompt: "Find patient trials matching cardiac telemetry metrics",
  topK: 5
});`,
    nextjs: `// Next.js 15 App Router Server Component
import { getServiceDetails } from "@/lib/api";

export default async function ServicePage({ params }: { params: { slug: string } }) {
  const data = await getServiceDetails(params.slug);
  return <ServiceDetailView data={data} />;
}`
  };

  return (
    <div className="relative overflow-hidden bg-white text-zinc-950 pb-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <Container className="pt-8 md:pt-12">
        <Breadcrumb items={[{ label: "Documentation" }]} className="mb-8" />

        <SectionHeader
          badge="Developer Hub"
          title="Architecture Specs & Documentation"
          description="Technical documentation, Terraform IaC blueprints, and API reference guides maintained by web principal architects."
          align="center"
        />

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {docsCategories.map((cat, idx) => (
            <Card key={idx} variant="glass" className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="h-5 w-5 text-zinc-950" />
                <h4 className="font-bold text-sm text-zinc-950">{cat.title}</h4>
              </div>
              <ul className="space-y-2 text-xs">
                {cat.items.map((item, itemIdx) => (
                  <li key={itemIdx}>
                    <a href={item.href} className="text-zinc-600 hover:text-zinc-950 transition-colors flex items-center gap-1.5">
                      <ChevronRight className="h-3 w-3 text-zinc-400" />
                      <span>{item.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Interactive Code Viewer */}
        <section className="bg-zinc-950 text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-zinc-800">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <Terminal className="h-5 w-5 text-emerald-400" />
              <span className="font-mono text-sm font-bold text-white">Interactive Production Snippets</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setActiveSnippet("terraform")}
                className={`px-3 py-1 rounded-full text-xs font-mono font-semibold transition-all ${activeSnippet === "terraform" ? "bg-emerald-950 text-emerald-400 border border-emerald-800" : "bg-zinc-900 text-zinc-400"
                  }`}
              >
                Terraform
              </button>
              <button
                onClick={() => setActiveSnippet("rag")}
                className={`px-3 py-1 rounded-full text-xs font-mono font-semibold transition-all ${activeSnippet === "rag" ? "bg-emerald-950 text-emerald-400 border border-emerald-800" : "bg-zinc-900 text-zinc-400"
                  }`}
              >
                Python RAG AI
              </button>
              <button
                onClick={() => setActiveSnippet("nextjs")}
                className={`px-3 py-1 rounded-full text-xs font-mono font-semibold transition-all ${activeSnippet === "nextjs" ? "bg-emerald-950 text-emerald-400 border border-emerald-800" : "bg-zinc-900 text-zinc-400"
                  }`}
              >
                Next.js 15
              </button>
            </div>
          </div>

          <pre className="font-mono text-xs sm:text-sm text-zinc-300 overflow-x-auto bg-zinc-900/90 p-5 rounded-2xl border border-zinc-800 leading-relaxed">
            <code>{snippets[activeSnippet]}</code>
          </pre>
        </section>
      </Container>
    </div>
  );
}
