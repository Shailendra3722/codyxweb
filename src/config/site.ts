export type NavItem = {
  title: string;
  href: string;
  badge?: string;
  description?: string;
};

export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "CodyxWeb",
  shortName: "CodyxWeb",
  description:
    "Architecting high-performance digital platforms, cloud infrastructure, AI engineering, and enterprise software solutions for forward-thinking organizations.",
  url: "https://codyxweb.in",
  ogImage: "https://codyxweb.in/og.png",
  author: {
    name: "CodyxWeb Engineering Team",
    url: "https://codyxweb.in",
  },
  contact: {
    email: "teamcodyxweb@gmail.com",
    phone: "+91 7800330409",
    address: "Delhi, 110096, India",
    status: "Available for Enterprise Projects",
  },
  links: {
    github: "https://github.com/codyxweb",
    twitter: "https://twitter.com/codyxweb",
    linkedin: "https://www.linkedin.com/in/codyx-web-9bb821427/",
    facebook: "https://www.facebook.com/profile.php?id=61592991775487",
    instagram: "https://www.instagram.com/codyxweb?igsh=MTVvbWEzY3IzcWt5cg==",
    youtube: "https://www.youtube.com/channel/UCDnDW7tHKyOeiZHntyZ7Z4Q",
  },
  nav: [
    {
      title: "Services",
      href: "/services",
      description: "Custom software engineering, cloud architecture, and AI integrations.",
    },
    {
      title: "Solutions",
      href: "/solutions",
      description: "Industry-tailored software architectures and compliance frameworks.",
    },
    {
      title: "Portfolio",
      href: "/portfolio",
      description: "Case studies and real-world engineering triumphs.",
    },
    {
      title: "Blog",
      href: "/blog",
      description: "Architectural whitepapers and technical dispatches.",
    },
    {
      title: "Docs",
      href: "/docs",
      description: "Developer guides, Terraform blueprints, and API specs.",
    },
    {
      title: "About Us",
      href: "/about",
      description: "Our engineering culture, leadership team, and mission.",
    },
    {
      title: "Contact",
      href: "/contact",
      description: "Schedule a technical consultation or project scope estimate.",
    },
  ] as NavItem[],
  services: [
    {
      id: "cloud-architecture",
      title: "Cloud & DevOps Engineering",
      shortTitle: "Cloud Architecture",
      description:
        "Resilient, auto-scaling cloud infrastructure built on AWS & GCP with automated IaC workflows, Kubernetes orchestration, and zero-downtime deployments.",
      icon: "Cloud",
      tags: ["AWS", "Kubernetes", "Terraform", "CI/CD"],
    },
    {
      id: "full-stack-development",
      title: "Enterprise Full-Stack Applications",
      shortTitle: "Full-Stack Apps",
      description:
        "High-throughput modern web applications built with Next.js, React, Node.js, and Distributed Databases designed for speed, security, and effortless scaling.",
      icon: "Code2",
      tags: ["Next.js 15", "TypeScript", "Node.js", "PostgreSQL"],
    },
    {
      id: "ai-automation",
      title: "AI Integration & Automation",
      shortTitle: "AI & Automation",
      description:
        "Custom LLM fine-tuning, RAG architecture pipeline design, intelligent process automation, and real-time predictive analytics dashboards.",
      icon: "Cpu",
      tags: ["OpenAI", "LangChain", "Vector DBs", "Python"],
    },
    {
      id: "cybersecurity",
      title: "Cybersecurity & Compliance",
      shortTitle: "Security & Trust",
      description:
        "SOC2 Type II compliance readiness, end-to-end encryption, automated vulnerability scanning, penetration testing, and zero-trust identity management.",
      icon: "ShieldCheck",
      tags: ["Zero-Trust", "SOC2", "Pen Testing", "IAM"],
    },
    {
      id: "product-design",
      title: "UX/UI & Systems Design",
      shortTitle: "Design Systems",
      description:
        "Human-centric interface design, comprehensive enterprise design tokens, motion choreography, and rapid interactive prototyping.",
      icon: "Layout",
      tags: ["Design Systems", "Figma", "Micro-Interactions", "Accessibility"],
    },
    {
      id: "legacy-modernization",
      title: "Legacy Architecture Modernization",
      shortTitle: "Modernization",
      description:
        "Decoupling monolithic legacy software into microservices, modernizing data schemas, and accelerating performance by up to 10x.",
      icon: "RefreshCw",
      tags: ["Microservices", "API Gateways", "Event-Driven", "Migration"],
    },
  ],
  stats: [
    { label: "Uptime SLA Guarantee", value: "99.99%" },
    { label: "Production Deployments", value: "1,200+" },
    { label: "Enterprise Client NPS", value: "94/100" },
    { label: "Global Engineers", value: "45+" },
  ],
  technologies: [
    { name: "React 19", category: "Frontend", level: "Expert" },
    { name: "Next.js 15", category: "Frontend", level: "Expert" },
    { name: "TypeScript", category: "Frontend", level: "Expert" },
    { name: "AWS Cloud", category: "DevOps", level: "Expert" },
    { name: "Kubernetes", category: "DevOps", level: "Expert" },
    { name: "Terraform", category: "DevOps", level: "Expert" },
    { name: "OpenAI / LLMs", category: "AI/ML", level: "Expert" },
    { name: "Python", category: "Backend", level: "Expert" },
    { name: "Node.js", category: "Backend", level: "Expert" },
    { name: "PostgreSQL", category: "Database", level: "Expert" },
    { name: "Redis", category: "Database", level: "Expert" },
    { name: "Docker", category: "DevOps", level: "Expert" },
    { name: "Tailwind CSS", category: "Frontend", level: "Expert" },
  ],
  industries: [
    {
      title: "FinTech & Banking",
      description: "Low-latency transaction processing, PCI-DSS compliance, and zero-trust security.",
      icon: "Landmark",
    },
    {
      title: "Healthcare & MedTech",
      description: "HIPAA-compliant data pipelines, patient telemetry, and secure EHR integrations.",
      icon: "Activity",
    },
    {
      title: "E-Commerce & Retail",
      description: "High-throughput checkout engines, real-time inventory sync, and global CDN speed.",
      icon: "ShoppingBag",
    },
    {
      title: "Enterprise SaaS",
      description: "Multi-tenant database architectures, automated billing, and RBAC user permissions.",
      icon: "Layers",
    },
    {
      title: "AI & Autonomous Systems",
      description: "Scalable vector DB ingestion, LLM agent orchestration, and GPU cluster management.",
      icon: "Cpu",
    },
    {
      title: "Logistics & Supply Chain",
      description: "Real-time IoT asset tracking dashboards, event-driven message queues, and forecasting.",
      icon: "Truck",
    },
  ],
  workflow: [
    {
      step: "01",
      title: "Technical Discovery & Audit",
      description: "Deep dive into your existing infrastructure, code quality, security posture, and bottlenecks.",
    },
    {
      step: "02",
      title: "System Architecture Blueprint",
      description: "Designing modular cloud infrastructure, database schemas, and API contracts before writing code.",
    },
    {
      step: "03",
      title: "Agile Sprint Velocity",
      description: "Bi-weekly sprint iterations with continuous integration, automated test suites, and preview deploys.",
    },
    {
      step: "04",
      title: "Security & SOC2 Audit",
      description: "Continuous vulnerability scanning, penetration testing, and compliance verification.",
    },
    {
      step: "05",
      title: "Zero-Downtime Deploy & Telemetry",
      description: "Canary rollout to production backed by 24/7 automated monitoring and alerting.",
    },
  ],
  caseStudies: [
    {
      id: "rv-visual-craft",
      client: "RV Visual Craft",
      industry: "Digital E-Commerce",
      title: "Automated Digital Assets & Creative Storefront (rvvisualcraft.shop)",
      metric: "50k+ Downloads",
      subMetric: "100% Automated Delivery",
      description:
        "Engineered a high-performance Next.js 15 digital product storefront with AWS S3 pre-signed downloads, Stripe billing, and instant delivery.",
      tags: ["Next.js 15", "TypeScript", "Stripe", "AWS S3", "Tailwind CSS"],
    },
    {
      id: "tiffin-seva",
      client: "Tiffin Seva",
      industry: "FoodTech & E-Commerce",
      title: "Online Tiffin Ordering & Daily Subscription Platform (tiffin-seva.com)",
      metric: "10k+ Subscriptions",
      subMetric: "+320% Order Growth",
      description:
        "Engineered an automated Next.js 15 ordering storefront with recurring meal subscriptions, instant WhatsApp alerts, and daily dispatch tracking.",
      tags: ["Next.js 15", "TypeScript", "Razorpay", "Tailwind CSS", "PostgreSQL"],
    },
  ],
  testimonials: [
    {
      quote:
        "CodyxWeb built an incredible digital product storefront at rvvisualcraft.shop. Automated digital downloads work seamlessly and our creators love the instant delivery speed!",
      author: "Founding Team",
      role: "Leadership",
      company: "RV Visual Craft (rvvisualcraft.shop)",
      rating: 5,
    },
    {
      quote:
        "CodyxWeb transformed our business completely. The online ordering platform at tiffin-seva.com doubled our daily subscriptions within weeks. We are extremely satisfied with their exceptional work!",
      author: "Founding Team",
      role: "Leadership",
      company: "Tiffin Seva (tiffin-seva.com)",
      rating: 5,
    },
  ],
  homeFaqs: [
    {
      q: "What types of enterprise projects does CodyxWeb specialize in?",
      a: "We specialize in Cloud & DevOps engineering (AWS/GCP), modern full-stack web applications (Next.js 15/TypeScript), AI & LLM integration (RAG pipelines), SOC2 security audits, and legacy software modernization.",
    },
    {
      q: "How does CodyxWeb ensure project delivery quality?",
      a: "Every engagement is led by principal architects with 10+ years of experience. We enforce 100% strict TypeScript typing, automated CI/CD unit and integration testing, and daily client telemetry.",
    },
    {
      q: "Can CodyxWeb integrate directly with our existing engineering team?",
      a: "Yes! We operate either as an autonomous project squad delivering turnkey platforms or as a staff augmentation pod embedding senior architects directly into your sprint cycles.",
    },
    {
      q: "What is your typical project scope and pricing structure?",
      a: "We offer fixed-scope milestones for defined platforms, as well as monthly retainer pods for ongoing cloud infrastructure and feature development.",
    },
  ],
};
