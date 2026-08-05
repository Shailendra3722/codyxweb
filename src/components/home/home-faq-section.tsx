"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { ChevronDown, HelpCircle } from "lucide-react";

export function HomeFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-32 bg-zinc-50 border-t border-zinc-200/80">
      <Container>
        <SectionHeader
          badge="Clear Answers"
          title="Frequently Asked Questions"
          description="Everything you need to know about partnering with CodyxWeb for enterprise IT engineering."
          align="center"
        />

        <div className="max-w-3xl mx-auto space-y-4">
          {siteConfig.homeFaqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-zinc-200 bg-white overflow-hidden shadow-2xs hover:border-zinc-300 transition-colors"
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full text-left p-5 sm:p-6 flex items-center justify-between font-bold text-sm sm:text-base text-zinc-950 hover:text-zinc-800"
              >
                <span className="pr-4">{faq.q}</span>
                <ChevronDown
                  className={`h-5 w-5 text-zinc-400 shrink-0 transition-transform ${openIdx === idx ? "rotate-180 text-zinc-950" : ""
                    }`}
                />
              </button>
              {openIdx === idx && (
                <div className="px-5 pb-6 sm:px-6 pt-1 text-xs sm:text-sm text-zinc-600 leading-relaxed border-t border-zinc-100">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
