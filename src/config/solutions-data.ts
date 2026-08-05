export type SolutionDetail = {
  slug: string;
  title: string;
  industry: string;
  heroBadge: string;
  heroDescription: string;
  challenges: { title: string; description: string }[];
  proposedSolutions: { title: string; description: string }[];
  workflow: { step: string; title: string; description: string }[];
  outcomes: { metric: string; label: string }[];
  caseStudy: {
    client: string;
    headline: string;
    description: string;
    result: string;
  };
};

export const solutionsData: Record<string, SolutionDetail> = {
  healthcare: {
    slug: "healthcare",
    title: "Healthcare & MedTech Software Solutions",
    industry: "Healthcare & Life Sciences",
    heroBadge: "HIPAA Compliant",
    heroDescription: "Architecting HIPAA-compliant Telehealth platforms, EHR integrations, patient telemetry dashboards, and AI medical diagnostic search pipelines.",
    challenges: [
      { title: "Strict Data Compliance Rules", description: "Navigating complex HIPAA, HITECH, and GDPR patient privacy regulations." },
      { title: "Siloed Legacy EHR Databases", description: "Extracting clinical data from fragmented, legacy health record systems." },
      { title: "High-Latency Telehealth Video", description: "Providing sub-second, reliable video consultations over variable network connections." }
    ],
    proposedSolutions: [
      { title: "Zero-Trust Encryption Gateways", description: "End-to-end BAA-backed encrypted data pipelines with granular IAM access controls." },
      { title: "FHIR / HL7 API Integration", description: "Bi-directional interoperability connecting Epic, Cerner, and custom clinical databases." },
      { title: "AI-Powered Clinical Search (RAG)", description: "Instant, accurate medical record retrieval powered by domain-tuned vector search." }
    ],
    workflow: [
      { step: "01", title: "Compliance & Data Audit", description: "Reviewing HIPAA security controls, data flows, and BAA requirements." },
      { step: "02", title: "FHIR Data Architecture", description: "Structuring normalized patient data models and secure encryption keys." },
      { step: "03", title: "HIPAA-Hardened Development", description: "Building web/mobile apps with automated vulnerability and access log auditing." },
      { step: "04", title: "Third-Party Pen Test & Launch", description: "Independent security penetration testing prior to production rollout." }
    ],
    outcomes: [
      { metric: "100%", label: "HIPAA & BAA Compliance" },
      { metric: "10x", label: "Faster Patient Data Ingestion" },
      { metric: "99.99%", label: "Telehealth Video Uptime" },
      { metric: "0", label: "Security Breaches / Flags" }
    ],
    caseStudy: {
      client: "BioPulse Health",
      headline: "HIPAA-Compliant Patient Diagnostic AI RAG Pipeline",
      description: "Delivered real-time vector search across 5M+ clinical records while maintaining strict HIPAA encryption at rest and in transit.",
      result: "10x faster diagnostic record retrieval with 100% compliance audit clearance."
    }
  },
  education: {
    slug: "education",
    title: "EdTech & Learning Management Platforms",
    industry: "Education & Learning",
    heroBadge: "EdTech Architecture",
    heroDescription: "Building scalable Learning Management Systems (LMS), virtual classroom video streaming, automated grading, and student progress telemetry.",
    challenges: [
      { title: "Sudden Traffic Spikes During Exams", description: "Servers crashing when tens of thousands of students log in simultaneously." },
      { title: "Fragmented Student Record Data", description: "Difficulty tracking learning analytics across courses, quizzes, and live classes." },
      { title: "Poor Mobile Learning UX", description: "Outdated web interfaces that fail to function properly on mobile devices." }
    ],
    proposedSolutions: [
      { title: "Auto-Scaling Serverless Compute", description: "AWS Lambda & ECS clusters scaling dynamically during exam periods." },
      { title: "Unified Learning Analytics Engine", description: "Centralized telemetry tracking student completion, quiz scores, and drop-off points." },
      { title: "Mobile-First PWA Platform", description: "Offline lesson downloading, interactive video playback, and instant push notifications." }
    ],
    workflow: [
      { step: "01", title: "LMS Curriculum Specs", description: "Mapping course taxonomies, quiz formats, and grading algorithms." },
      { step: "02", title: "Scalable Infrastructure Design", description: "Configuring cloud video CDN and auto-scaling database read replicas." },
      { step: "03", title: "Interactive UI Development", description: "Coding responsive video player controls, quiz widgets, and progress bars." },
      { step: "04", title: "Stress Test & Launch", description: "Simulating 50,000 concurrent student logins before semester launch." }
    ],
    outcomes: [
      { metric: "50k+", label: "Concurrent Student Logins" },
      { metric: "99.99%", label: "Exam Window Uptime" },
      { metric: "4.5x", label: "Mobile Engagement Boost" },
      { metric: "< 200ms", label: "Video Start Latency" }
    ],
    caseStudy: {
      client: "EduScale Global",
      headline: "Scalable Cloud LMS Serving 250,000 Active Students",
      description: "Migrated a legacy Moodle setup to custom Next.js 15 + AWS serverless architecture with real-time video streaming.",
      result: "Zero crashes during final exams and a 45% reduction in cloud server costs."
    }
  },
  "real-estate": {
    slug: "real-estate",
    title: "PropTech & Real Estate Platforms",
    industry: "Real Estate & Property",
    heroBadge: "PropTech Engineering",
    heroDescription: "Architecting MLS property search engines, 3D virtual tour integrations, automated lease management, and tenant portals.",
    challenges: [
      { title: "Slow Property Search Queries", description: "Database slowdowns when filtering millions of property listings with spatial GIS parameters." },
      { title: "Manual Lease & Document Friction", description: "Time-consuming paper agreements and manual rent collection tracking." },
      { title: "Outdated Property Portals", description: "Low lead conversion due to unresponsive mobile listings and missing media." }
    ],
    proposedSolutions: [
      { title: "High-Speed GIS & MLS Search Engine", description: "Elasticsearch / Postgres PostGIS spatial indexing yielding sub-50ms search results." },
      { title: "Automated Lease & E-Signatures", description: "Integrated digital contract signing and recurring ACH tenant payments." },
      { title: "Interactive 3D Media Viewer", description: "Seamless WebGL 3D virtual tour rendering optimized for all mobile browsers." }
    ],
    workflow: [
      { step: "01", title: "MLS Feed & Data Audit", description: "Mapping RETS / RESO Web API property data feeds and media assets." },
      { step: "02", title: "Spatial Database Setup", description: "Configuring PostGIS spatial indexes and search caching layers." },
      { step: "03", title: "High-Conversion UI Build", description: "Building fast search filters, interactive maps, and lead capture forms." },
      { step: "04", title: "SEO Optimization & Launch", description: "Generating static property pages for maximum Google real estate rankings." }
    ],
    outcomes: [
      { metric: "< 50ms", label: "Property Search Latency" },
      { metric: "3.8x", label: "Lead Conversion Increase" },
      { metric: "100k+", label: "RESO MLS Listings Synced" },
      { metric: "99%", label: "Automated Rent Collection" }
    ],
    caseStudy: {
      client: "UrbanSpace PropTech",
      headline: "Multi-Market MLS Search Engine & Tenant Portal",
      description: "Built a high-speed real estate portal processing 100,000+ live MLS property updates with spatial map filtering.",
      result: "Sub-50ms query response times and 320% increase in qualified buyer leads."
    }
  },
  manufacturing: {
    slug: "manufacturing",
    title: "Industrial & Smart Manufacturing Software",
    industry: "Industrial & Manufacturing",
    heroBadge: "Industry 4.0",
    heroDescription: "Connecting IoT factory sensors, real-time machine telemetry, predictive maintenance alerts, and automated supply chain logistics.",
    challenges: [
      { title: "Unplanned Factory Downtime", description: "Equipment breakdowns causing costly production line halts." },
      { title: "Manual Quality Control Checks", description: "Human error in manual defect inspection leading to product returns." },
      { title: "Fragmented Supply Chain Feeds", description: "Lack of visibility into raw material delivery timelines." }
    ],
    proposedSolutions: [
      { title: "IoT Sensor Telemetry Dashboard", description: "Real-time MQTT sensor ingestion tracking vibration, heat, and motor load." },
      { title: "AI Predictive Maintenance Alerts", description: "Machine learning models warning operators 48 hours before equipment failure." },
      { title: "Computer Vision Defect Detection", description: "Edge camera AI scanning production lines for millimeter-level flaws." }
    ],
    workflow: [
      { step: "01", title: "Factory Sensor Assessment", description: "Auditing PLC controllers, MQTT gateways, and network bandwidth." },
      { step: "02", title: "IoT Data Ingestion Engine", description: "Building high-throughput time-series database pipelines (TimescaleDB)." },
      { step: "03", title: "Operator Dashboard UI", description: "Developing real-time industrial SCADA/MES web interfaces." },
      { step: "04", title: "Edge AI Integration", description: "Deploying low-latency AI models directly on factory floor gateways." }
    ],
    outcomes: [
      { metric: "48 Hrs", label: "Predictive Failure Warning" },
      { metric: "35%", label: "Reduction in Factory Downtime" },
      { metric: "99.8%", label: "Automated Defect Accuracy" },
      { metric: "1M+", label: "IoT Data Points / Sec" }
    ],
    caseStudy: {
      client: "Apex Dynamics Tech",
      headline: "IoT Predictive Maintenance & Telemetry Dashboard",
      description: "Engineered an industrial IoT telemetry engine processing 1M+ sensor inputs per second across 12 manufacturing facilities.",
      result: "Saved $1.4M annually by preventing catastrophic gear breakdown halts."
    }
  },
  retail: {
    slug: "retail",
    title: "E-Commerce & Digital Retail Engineering",
    industry: "Retail & Commerce",
    heroBadge: "High-Throughput Retail",
    heroDescription: "Building composable headless e-commerce platforms, sub-second checkout engines, multi-warehouse inventory sync, and loyalty platforms.",
    challenges: [
      { title: "Flash Sale Crashes", description: "Site downtime during viral product drops and Black Friday rushes." },
      { title: "High Cart Abandonment", description: "Multi-step slow checkout flows driving shoppers away." },
      { title: "Inventory Miscounts", description: "Selling out-of-stock items due to slow inventory sync across channels." }
    ],
    proposedSolutions: [
      { title: "Headless Next.js Commerce", description: "Decoupled frontend powered by global edge CDN caching for instant loading." },
      { title: "1-Click Accelerated Checkout", description: "Streamlined Apple Pay, Google Pay, and Stripe checkout conversion." },
      { title: "Real-Time Inventory Mesh", description: "Sub-second database sync between Shopify, ERP, and physical POS systems." }
    ],
    workflow: [
      { step: "01", title: "Retail Architecture Audit", description: "Reviewing SKU taxonomy, payment gateways, and fulfillment webhooks." },
      { step: "02", title: "Headless Storefront Build", description: "Coding custom Next.js 15 product catalog and dynamic cart components." },
      { step: "03", title: "Payment & ERP Integration", description: "Connecting Stripe, Shopify Plus, and warehouse management APIs." },
      { step: "04", title: "Load Test & Flash Launch", description: "Simulating 10,000 checkout attempts per minute prior to product launch." }
    ],
    outcomes: [
      { metric: "4.2x", label: "Page Load Speedup" },
      { metric: "+28%", label: "Checkout Conversion Increase" },
      { metric: "100%", label: "Cyber Monday Peak SLA" },
      { metric: "< 50ms", label: "Cart Update Latency" }
    ],
    caseStudy: {
      client: "Veloce Retail",
      headline: "Headless Next.js Storefront Handling 100k Daily Orders",
      description: "Replaced a monolithic e-commerce setup with a headless Next.js 15 App Router storefront integrated with Stripe.",
      result: "+28% increase in mobile checkout conversion and zero downtime during Black Friday."
    }
  },
  startups: {
    slug: "startups",
    title: "High-Growth Startup Technical Execution",
    industry: "Venture-Backed Startups",
    heroBadge: "Rapid Velocity MVP",
    heroDescription: "Transform your pitch deck into a production-ready MVP in 4 to 8 weeks with scalable architecture engineered to impress seed & Series A investors.",
    challenges: [
      { title: "Limited Runway & Speed", description: "Need to launch a working product before funding runs dry." },
      { title: "Technical Debt & Refactoring", description: "Rushed initial code resulting in unstable systems that fail at 1,000 users." },
      { title: "Hiring Senior Talent", description: "Difficulty recruiting top 1% CTOs and cloud architects on tight budgets." }
    ],
    proposedSolutions: [
      { title: "4 to 8 Week Turnkey MVP", description: "Senior CodyxWeb pod shipping production code from day 1." },
      { title: "Scalable Cloud Blueprint", description: "Clean Next.js 15, TypeScript, and AWS foundation ready for 100k users." },
      { title: "Investor Technical Due Diligence", description: "Architecture blueprints and clean code documentation that pass investor audits." }
    ],
    workflow: [
      { step: "01", title: "Product Spec Sprint", description: "Defining core user journeys, wireframes, and minimal feature scope." },
      { step: "02", title: "2-Week Agile Delivery", description: "Shipping functional demo builds every 14 days for user testing." },
      { step: "03", title: "Security & Cloud Launch", description: "Provisioning production database, SSL certificates, and CI/CD pipelines." },
      { step: "04", title: "Investor Handoff & Scaling", description: "Providing architecture documentation and training your internal hires." }
    ],
    outcomes: [
      { metric: "6 Weeks", label: "Average MVP Launch Time" },
      { metric: "100%", label: "Code IP Ownership" },
      { metric: "$45M+", label: "Capital Raised by Clients" },
      { metric: "100k+", label: "User Ready Capacity" }
    ],
    caseStudy: {
      client: "NovaPay AI",
      headline: "From Seed Deck to $12M Series A Funding in 9 Months",
      description: "Built NovaPay's core AI automated invoicing web application and cloud architecture in 6 weeks.",
      result: "Scaled to 50,000 active business users and successfully closed $12M Series A financing."
    }
  },
  enterprise: {
    slug: "enterprise",
    title: "Global Enterprise Digital Transformation",
    industry: "Enterprise Fortune 500",
    heroBadge: "Enterprise Modernization",
    heroDescription: "Decoupling legacy monolithic systems into microservices, zero-trust security implementation, and enterprise design system rollouts.",
    challenges: [
      { title: "Brittle Legacy Monoliths", description: "Decades-old legacy systems that are dangerous and expensive to modify." },
      { title: "Complex Organizational Silos", description: "Cross-departmental friction slowing down product release velocity." },
      { title: "Strict Compliance Requirements", description: "Meeting SOC2, ISO27001, and global data residency mandates." }
    ],
    proposedSolutions: [
      { title: "Strangler Fig Migration Pattern", description: "Gradually replacing monolith features with microservices without breaking live production." },
      { title: "Dedicated Senior Engineering Pods", description: "Autonomous pods working seamlessly alongside your internal tech leads." },
      { title: "Enterprise Design System", description: "Standardized UI tokens ensuring brand consistency across 50+ enterprise apps." }
    ],
    workflow: [
      { step: "01", title: "Legacy Monolith Assessment", description: "Mapping API dependencies, database schemas, and compliance risks." },
      { step: "02", title: "Microservices Roadmap", description: "Designing independent, containerized services connected via event buses." },
      { step: "03", title: "Parallel Pod Execution", description: "Deploying isolated microservices behind API gateways." },
      { step: "04", title: "Final Monolith Sunset", description: "Safely decommissioning legacy servers with verified zero-downtime cutover." }
    ],
    outcomes: [
      { metric: "0 Secs", label: "Cutover Downtime" },
      { metric: "10x", label: "Faster Feature Releases" },
      { metric: "SOC2", label: "Type II Verified Security" },
      { metric: "-60%", label: "Reduced Maintenance Costs" }
    ],
    caseStudy: {
      client: "Global Logistics Corp",
      headline: "Modernizing 20-Year Legacy Mainframe to AWS Microservices",
      description: "Executed a 6-month strangler-pattern migration decoupling a mainframe logistics engine into 14 containerized microservices.",
      result: "Cut annual server maintenance costs by 60% and accelerated feature delivery by 10x."
    }
  }
};
