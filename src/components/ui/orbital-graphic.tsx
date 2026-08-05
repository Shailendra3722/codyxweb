"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cloud, Cpu, Code2, ShieldCheck, Database, Server, Sparkles } from "lucide-react";

export function OrbitalGraphic() {
  // Pure Icon Nodes positioned along the Milky Way Galactic Spiral Arms
  const nodeItems = [
    {
      id: "cloud",
      icon: <Cloud className="h-5 w-5 text-sky-500 stroke-[2.2]" />,
      bgColor: "bg-white/95 border-sky-200/90 shadow-lg shadow-sky-500/10 hover:border-sky-400",
      positionClass: "top-[8%] left-[20%]",
      animationDelay: 0,
      orbitIndex: 1,
    },
    {
      id: "nextjs",
      icon: <Code2 className="h-5 w-5 text-zinc-950 stroke-[2.2]" />,
      bgColor: "bg-white/95 border-zinc-300 shadow-lg shadow-zinc-950/10 hover:border-zinc-900",
      positionClass: "top-[14%] right-[14%]",
      animationDelay: 0.8,
      orbitIndex: 2,
    },
    {
      id: "ai",
      icon: <Cpu className="h-5 w-5 text-emerald-600 stroke-[2.2]" />,
      bgColor: "bg-white/95 border-emerald-200/90 shadow-lg shadow-emerald-500/10 hover:border-emerald-500",
      positionClass: "bottom-[34%] left-[8%]",
      animationDelay: 1.6,
      orbitIndex: 1,
    },
    {
      id: "k8s",
      icon: <Server className="h-5 w-5 text-blue-600 stroke-[2.2]" />,
      bgColor: "bg-white/95 border-blue-200/90 shadow-lg shadow-blue-500/10 hover:border-blue-500",
      positionClass: "bottom-[18%] right-[12%]",
      animationDelay: 2.4,
      orbitIndex: 2,
    },
    {
      id: "security",
      icon: <ShieldCheck className="h-5 w-5 text-amber-500 stroke-[2.2]" />,
      bgColor: "bg-white/95 border-amber-200/90 shadow-lg shadow-amber-500/10 hover:border-amber-400",
      positionClass: "bottom-[6%] left-[30%]",
      animationDelay: 3.2,
      orbitIndex: 3,
    },
    {
      id: "db",
      icon: <Database className="h-5 w-5 text-indigo-500 stroke-[2.2]" />,
      bgColor: "bg-white/95 border-indigo-200/90 shadow-lg shadow-indigo-500/10 hover:border-indigo-400",
      positionClass: "top-[38%] right-[8%]",
      animationDelay: 4.0,
      orbitIndex: 3,
    },
  ];

  return (
    <div className="relative w-full aspect-square max-w-[540px] mx-auto flex items-center justify-center select-none pointer-events-auto">
      {/* Background Soft Neon Galactic Nucleus Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-sky-400/20 via-indigo-500/15 to-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Technical Milky Way Spiral Galaxy SVG */}
      <svg
        className="absolute inset-0 w-full h-full text-sky-400/70 pointer-events-none overflow-visible"
        viewBox="0 0 500 500"
        fill="none"
      >
        {/* Spiral Arm 1 - Primary Outer Galactic Arm */}
        <motion.path
          d="M 250 250 C 310 190, 410 200, 440 280 C 470 370, 370 450, 260 460 C 140 470, 50 370, 60 230 C 70 90, 210 30, 350 40"
          stroke="url(#milkyway-cyan-grad)"
          strokeWidth="2.25"
          strokeDasharray="8 6"
          fill="none"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "250px 250px" }}
        />

        {/* Spiral Arm 2 - Secondary Counter Galactic Arm */}
        <motion.path
          d="M 250 250 C 190 310, 90 300, 60 220 C 30 130, 130 50, 240 40 C 360 30, 450 130, 440 270 C 430 410, 290 470, 150 460"
          stroke="url(#milkyway-indigo-grad)"
          strokeWidth="1.75"
          strokeDasharray="4 8"
          fill="none"
          initial={{ rotate: 0 }}
          animate={{ rotate: -360 }}
          transition={{ duration: 85, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "250px 250px" }}
        />

        {/* Inner Galactic Core Ring */}
        <ellipse
          cx="250"
          cy="250"
          rx="120"
          ry="60"
          stroke="rgba(56, 189, 248, 0.5)"
          strokeWidth="1.5"
          transform="rotate(-20 250 250)"
        />

        {/* Constellation Particle Dust along the Milky Way */}
        {[
          { cx: 380, cy: 180, r: 2, opacity: 0.8 },
          { cx: 430, cy: 260, r: 2.5, opacity: 0.9 },
          { cx: 340, cy: 420, r: 2, opacity: 0.7 },
          { cx: 160, cy: 420, r: 2.5, opacity: 0.8 },
          { cx: 90, cy: 260, r: 2, opacity: 0.9 },
          { cx: 130, cy: 120, r: 2.5, opacity: 0.75 },
          { cx: 290, cy: 70, r: 2, opacity: 0.85 },
          { cx: 400, cy: 110, r: 3, opacity: 0.95 },
        ].map((pt, i) => (
          <circle
            key={i}
            cx={pt.cx}
            cy={pt.cy}
            r={pt.r}
            className="fill-sky-400"
            opacity={pt.opacity}
          />
        ))}

        {/* Pulsating Light Streak Sweeping through Milky Way */}
        <motion.path
          d="M 120 400 C 250 500, 460 300, 380 100"
          stroke="url(#sweeping-star-streak)"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0.1, opacity: 0.2 }}
          animate={{
            pathLength: [0.1, 0.85, 0.1],
            opacity: [0.2, 0.9, 0.2],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Subtle Constellation Beam Rays */}
        <line x1="250" y1="250" x2="160" y2="80" stroke="rgba(56,189,248,0.2)" strokeWidth="1" strokeDasharray="2 4" />
        <line x1="250" y1="250" x2="410" y2="120" stroke="rgba(56,189,248,0.2)" strokeWidth="1" strokeDasharray="2 4" />
        <line x1="250" y1="250" x2="90" y2="340" stroke="rgba(56,189,248,0.2)" strokeWidth="1" strokeDasharray="2 4" />
        <line x1="250" y1="250" x2="420" y2="380" stroke="rgba(56,189,248,0.2)" strokeWidth="1" strokeDasharray="2 4" />

        {/* SVG Gradients */}
        <defs>
          <linearGradient id="milkyway-cyan-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#818cf8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="milkyway-indigo-grad" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="sweeping-star-streak" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="1" />
            <stop offset="100%" stopColor="#c084fc" stopOpacity="0.3" />
          </linearGradient>
        </defs>
      </svg>

      {/* Central Galactic Core Hub (Pure Icon Node) */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-20 flex items-center justify-center bg-white border border-zinc-200/90 rounded-full h-32 w-32 sm:h-36 sm:w-36 shadow-xl shadow-sky-500/15 p-3 group cursor-pointer hover:border-sky-400 hover:shadow-2xl hover:shadow-sky-500/25 transition-all duration-300"
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-50 via-white to-indigo-50/50 -z-10" />
        <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-zinc-950 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
          <Cpu className="h-7 w-7 sm:h-8 sm:w-8 text-sky-400 stroke-[2.2]" />
        </div>
      </motion.div>

      {/* Milky Way Constellation Icon Badges */}
      {nodeItems.map((node) => (
        <motion.div
          key={node.id}
          initial={{ y: 0 }}
          animate={{
            y: [-6, 6, -6],
          }}
          transition={{
            duration: 4 + node.orbitIndex,
            repeat: Infinity,
            ease: "easeInOut",
            delay: node.animationDelay,
          }}
          className={`absolute z-30 ${node.positionClass}`}
        >
          <div
            className={`p-3 rounded-2xl border ${node.bgColor} backdrop-blur-md hover:scale-115 transition-transform duration-200 cursor-pointer group flex items-center justify-center`}
          >
            <div className="group-hover:rotate-12 transition-transform duration-200">
              {node.icon}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
