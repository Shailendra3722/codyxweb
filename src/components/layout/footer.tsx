"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Cpu, ArrowRight, ShieldCheck, Globe, Terminal, Share2 } from "lucide-react";

export function Footer() {
  const footerLinks = {
    services: [
      { name: "ERP Development", href: "/services/erp-development" },
      { name: "Web Applications", href: "/services/web-applications" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
      { name: "WordPress Development", href: "/services/wordpress-development" },
      { name: "AI Integration", href: "/services/ai-integration" },
      { name: "Custom Software", href: "/services/custom-software" },
    ],
    company: [
      { name: "About Us", href: "/about" },
      { name: "Engineering Culture", href: "/about" },
      { name: "Case Studies", href: "/portfolio" },
      { name: "Contact Us", href: "/contact" },
    ],
    resources: [
      { name: "System Architecture Docs", href: "#" },
      { name: "Tech Stack Matrix", href: "#" },
      { name: "Security Whitepaper", href: "#" },
      { name: "Open Source Tools", href: "#" },
    ],
    legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Security Overview", href: "#" },
      { name: "Compliance", href: "#" },
    ],
  };

  return (
    <footer className="bg-zinc-50 border-t border-zinc-200/80 pt-16 pb-12 text-zinc-600 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-zinc-200/70">
          {/* Brand Identity Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="h-8 w-8 rounded-xl bg-zinc-950 text-white flex items-center justify-center shadow-xs">
                <Cpu className="h-4 w-4 text-emerald-400 stroke-[2.2]" />
              </div>
              <span className="font-bold text-lg text-zinc-950 tracking-tight">
                {siteConfig.name}
              </span>
            </Link>

            <p className="text-sm text-zinc-600 leading-relaxed max-w-sm">
              Architecting mission-critical cloud systems, bespoke enterprise web applications, and artificial intelligence solutions for forward-thinking organizations globally.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              {/* Facebook */}
              <a
                href={siteConfig.links.facebook}
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-700 hover:text-blue-600 hover:border-blue-300 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
                aria-label="Facebook"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-700 hover:text-pink-600 hover:border-pink-300 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
                aria-label="Instagram"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* YouTube */}
              <a
                href={siteConfig.links.youtube}
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-700 hover:text-rose-600 hover:border-rose-300 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
                aria-label="YouTube"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-700 hover:text-sky-600 hover:border-sky-300 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
                aria-label="LinkedIn"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>

              {/* GitHub */}
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-700 hover:text-zinc-950 hover:border-zinc-400 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
                aria-label="GitHub"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>

              {/* Twitter */}
              <a
                href={siteConfig.links.twitter}
                target="_blank"
                rel="noreferrer"
                className="h-9 w-9 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-700 hover:text-zinc-950 hover:border-zinc-400 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
                aria-label="Twitter"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>

            {/* Operational Status Pill */}
            <div className="pt-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50/80 border border-emerald-200/80 text-emerald-900 text-xs font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>All Infrastructure Operational (99.99%)</span>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-xs font-semibold text-zinc-950 uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-zinc-600 hover:text-zinc-950 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-xs font-semibold text-zinc-950 uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.company.map((item) => (
                <li key={item.name} className="flex items-center gap-2">
                  <Link
                    href={item.href}
                    className="text-zinc-600 hover:text-zinc-950 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Compliance Column */}
          <div>
            <h4 className="text-xs font-semibold text-zinc-950 uppercase tracking-wider mb-4">
              Legal & Trust
            </h4>
            <ul className="space-y-2.5 text-sm">
              {footerLinks.legal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-zinc-600 hover:text-zinc-950 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 p-3 rounded-xl bg-white border border-zinc-200/80 text-xs text-zinc-600 space-y-1">
              <div className="flex items-center gap-1.5 text-zinc-900 font-medium">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                <span>SOC 2 Type II Certified</span>
              </div>
              <p className="text-[11px] text-zinc-600">Enterprise security & zero-trust compliance guaranteed.</p>
            </div>
          </div>
        </div>

        {/* Bottom copyright & attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Dehi• 110096 • India</span>
            <span className="hidden sm:inline">•</span>
            <span className="font-mono">v1.0.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
