"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Menu, X, ArrowUpRight, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-zinc-200/80 py-3.5 shadow-xs"
          : "bg-white/60 backdrop-blur-sm border-b border-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand (Orbit Inspired) */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 rounded-lg p-1"
          >
            <div className="h-8 w-8 rounded-xl bg-zinc-950 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform duration-200">
              <Cpu className="h-4.5 w-4.5 text-emerald-400 stroke-[2.2]" />
            </div>
            <span className="font-extrabold text-xl text-zinc-950 tracking-tight leading-none group-hover:text-zinc-800 transition-colors">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-6"
          >
            {siteConfig.nav.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="text-sm font-medium text-zinc-600 hover:text-zinc-950 transition-colors relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 flex items-center gap-1.5"
              >
                {item.title}
                {item.badge && (
                  <span className="text-[9px] font-bold px-1.5 py-0.2 bg-zinc-950 text-white rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          {/* Right Action CTA Group */}
          <div className="hidden lg:flex items-center gap-4">
            <Button
              variant="primary"
              size="sm"
              className="font-semibold px-5 shadow-sm hover:shadow-md"
              rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
              onClick={() => {
                const el = document.getElementById("contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Start Project
            </Button>
          </div>

          {/* Mobile Navigation Toggle Button */}
          <div className="flex md:hidden items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5 text-zinc-900" />
              ) : (
                <Menu className="h-5 w-5 text-zinc-900" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden border-b border-zinc-200 bg-white/95 backdrop-blur-2xl overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              <div className="mb-2">
                <Badge variant="status" ping>
                  Available for new projects
                </Badge>
              </div>
              <div className="flex flex-col space-y-1">
                {siteConfig.nav.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-800 hover:bg-zinc-100 transition-colors"
                  >
                    <span>{item.title}</span>
                    {item.badge && (
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-zinc-900 text-white rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
              <div className="pt-4 border-t border-zinc-100 flex flex-col gap-2">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full justify-center"
                  rightIcon={<ArrowUpRight className="h-4 w-4" />}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    const el = document.getElementById("contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
