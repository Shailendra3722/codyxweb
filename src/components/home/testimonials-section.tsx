"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Card } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-32 bg-zinc-50 border-t border-zinc-200/80">
      <Container>
        <SectionHeader
          badge="Enterprise Client Trust"
          title="What Engineering Leaders Say About web"
          description="Hear directly from CTOs and VPs of Engineering who transformed their systems with our engineering pods."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.testimonials.map((t, idx) => (
            <Card key={idx} variant="glass" className="h-full flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <Quote className="h-8 w-8 text-zinc-300 mb-3" />

                <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed font-normal italic mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-zinc-950">{t.author}</h4>
                  <span className="text-[11px] text-zinc-600 font-medium">{t.role}</span>
                </div>
                <span className="text-xs font-extrabold text-zinc-900 bg-zinc-100 px-2.5 py-1 rounded-full border border-zinc-200">
                  {t.company}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
