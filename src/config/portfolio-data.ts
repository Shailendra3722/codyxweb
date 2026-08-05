export type ProjectDetail = {
  slug: string;
  title: string;
  client: string;
  category: "FinTech" | "Cloud" | "AI" | "HealthTech" | "SaaS" | "E-Commerce";
  heroBadge: string;
  summary: string;
  liveUrl?: string;
  impactMetrics: { value: string; label: string }[];
  timeline: string;
  techStack: string[];
  challenge: string;
  solution: string;
  galleryImages: { caption: string; color: string }[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
};

export const portfolioData: Record<string, ProjectDetail> = {
  "rv-visual-craft": {
    slug: "rv-visual-craft",
    title: "Automated Digital Products & Creative Assets Storefront",
    client: "RV Visual Craft (rvvisualcraft.shop)",
    category: "E-Commerce",
    heroBadge: "Digital Products E-Commerce",
    summary: "Engineered an automated digital products storefront for RV Visual Craft (rvvisualcraft.shop), enabling instant pre-signed asset delivery, secure checkout, and license verification.",
    liveUrl: "https://rvvisualcraft.shop",
    impactMetrics: [
      { value: "50k+", label: "Digital Assets Downloaded" },
      { value: "100%", label: "Automated Delivery" },
      { value: "< 1s", label: "Page Load Speed" },
      { value: "4.9/5", label: "Creator Rating" }
    ],
    timeline: "4 Weeks Execution",
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Stripe API", "AWS S3", "CloudFront"],
    challenge: "RV Visual Craft needed a high-speed digital storefront to sell graphic assets, templates, and video LUTs with instant secure link generation and zero bandwidth bottlenecks.",
    solution: "CodyxWeb built a custom Next.js 15 storefront integrated with AWS S3 pre-signed secure URLs, Stripe automated billing, and server-side edge caching for instant product delivery.",
    galleryImages: [
      { caption: "Digital Resource Storefront & Instant Download Portal", color: "from-purple-950 to-indigo-950" },
      { caption: "Secure Pre-Signed Download Link Pipeline", color: "from-zinc-900 to-zinc-950" },
      { caption: "Creator Asset Analytics Dashboard", color: "from-emerald-950 to-teal-950" }
    ],
    testimonial: {
      quote: "CodyxWeb built an incredible digital product storefront at rvvisualcraft.shop. Automated digital downloads work seamlessly and our creators love the instant delivery speed!",
      author: "Founding Team",
      role: "RV Visual Craft (rvvisualcraft.shop)"
    }
  },
  "tiffin-seva": {
    slug: "tiffin-seva",
    title: "Online Tiffin Seva Ordering & Meal Subscription Platform",
    client: "Tiffin Seva (tiffin-seva.com)",
    category: "E-Commerce",
    heroBadge: "FoodTech & E-Commerce",
    summary: "Engineered a high-performance online tiffin ordering and recurring meal subscription platform for Tiffin Seva, streamlining daily kitchen dispatches and customer retention.",
    liveUrl: "https://tiffin-seva.com",
    impactMetrics: [
      { value: "10k+", label: "Active Meal Subscriptions" },
      { value: "+320%", label: "Online Order Growth" },
      { value: "99.9%", label: "On-Time Dispatch Rate" },
      { value: "100%", label: "Client Satisfaction" }
    ],
    timeline: "6 Weeks Execution",
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Razorpay", "Node.js", "PostgreSQL"],
    challenge: "Tiffin Seva needed a modern, mobile-friendly web platform to automate daily tiffin ordering, monthly meal plan subscriptions, and delivery tracking to replace manual phone calls.",
    solution: "CodyxWeb built a custom Next.js 15 e-commerce storefront with automated recurring subscription billing, instant WhatsApp order notifications, and a real-time kitchen dispatch portal.",
    galleryImages: [
      { caption: "Daily Meal Subscription & Menu Selection UI", color: "from-amber-950 to-orange-950" },
      { caption: "Mobile Checkout & Automated Billing", color: "from-emerald-950 to-teal-950" },
      { caption: "Kitchen Order Dispatch Telemetry", color: "from-zinc-900 to-zinc-950" }
    ],
    testimonial: {
      quote: "CodyxWeb transformed our business completely. The online ordering platform at tiffin-seva.com doubled our daily subscriptions within weeks. We are extremely satisfied with their exceptional work!",
      author: "Founding Team",
      role: "Tiffin Seva (tiffin-seva.com)"
    }
  }
};
