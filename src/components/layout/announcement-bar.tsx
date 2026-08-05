"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, X } from "lucide-react";
import Link from "next/link";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="bg-zinc-950 text-white text-xs py-2 px-4 relative border-b border-zinc-800 z-40"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex-1 flex items-center justify-center gap-2 text-center overflow-hidden">
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-zinc-800 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              <Sparkles className="h-3 w-3" /> New Release
            </span>
            <span className="text-zinc-300 font-medium truncate">
              Enterprise Cloud Native RAG Architecture 2.0 is now live.
            </span>
            <a
              href="#capabilities"
              className="inline-flex items-center gap-1 font-semibold text-white underline underline-offset-2 hover:text-emerald-400 transition-colors shrink-0"
            >
              <span>Explore Whitepaper</span>
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>

          <button
            onClick={() => setVisible(false)}
            className="text-zinc-400 hover:text-white p-1 rounded-md hover:bg-zinc-800 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white shrink-0"
            aria-label="Dismiss announcement"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
