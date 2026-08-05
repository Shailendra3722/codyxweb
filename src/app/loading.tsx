import React from "react";
import { Container } from "@/components/ui/container";

export default function GlobalLoading() {
  return (
    <div className="min-h-screen py-20 bg-white">
      <Container>
        <div className="max-w-3xl mx-auto space-y-6 text-center animate-pulse">
          <div className="h-6 w-32 bg-zinc-200 rounded-full mx-auto" />
          <div className="h-12 w-3/4 bg-zinc-200 rounded-2xl mx-auto" />
          <div className="h-4 w-1/2 bg-zinc-150 rounded-lg mx-auto" />
          <div className="h-12 w-48 bg-zinc-900/10 rounded-full mx-auto mt-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 bg-zinc-100 rounded-3xl p-6 border border-zinc-200/80 space-y-4">
              <div className="h-10 w-10 bg-zinc-200 rounded-xl" />
              <div className="h-6 w-3/4 bg-zinc-200 rounded-lg" />
              <div className="h-16 w-full bg-zinc-150 rounded-lg" />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
