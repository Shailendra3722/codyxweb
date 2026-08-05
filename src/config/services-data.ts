export type ServiceDetail = {
  slug: string;
  title: string;
  shortDescription: string;
  heroBadge: string;
  fullDescription: string;
  benefits: { title: string; description: string }[];
  features: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  techStack: string[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
};

export const servicesData: Record<string, ServiceDetail> = {
  "erp-development": {
    slug: "erp-development",
    title: "Enterprise Resource Planning (ERP) Development",
    shortDescription: "Custom cloud ERP solutions integrating supply chain, financial reporting, HR, and real-time operational workflows.",
    heroBadge: "Enterprise Systems",
    fullDescription: "Transform operational silos with a unified enterprise cloud ERP built specifically for your organization's business logic, multi-currency reporting, and automated inventory sync.",
    benefits: [
      { title: "Centralized Data Governance", description: "Eliminate spreadsheet chaos with a single authoritative database." },
      { title: "Automated Financial Workflows", description: "Streamline multi-entity invoicing, payroll, and audit trails." },
      { title: "Real-Time Operational Visibility", description: "Executive dashboards powered by live telemetry and automated reports." },
      { title: "Seamless Modular Scaling", description: "Add supply chain, HR, or CRM modules as your business expands." }
    ],
    features: [
      { title: "Custom Module Architecture", description: "Tailored modules for procurement, inventory, asset tracking, and HR." },
      { title: "Multi-Currency & Tax Engine", description: "Automated global currency conversion and tax compliance rules." },
      { title: "Role-Based Access Control (RBAC)", description: "Granular permissions for security, compliance, and departmental data isolation." },
      { title: "Automated BI & Reporting", description: "Export custom analytics in PDF, CSV, or live API webhooks." },
      { title: "Legacy System Integration", description: "Connect existing legacy databases with automated REST/GraphQL sync." },
      { title: "SOC2 Compliance Ready", description: "Audited data encryption at rest and in transit." }
    ],
    process: [
      { step: "01", title: "Business Process Audit", description: "Mapping legacy workflows, departmental dependencies, and data schemas." },
      { step: "02", title: "Custom ERP Architecture", description: "Designing database ERDs, API interfaces, and RBAC security rules." },
      { step: "03", title: "Modular Sprint Build", description: "Iterative development of finance, inventory, and analytics modules." },
      { step: "04", title: "Data Migration & Deploy", description: "Zero-downtime database migration and employee training onboarding." }
    ],
    techStack: ["Next.js 15", "TypeScript", "PostgreSQL", "Node.js", "Redis", "Docker"],
    faqs: [
      { q: "How long does custom ERP development take?", a: "Typical core module deployments take 8 to 16 weeks depending on data migration complexity." },
      { q: "Can we integrate our existing accounting software?", a: "Yes, we build bi-directional API bridges to QuickBooks, Xero, SAP, or custom ledgers." }
    ],
    relatedSlugs: ["custom-software", "crm-development", "api-development"]
  },
  "web-applications": {
    slug: "web-applications",
    title: "Modern Web Applications Development",
    shortDescription: "High-throughput, responsive web applications built on Next.js 15, TypeScript, and modern distributed databases.",
    heroBadge: "Full-Stack Web",
    fullDescription: "Build lightning-fast web applications designed for sub-second page loads, effortless scaling, and immaculate user experience across all screen sizes.",
    benefits: [
      { title: "Sub-Second Page Velocity", description: "Server-side rendering and static optimization for instant loading." },
      { title: "100% Type-Safe Architecture", description: "End-to-end TypeScript preventing runtime type crashes." },
      { title: "Global CDN Acceleration", description: "Edge deployment ensuring low latency worldwide." },
      { title: "Lighthouse 95+ Guarantee", description: "Engineered for optimal SEO and core web vitals." }
    ],
    features: [
      { title: "Next.js 15 App Router", description: "Leveraging React Server Components and parallel route loading." },
      { title: "State-of-the-Art Design Token System", description: "Tailwind CSS design system with fluid animations." },
      { title: "Real-Time WebSockets", description: "Live notifications, collaborative editing, and dynamic feeds." },
      { title: "OAuth & JWT Security", description: "Enterprise single sign-on (SSO), MFA, and session security." },
      { title: "Progressive Web App (PWA)", description: "Offline caching, installable web app manifests, and push notifications." },
      { title: "SEO & OpenGraph Built-in", description: "Dynamic metadata, schema.org structured data, and sitemap generation." }
    ],
    process: [
      { step: "01", title: "UX Wireframing & Specs", description: "Defining user journeys, component hierarchy, and design tokens." },
      { step: "02", title: "Full-Stack Development", description: "Building type-safe frontend UI and scalable backend microservices." },
      { step: "03", title: "QA & Performance Audit", description: "Automated end-to-end testing, Lighthouse tuning, and accessibility checks." },
      { step: "04", title: "Vercel / Cloud Launch", description: "Global edge CDN deployment with continuous deployment pipelines." }
    ],
    techStack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
    faqs: [
      { q: "Why choose Next.js 15 over standard React?", a: "Next.js 15 provides built-in SSR, automatic image optimization, and superior SEO out of the box." },
      { q: "Do you handle web application maintenance?", a: "Yes, we offer ongoing SLA maintenance, security updates, and performance monitoring." }
    ],
    relatedSlugs: ["custom-software", "ui-ux-design", "api-development"]
  },
  "mobile-apps": {
    slug: "mobile-apps",
    title: "Native & Cross-Platform Mobile Apps",
    shortDescription: "High-performance iOS and Android mobile applications built with React Native, Flutter, and Swift.",
    heroBadge: "Mobile Engineering",
    fullDescription: "Deliver intuitive, fluid mobile experiences to millions of users on iOS and Android with zero lag, offline sync, and biometric authentication.",
    benefits: [
      { title: "Single Codebase Velocity", description: "Deploy natively to iOS App Store and Google Play simultaneously." },
      { title: "60 FPS Smooth UI Performance", description: "Native hardware acceleration for fluid animations." },
      { title: "Offline-First Sync Engine", description: "Local SQLite database caching with background sync." },
      { title: "Push Notification Engine", description: "Targeted user re-engagement via Firebase & APNS." }
    ],
    features: [
      { title: "Biometric Auth (FaceID / TouchID)", description: "Secure hardware-backed authentication." },
      { title: "In-App Purchases & Subscriptions", description: "Stripe and RevenueCat integration for global monetization." },
      { title: "Geolocation & Maps", description: "Real-time GPS tracking and interactive maps." },
      { title: "Camera & Media Processing", description: "High-speed image compression and video streaming." },
      { title: "Dark Mode & Accessibility", description: "Full dynamic theme switching and voiceover support." },
      { title: "App Store Submission Guarantee", description: "We handle full Apple & Google app store approval." }
    ],
    process: [
      { step: "01", title: "Mobile UX Design", description: "Crafting gesture-driven mobile screens and interactive prototypes." },
      { step: "02", title: "Cross-Platform Build", description: "Developing core features in React Native / Flutter with native bridges." },
      { step: "03", title: "TestFlight & Beta Testing", description: "Distributing beta builds to stakeholders for feedback." },
      { step: "04", title: "App Store Launch", description: "Publishing optimized app listings to iOS App Store & Google Play." }
    ],
    techStack: ["React Native", "Flutter", "TypeScript", "Swift", "Firebase", "GraphQL"],
    faqs: [
      { q: "Will the app perform as well as pure native code?", a: "Yes, React Native compiles directly to native GPU UI components." },
      { q: "Do you maintain the apps after launch?", a: "Yes, we release OS compatibility updates whenever iOS or Android upgrades." }
    ],
    relatedSlugs: ["web-applications", "ui-ux-design", "api-development"]
  },
  "wordpress-development": {
    slug: "wordpress-development",
    title: "Headless & Enterprise WordPress Development",
    shortDescription: "Custom Gutenberg block themes, headless WordPress Next.js frontends, and high-speed WooCommerce architecture.",
    heroBadge: "CMS Solutions",
    fullDescription: "Combine the ease of WordPress content editing with the lightning speed of a modern headless frontend, custom plugin security, and zero bloatware.",
    benefits: [
      { title: "Zero Theme Bloat", description: "Bespoke lightweight code written from scratch without heavy page builders." },
      { title: "Headless Next.js Frontend Option", description: "Decoupled architecture for 10x faster load times." },
      { title: "Empowered Marketing Content Editors", description: "Custom Gutenberg block library tailored to your brand style." },
      { title: "Hardened Security Hardening", description: "Malware protection, automated backups, and 2FA logins." }
    ],
    features: [
      { title: "Custom Gutenberg Blocks", description: "Drag-and-drop native editor blocks matching your design system." },
      { title: "Headless WP GraphQL API", description: "Exposing content via WPGraphQL for Next.js static generation." },
      { title: "WooCommerce Custom Checkout", description: "High-converting single-page ecommerce checkout flows." },
      { title: "Automated Daily Backups", description: "Offsite cloud snapshots with 1-click restore capability." },
      { title: "WPML Multi-Language", description: "Seamless multi-region localization and currency switching." },
      { title: "Speed Optimization", description: "Redis object caching, WebP images, and Cloudflare CDN integration." }
    ],
    process: [
      { step: "01", title: "CMS Architecture Plan", description: "Auditing content types, taxonomy, and marketing requirements." },
      { step: "02", title: "Custom Theme Build", description: "Coding pixel-perfect Gutenberg block components." },
      { step: "03", title: "Content Migration", description: "Migrating existing posts, media library, and SEO redirects." },
      { step: "04", title: "Security & Speed Launch", description: "Deploying to dedicated managed WordPress servers with CDN." }
    ],
    techStack: ["WordPress", "PHP 8", "WPGraphQL", "Next.js", "MySQL", "Redis"],
    faqs: [
      { q: "Can non-technical staff manage content easily?", a: "Yes, our custom Gutenberg blocks make editing as easy as editing a document." },
      { q: "How do you protect against WordPress security hacks?", a: "We lock down WP admin ports, enforce 2FA, and use server-level firewalls." }
    ],
    relatedSlugs: ["website-maintenance", "ui-ux-design", "web-applications"]
  },
  "website-maintenance": {
    slug: "website-maintenance",
    title: "Enterprise Website Maintenance & SLA Support",
    shortDescription: "Proactive security patching, 24/7 uptime monitoring, core web vitals tuning, and dedicated technical updates.",
    heroBadge: "SLA Support",
    fullDescription: "Ensure your digital platform remains secure, lightning fast, and 100% operational with our 24/7 managed engineering SLA support plans.",
    benefits: [
      { title: "Guaranteed SLA Response Times", description: "Dedicated emergency response team ready 24/7/365." },
      { title: "Zero-Downtime Security Updates", description: "Proactive dependency patching tested in staging environments first." },
      { title: "Lighthouse Performance Monitoring", description: "Continuous core web vitals optimization." },
      { title: "Daily Cloud Snapshots", description: "Automated offsite database backups with instant rollback." }
    ],
    features: [
      { title: "24/7 Uptime Telemetry", description: "Automated ping checks every 60 seconds with instant alert escalation." },
      { title: "Monthly Security Audits", description: "Automated vulnerability scanning and SSL certificate renewal." },
      { title: "Content & Feature Requests", description: "Dedicated developer hours for ongoing feature updates." },
      { title: "Database Optimization", description: "Query indexing and database cleanup for fast execution." },
      { title: "Staging Server Provisioning", description: "Test all updates safely before pushing live." },
      { title: "Monthly SLA Performance Report", description: "Executive summaries of uptime, traffic, and security events." }
    ],
    process: [
      { step: "01", title: "Initial System Audit", description: "Benchmarking code quality, server setup, and security vulnerabilities." },
      { step: "02", title: "Monitoring Setup", description: "Integrating 24/7 telemetry, error tracking, and automated backups." },
      { step: "03", title: "Proactive Monthly Patching", description: "Testing and deploying package upgrades during low-traffic windows." },
      { step: "04", title: "Dedicated Support Desk", description: "Direct Slack / ticketing access to your assigned lead developer." }
    ],
    techStack: ["Datadog", "Cloudflare", "Sentry", "Docker", "AWS", "GitHub Actions"],
    faqs: [
      { q: "What is your response time for emergency outages?", a: "For critical outages, our SLA guarantees developer response within 15 minutes." },
      { q: "Can leftover monthly development hours rollover?", a: "Yes, flexible SLA tier plans allow unused development hours to rollover." }
    ],
    relatedSlugs: ["wordpress-development", "cloud-devops", "web-applications"]
  },
  "ui-ux-design": {
    slug: "ui-ux-design",
    title: "UI/UX & Enterprise Design Systems",
    shortDescription: "Human-centered UI/UX design, interactive Figma prototypes, motion choreography, and scalable design token systems.",
    heroBadge: "Design Systems",
    fullDescription: "Craft intuitive, beautiful user interfaces that convert visitors into loyal customers while establishing a cohesive enterprise design system.",
    benefits: [
      { title: "Conversion-Focused Journeys", description: "UX flows backed by user research and heat map analysis." },
      { title: "Scalable Design Tokens", description: "Consistent typography, colors, and components across web and mobile." },
      { title: "Interactive Figma Prototypes", description: "Clickable prototypes for user testing before writing any code." },
      { title: "WCAG 2.1 AA Accessibility", description: "Inclusive design compliant with global web accessibility standards." }
    ],
    features: [
      { title: "User Persona Research", description: "In-depth user interviews and competitive analysis." },
      { title: "Information Architecture (IA)", description: "Intuitive site mapping and navigation flow engineering." },
      { title: "Figma Component Library", description: "Auto-layout, variant-driven UI kits ready for dev handoff." },
      { title: "Micro-Interaction Choreography", description: "Framer Motion animation guidelines for smooth UI feel." },
      { title: "Dark Mode & Light Mode Tokens", description: "Harmonious color palettes engineered for both themes." },
      { title: "Design-to-Code Handoff", description: "Clean developer specs with Tailwind token mappings." }
    ],
    process: [
      { step: "01", title: "Discovery & User Research", description: "Analyzing target audience needs, business goals, and product specs." },
      { step: "02", title: "Wireframing & IA", description: "Sketching low-fidelity layouts and user interaction flows." },
      { step: "03", title: "High-Fidelity UI Design", description: "Designing polished screens, micro-animations, and visual tokens." },
      { step: "04", title: "Design System Handoff", description: "Delivering complete Figma component libraries and code tokens." }
    ],
    techStack: ["Figma", "Framer", "Tailwind CSS", "Storybook", "Lottie", "Principles"],
    faqs: [
      { q: "Do you conduct usability testing with real users?", a: "Yes, we run remote unmoderated user testing on interactive prototypes." },
      { q: "Will developers be able to implement the design easily?", a: "Our designers write clean CSS/Tailwind specs to ensure 100% developer fidelity." }
    ],
    relatedSlugs: ["web-applications", "mobile-apps", "custom-software"]
  },
  "ai-integration": {
    slug: "ai-integration",
    title: "Enterprise AI & LLM RAG Pipeline Engineering",
    shortDescription: "Custom LLM fine-tuning, Retrieval-Augmented Generation (RAG) vector pipelines, and intelligent process automation.",
    heroBadge: "Artificial Intelligence",
    fullDescription: "Empower your business with custom AI solutions—from high-accuracy RAG knowledge retrieval to automated decision workflows.",
    benefits: [
      { title: "Proprietary Data Security", description: "Your data never trains public LLMs. Fully isolated private AI pipelines." },
      { title: "Sub-500ms Vector Query Speed", description: "Optimized Pinecone / Qdrant vector database indexing." },
      { title: "Automated Workflow Savings", description: "Reduce manual data entry and document processing time by up to 80%." },
      { title: "Continuous Fine-Tuning", description: "Domain-specific AI models trained on your exact business terminology." }
    ],
    features: [
      { title: "Retrieval-Augmented Generation (RAG)", description: "Grounding LLMs on internal PDF, Notion, and SQL databases." },
      { title: "Custom Agent Orchestration", description: "Multi-step AI agents performing complex business tasks autonomously." },
      { title: "Vector DB Architecture", description: "Embedding generation and hybrid keyword/semantic search." },
      { title: "Model Fine-Tuning & Quantization", description: "Running open-source Llama 3 / Mistral models on private cloud GPUs." },
      { title: "AI Analytics Dashboards", description: "Tracking token usage, latency metrics, and hallucination scores." },
      { title: "SOC2 Compliant AI Gateways", description: "Rate limiting, PII redacting, and API cost controls." }
    ],
    process: [
      { step: "01", title: "AI Feasibility Audit", description: "Evaluating data sources, accuracy requirements, and model options." },
      { step: "02", title: "Vector Ingestion Pipeline", description: "Structuring data embeddings and setting up vector databases." },
      { step: "03", title: "Prompt Engineering & RAG", description: "Building context-aware prompt templates and agent logic." },
      { step: "04", title: "Evaluation & Production", description: "Benchmarking accuracy metrics and deploying to scalable cloud endpoints." }
    ],
    techStack: ["OpenAI API", "LangChain", "LlamaIndex", "Pinecone", "Python", "FastAPI"],
    faqs: [
      { q: "Is our proprietary company data safe when using AI?", a: "Yes, we deploy zero-retention enterprise API endpoints or self-hosted models." },
      { q: "How accurate are RAG AI search responses?", a: "With vector hybrid search, factual retrieval accuracy typically exceeds 96%." }
    ],
    relatedSlugs: ["custom-software", "api-development", "cloud-devops"]
  },
  "crm-development": {
    slug: "crm-development",
    title: "Custom CRM Development & Pipeline Automation",
    shortDescription: "Bespoke Customer Relationship Management platforms tailored to your unique sales funnel, lead scoring, and automated marketing.",
    heroBadge: "Sales Engineering",
    fullDescription: "Replace clunky off-the-shelf software with a custom CRM designed around your exact sales process, deal stages, and customer lifecycle.",
    benefits: [
      { title: "100% Tailored Sales Funnel", description: "Match your exact deal stages, lead routing, and commission calculations." },
      { title: "Automated Lead Scoring", description: "Prioritize high-value prospects with algorithmic engagement scores." },
      { title: "Zero Per-User Licensing Fees", description: "Own your CRM platform without monthly seat charges scaling up." },
      { title: "Omnichannel Communications", description: "Integrate email, SMS, VoIP calls, and WhatsApp history into one timeline." }
    ],
    features: [
      { title: "Interactive Drag-and-Drop Pipeline", description: "Visual Kanban deal tracking with automatic stage webhooks." },
      { title: "Automated Email & SMS Sequences", description: "Drip campaigns triggered by user actions or deal updates." },
      { title: "Contract & E-Signature Engine", description: "Generate proposals and capture digital signatures directly inside CRM." },
      { title: "VoIP & Call Recording Integration", description: "Click-to-dial functionality via Twilio integration." },
      { title: "Advanced Sales Forecasting", description: "Predictive revenue dashboards based on weighted deal stages." },
      { title: "Mobile CRM Access", description: "Responsive interface for sales reps closing deals in the field." }
    ],
    process: [
      { step: "01", title: "Sales Workflow Mapping", description: "Documenting deal stages, sales rep permissions, and automation rules." },
      { step: "02", title: "Database & UI Architecture", description: "Designing contact relationships, pipeline views, and analytics." },
      { step: "03", title: "Integration & Automation", description: "Connecting email servers, payment gateways, and marketing tools." },
      { step: "04", title: "Migration & Rep Training", description: "Importing legacy contact records and onboarding your sales team." }
    ],
    techStack: ["Next.js 15", "TypeScript", "PostgreSQL", "Twilio", "Stripe", "Redis"],
    faqs: [
      { q: "Can we import contacts from Salesforce or HubSpot?", a: "Yes, we handle complete data cleanup and automated CSV / API migration." },
      { q: "Are there per-user monthly subscription fees?", a: "No, you own the custom CRM codebase outright with zero per-seat licensing fees." }
    ],
    relatedSlugs: ["erp-development", "custom-software", "api-development"]
  },
  "api-development": {
    slug: "api-development",
    title: "API Development & Microservices Integration",
    shortDescription: "High-speed RESTful & GraphQL API engineering, microservices orchestration, and secure third-party gateway integrations.",
    heroBadge: "Backend Systems",
    fullDescription: "Connect your enterprise applications with resilient, sub-50ms REST and GraphQL APIs protected by rate-limiting, OAuth2, and automated docs.",
    benefits: [
      { title: "Sub-50ms Response Latency", description: "Optimized SQL queries, Redis caching, and fast serialization." },
      { title: "100% OpenApi / Swagger Specs", description: "Self-documenting APIs with interactive sandbox testing." },
      { title: "Decoupled Microservices", description: "Prevent single-point-of-failure outages with isolated service modules." },
      { title: "Enterprise Gateway Security", description: "Built-in rate limiting, CORS configuration, and DDoS protection." }
    ],
    features: [
      { title: "GraphQL & REST Dual Interfaces", description: "Give frontend apps flexible data fetching without over-fetching." },
      { title: "OAuth2 & API Key Authentication", description: "Enterprise identity provider integration (Auth0, Okta, Clerk)." },
      { title: "Event-Driven Webhooks", description: "Real-time push notifications for downstream integrations." },
      { title: "Automated Contract Testing", description: "Prevent breaking changes with CI/CD regression test suites." },
      { title: "Kafka & RabbitMQ Message Queues", description: "Asynchronous task queue handling for heavy workloads." },
      { title: "API Monetization Gateway", description: "Track API usage quotas and integrate billing via Stripe Metered." }
    ],
    process: [
      { step: "01", title: "API Contract Specs", description: "Defining JSON schemas, endpoints, error codes, and authentication." },
      { step: "02", title: "Microservices Coding", description: "Writing clean, modular Node.js / Go / Python backend logic." },
      { step: "03", title: "Performance & Stress Testing", description: "Simulating high-concurrency traffic bursts to verify auto-scaling." },
      { step: "04", title: "Gateway Deployment", description: "Deploying behind cloud API gateways with SSL and telemetry monitoring." }
    ],
    techStack: ["Node.js", "Go", "Python", "GraphQL", "PostgreSQL", "Redis"],
    faqs: [
      { q: "Do you provide automated API documentation?", a: "Yes, we deliver interactive Swagger / OpenAPI docs with every API." },
      { q: "How do you handle API versioning without breaking apps?", a: "We enforce semantic versioning (v1/v2 routes) and graceful deprecation windows." }
    ],
    relatedSlugs: ["cloud-devops", "custom-software", "web-applications"]
  },
  "cloud-devops": {
    slug: "cloud-devops",
    title: "Cloud Architecture & DevOps Engineering",
    shortDescription: "Automated AWS & GCP cloud infrastructure, Terraform IaC, Kubernetes orchestration, and zero-downtime CI/CD deployment pipelines.",
    heroBadge: "Cloud Engineering",
    fullDescription: "Scale your cloud operations with confidence using Infrastructure as Code (IaC), multi-region Kubernetes clusters, and automated continuous deployment.",
    benefits: [
      { title: "99.99% Uptime Guarantee", description: "Multi-AZ redundant cloud clusters with automated failover." },
      { title: "Zero-Downtime Releases", description: "Blue/green and canary deployment strategies." },
      { title: "Up to 40% Cloud Cost Reduction", description: "Spot instance optimization and rightsizing resource allocation." },
      { title: "Immutable Infrastructure as Code", description: "100% reproducible environments configured via Terraform." }
    ],
    features: [
      { title: "Kubernetes Orchestration (EKS/GKE)", description: "Auto-scaling container workloads with HPA policies." },
      { title: "Terraform & CloudFormation IaC", description: "Version-controlled infrastructure provisioning." },
      { title: "GitHub Actions / GitLab CI/CD", description: "Automated build, test, and release pipelines." },
      { title: "SOC2 Compliance Hardening", description: "WAF, IAM least-privilege policies, and encryption keys." },
      { title: "24/7 Datadog / Prometheus Telemetry", description: "Real-time alerting for CPU, memory, and error rates." },
      { title: "Disaster Recovery & Backups", description: "Automated cross-region database replication and snapshot restores." }
    ],
    process: [
      { step: "01", title: "Cloud Architecture Audit", description: "Reviewing security vulnerabilities, cost waste, and scaling bottlenecks." },
      { step: "02", title: "Terraform Blueprint Design", description: "Writing modular IaC scripts for VPCs, subnets, and clusters." },
      { step: "03", title: "CI/CD Pipeline Setup", description: "Automating testing, Docker container building, and deployment." },
      { step: "04", title: "Migration & 24/7 Telemetry", description: "Executing zero-downtime cutover and handing off telemetry dashboards." }
    ],
    techStack: ["AWS", "Kubernetes", "Terraform", "Docker", "GitHub Actions", "Datadog"],
    faqs: [
      { q: "Can you help lower our monthly AWS cloud bill?", a: "Yes, our cloud cost optimization audits frequently cut infrastructure costs by 25% to 40%." },
      { q: "What cloud providers do you support?", a: "We specialize in AWS, Google Cloud Platform (GCP), Microsoft Azure, and Vercel Edge." }
    ],
    relatedSlugs: ["api-development", "custom-software", "website-maintenance"]
  },
  "custom-software": {
    slug: "custom-software",
    title: "Bespoke Custom Software Engineering",
    shortDescription: "End-to-end custom software development built specifically for complex business requirements, legacy modernization, and proprietary workflows.",
    heroBadge: "Custom Engineering",
    fullDescription: "Turn unique business challenges into high-value software assets with bespoke architecture engineered specifically for your exact specs and long-term vision.",
    benefits: [
      { title: "100% Intellectual Property Ownership", description: "You own full rights to source code, documentation, and architecture." },
      { title: "Built Around Your Workflows", description: "Zero compromises forcing your team into generic software constraints." },
      { title: "Future-Proof Modern Tech Stack", description: "Written in high-demand, modern open-source technologies." },
      { title: "Seamless API Integration", description: "Connect with any legacy hardware, database, or cloud provider." }
    ],
    features: [
      { title: "Bespoke Domain Architecture", description: "Custom business logic matching your exact operational rules." },
      { title: "High-Concurrency Performance", description: "Engineered to process tens of thousands of requests simultaneously." },
      { title: "Strict Automated Testing", description: "Unit, integration, and performance test suites built into CI/CD." },
      { title: "Enterprise Grade Security", description: "End-to-end encryption, audit logs, and IAM access controls." },
      { title: "Legacy Code Migration", description: "Refactoring legacy monolithic apps into scalable microservices." },
      { title: "Comprehensive Developer Specs", description: "Detailed architectural blueprints and inline code documentation." }
    ],
    process: [
      { step: "01", title: "Requirements Discovery", description: "Conducting stakeholder interviews and technical feasibility analysis." },
      { step: "02", title: "Architecture Blueprint", description: "Designing database ERDs, API schemas, and component trees." },
      { step: "03", title: "Agile Sprint Delivery", description: "Bi-weekly code drops with live staging previews." },
      { step: "04", title: "Production Deployment", description: "Zero-downtime launch, staff training, and long-term support." }
    ],
    techStack: ["Next.js 15", "TypeScript", "Node.js", "Python", "PostgreSQL", "AWS"],
    faqs: [
      { q: "Who owns the code developed by web?", a: "You retain 100% full intellectual property ownership upon milestone completion." },
      { q: "How do you handle scope changes mid-project?", a: "We operate agile sprints allowing flexible backlog prioritization without friction." }
    ],
    relatedSlugs: ["web-applications", "erp-development", "cloud-devops"]
  }
};
