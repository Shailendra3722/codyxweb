"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, CheckCircle2, ArrowRight } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <section className="py-16 md:py-24 bg-white border-t border-zinc-200/80">
      <Container>
        <div className="max-w-4xl mx-auto rounded-3xl bg-zinc-950 text-white p-8 sm:p-12 relative overflow-hidden shadow-xl border border-zinc-800">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-zinc-800/40 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <Badge variant="status" ping className="bg-emerald-950 text-emerald-300 border-emerald-800">
                Monthly Engineering Dispatch
              </Badge>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Architectural Insights in Your Inbox
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Join 5,000+ senior cloud engineers and CTOs receiving our monthly teardowns on Next.js 15, RAG pipelines, and cloud cost optimization. Zero spam.
              </p>
            </div>

            <div className="lg:col-span-5">
              {subscribed ? (
                <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-800 flex items-center gap-3 text-emerald-300">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                  <div className="text-xs">
                    <span className="font-bold text-white block">Subscribed Successfully!</span>
                    <span>Check your inbox for our latest Cloud Whitepaper.</span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="cto@company.com"
                    className="flex-1 text-xs px-4 py-3 rounded-full border border-zinc-700 bg-zinc-900 text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 placeholder:text-zinc-500"
                  />
                  <Button
                    variant="glass"
                    size="md"
                    type="submit"
                    className="bg-white text-zinc-950 hover:bg-zinc-100 shrink-0"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Subscribe
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
