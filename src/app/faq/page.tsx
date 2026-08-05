"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<string | null>("intake-0");

  const categories = [
    {
      id: "intake",
      name: "Project Intake & Onboarding",
      faqs: [
        {
          q: "How fast can CodyxWeb assemble a dedicated engineering team?",
          a: "Depending on your project scope, we can assemble a dedicated pod of senior software architects within 5 to 10 business days."
        },
        {
          q: "Do you sign Mutual Non-Disclosure Agreements (NDAs)?",
          a: "Yes. We execute standard enterprise NDAs prior to any initial technical architecture review or code audit."
        }
      ]
    },
    {
      id: "security",
      name: "Security & SOC2 Compliance",
      faqs: [
        {
          q: "How do you ensure enterprise data privacy and security?",
          a: "Every project strictly adheres to SOC2 Type II controls, end-to-end encryption at rest and in transit, and least-privilege IAM policies."
        },
        {
          q: "Who retains ownership of the source code?",
          a: "You retain 100% full intellectual property rights to all source code, architecture blueprints, and documentation."
        }
      ]
    },
    {
      id: "pricing",
      name: "Pricing & Retainer Models",
      faqs: [
        {
          q: "What pricing models do you offer?",
          a: "We offer fixed-scope milestone deliverables for defined platforms, as well as monthly engineering pod retainers."
        },
        {
          q: "Are there any hidden cloud or software licensing fees?",
          a: "No. All pricing is fully transparent with zero hidden per-seat licensing fees."
        }
      ]
    }
  ];

  return (
    <div className="relative overflow-hidden bg-white text-zinc-950 pb-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <Container className="pt-8 md:pt-12">
        <Breadcrumb items={[{ label: "Frequently Asked Questions" }]} className="mb-8" />

        <SectionHeader
          badge="Knowledge Repository"
          title="Frequently Asked Questions"
          description="Everything you need to know about partnering with CodyxWeb for enterprise IT engineering, security compliance, and cloud migrations."
          align="center"
        />

        <div className="max-w-4xl mx-auto space-y-12">
          {categories.map((cat) => (
            <div key={cat.id}>
              <h3 className="text-lg font-bold text-zinc-950 mb-4 pb-2 border-b border-zinc-200 flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-emerald-600" /> {cat.name}
              </h3>

              <div className="space-y-4">
                {cat.faqs.map((faq, idx) => {
                  const key = `${cat.id}-${idx}`;
                  const isOpen = openIndex === key;
                  return (
                    <div key={key} className="rounded-2xl border border-zinc-200 bg-white overflow-hidden shadow-2xs">
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : key)}
                        className="w-full text-left p-5 flex items-center justify-between font-bold text-sm text-zinc-950 hover:bg-zinc-50 transition-colors"
                      >
                        <span className="pr-4">{faq.q}</span>
                        <ChevronDown className={`h-4 w-4 text-zinc-400 shrink-0 transition-transform ${isOpen ? "rotate-180 text-zinc-950" : ""}`} />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-xs text-zinc-600 leading-relaxed border-t border-zinc-100">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
