export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: { name: string; role: string };
  tags: string[];
};

export type JobRole = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "nextjs-15-app-router-architecture",
    title: "Architecting High-Throughput Web Platforms with Next.js 15 App Router",
    category: "Engineering",
    excerpt: "A deep dive into React Server Components, streaming SSR, and server action patterns for sub-second enterprise page load velocity.",
    readTime: "7 min read",
    date: "Aug 02, 2026",
    author: { name: "Sophia Al-Mansoor", role: "Head of Full-Stack Architecture" },
    tags: ["Next.js 15", "React 19", "Performance", "TypeScript"]
  },
  {
    slug: "building-hipaa-compliant-rag-pipelines",
    title: "Building Zero-Trust HIPAA-Compliant RAG AI Pipelines with Vector Search",
    category: "AI & Security",
    excerpt: "How to ground LLMs on sensitive medical archives while enforcing end-to-end encryption, PII redaction, and BAA compliance.",
    readTime: "9 min read",
    date: "Jul 28, 2026",
    author: { name: "Dr. Elena Rostova", role: "VP of AI Engineering" },
    tags: ["AI", "RAG", "Vector DB", "Security", "HIPAA"]
  },
  {
    slug: "aws-ecs-multi-region-zero-downtime",
    title: "Executing Zero-Downtime Multi-Region AWS ECS Migrations",
    category: "Cloud & DevOps",
    excerpt: "Step-by-step blueprint for migrating monolithic payment engines to containerized ECS microservices using Terraform IaC.",
    readTime: "11 min read",
    date: "Jul 15, 2026",
    author: { name: "Marcus Chen", role: "Principal Cloud Architect" },
    tags: ["AWS", "DevOps", "Kubernetes", "Terraform"]
  },
  {
    slug: "enterprise-design-systems-tokens",
    title: "Scaling Enterprise Design Tokens Across 50+ Modern Web Applications",
    category: "Design Systems",
    excerpt: "How to structure Tailwind CSS tokens and Figma design kits to ensure brand consistency and zero styling duplication.",
    readTime: "6 min read",
    date: "Jul 04, 2026",
    author: { name: "Alex Vance", role: "CTO & Founder" },
    tags: ["Design Systems", "Figma", "Tailwind CSS", "UX"]
  }
];

export const openCareers: JobRole[] = [
  {
    id: "principal-cloud-architect",
    title: "Principal Cloud & DevOps Architect",
    department: "Cloud Engineering",
    location: "San Francisco, CA (Hybrid / Remote)",
    type: "Full-Time",
    description: "Lead enterprise cloud migrations, Terraform IaC blueprints, and multi-region Kubernetes cluster deployments for Fortune 500 clients.",
    requirements: [
      "8+ years designing AWS / GCP cloud architectures at scale.",
      "Expert knowledge of Terraform, Kubernetes (EKS/GKE), and Docker.",
      "Proven experience with zero-downtime microservices migrations.",
      "Strong client-facing technical advisory skills."
    ]
  },
  {
    id: "lead-ai-rag-engineer",
    title: "Lead AI & RAG Pipeline Engineer",
    department: "Artificial Intelligence",
    location: "New York, NY (Hybrid / Remote)",
    type: "Full-Time",
    description: "Architect proprietary vector search indexing, custom LLM fine-tuning pipelines, and agentic workflows for enterprise clients.",
    requirements: [
      "5+ years developing Python AI/ML backend pipelines.",
      "Hands-on mastery of OpenAI API, Pinecone, LangChain, and Qdrant.",
      "Experience deploying quantized open-source models (Llama 3, Mistral) on private cloud GPUs.",
      "Strong understanding of PII redaction and SOC2 compliance."
    ]
  },
  {
    id: "senior-nextjs-fullstack-dev",
    title: "Senior Full-Stack Engineer (Next.js 15 & TypeScript)",
    department: "Software Engineering",
    location: "Remote (US & Europe)",
    type: "Full-Time",
    description: "Build high-throughput Next.js 15 App Router applications, custom design systems, and type-safe GraphQL/REST APIs.",
    requirements: [
      "6+ years building full-stack web applications with React, Next.js, and TypeScript.",
      "Deep understanding of React Server Components, SSR caching, and Core Web Vitals.",
      "Proficiency with PostgreSQL, Prisma, Redis, and Tailwind CSS.",
      "Commitment to 100% strict TypeScript typing and automated unit testing."
    ]
  }
];

export const docsCategories = [
  {
    title: "Getting Started",
    icon: "Rocket",
    items: [
      { name: "CodyxWeb Architecture Overview", href: "#" },
      { name: "Environment Setup & CLI Tools", href: "#" },
      { name: "Project Template Starter", href: "#" }
    ]
  },
  {
    title: "Cloud Infrastructure",
    icon: "Cloud",
    items: [
      { name: "AWS Multi-AZ ECS Blueprint", href: "#" },
      { name: "Terraform IaC Best Practices", href: "#" },
      { name: "Kubernetes Ingress & TLS Setup", href: "#" }
    ]
  },
  {
    title: "AI & RAG Pipeline",
    icon: "Cpu",
    items: [
      { name: "Pinecone Vector Indexing Guide", href: "#" },
      { name: "HIPAA Zero-Trust AI Encryption", href: "#" },
      { name: "Model Quantization & Fine-Tuning", href: "#" }
    ]
  },
  {
    title: "Security & SOC2",
    icon: "ShieldCheck",
    items: [
      { name: "IAM RBAC Permission Specs", href: "#" },
      { name: "Automated Vulnerability CI/CD", href: "#" },
      { name: "Data Residency & Encryption Standards", href: "#" }
    ]
  }
];
