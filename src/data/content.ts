export interface ServiceItem {
  id: string;
  pillar: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  techStack: string[];
}

export interface EngagementModel {
  id: string;
  badge: string;
  title: string;
  tagline: string;
  description: string;
  idealFor: string[];
  slaHighlight: string;
}

export interface TechCategory {
  id: string;
  label: string;
  description: string;
  items: { name: string; role: string }[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  clientRegion: string;
  industry: string;
  metricBadge: string;
  summary: string;
  challenge: string;
  architecture: string;
  outcomes: string[];
  stack: string[];
}

export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  excerpt: string;
  author: string;
  authorRole: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const corePillarsData: ServiceItem[] = [
  {
    id: "ai-iot-transformation",
    pillar: "AI & IoT Transformation",
    title: "AI Automation & Real-Time IoT Telemetry",
    subtitle: "Turning live hardware streams and enterprise data into autonomous decisions",
    description:
      "Inspired by enterprise AI-first engineering, we build high-concurrency TCP/UDP hardware ingestion pipelines alongside applied LLM copilots, anomaly detection, and predictive maintenance engines.",
    deliverables: [
      "Binary protocol listeners (GT06, Teltonika, MQTT) for live vehicle & asset tracking",
      "Real-time geofencing, ignition, tamper & SMS/WhatsApp exception gateways",
      "Predictive fuel waste, route deviation & maintenance diagnostics",
      "Enterprise document extraction & workflow automation agents",
    ],
    techStack: ["Python / Django", ".NET Worker Services", "Redis Streams", "TimescaleDB", "Applied LLMs"],
  },
  {
    id: "enterprise-erp-platforms",
    pillar: "Digital & Business Applications",
    title: "Custom Multi-Tenant ERP & CRM Ecosystems",
    subtitle: "Mission-critical operational backbones tailored to multi-branch enterprises",
    description:
      "We replace brittle spreadsheets and disconnected legacy software with modular, multi-tenant ERP and CRM platforms governing dispatch, finance, procurement, inventory, and corporate billing.",
    deliverables: [
      "Multi-tenant & multi-branch domain architecture with strict data isolation",
      "Automated tariff engines, multi-currency ledgers & VAT/tax reconciliation",
      "Granular role-based access control (RBAC) & full compliance audit trails",
      "Seamless third-party payment, SMS, and accounting API integrations",
    ],
    techStack: [".NET 8 / ASP.NET Core", "C#", "SQL Server", "PostgreSQL", "Angular / React"],
  },
  {
    id: "cloud-devops-modernization",
    pillar: "Cloud & Infrastructure",
    title: "Cloud Modernization & DevOps Engineering",
    subtitle: "Resilient, auto-scaling infrastructure across Azure, AWS, and Linux",
    description:
      "We re-architect monolithic systems into containerized, observable cloud deployments with zero-downtime CI/CD pipelines, database performance tuning, and disaster recovery.",
    deliverables: [
      "Microsoft Azure & AWS enterprise cloud reference architectures",
      "Docker containerization & automated GitHub Actions CI/CD workflows",
      "High-throughput SQL query optimization, indexing & read-replica scaling",
      "24/7 health telemetry, automated backups & security hardening",
    ],
    techStack: ["Microsoft Azure", "AWS", "Docker", "Linux / Nginx", "GitHub Actions"],
  },
  {
    id: "digital-commerce-pos",
    pillar: "Digital Commerce & Mobility",
    title: "Enterprise Web, Mobile & Touch POS Suites",
    subtitle: "High-speed customer portals, field apps, and omnichannel retail systems",
    description:
      "From high-converting Next.js corporate portals and B2B booking engines to touch-first retail Point of Sale terminals synchronized with mobile apps, we craft responsive, WCAG-accessible experiences.",
    deliverables: [
      "Next.js & React web applications optimized for Core Web Vitals",
      "Cross-platform iOS & Android field-agent and customer mobile apps",
      "Touch-first POS terminals with barcode, weight-scale & receipt integration",
      "Unified multi-branch warehouse and online storefront inventory",
    ],
    techStack: ["Next.js", "TypeScript", "React Native / Flutter", "Tailwind CSS", "REST / WebSockets"],
  },
  {
    id: "solution-architecture-advisory",
    pillar: "Strategy & Consulting",
    title: "Technical Discovery, BRDs & Solution Architecture",
    subtitle: "Principal-level engineering leadership before your first sprint begins",
    description:
      "Drawing on over 8 years of enterprise and government-grade delivery across the UAE and South Asia, we de-risk complex software investments through rigorous discovery and architectural blueprints.",
    deliverables: [
      "Comprehensive Business Requirement Documents (BRDs) & functional specs",
      "C4 architecture diagrams, ERD schema design & API contracts",
      "Legacy codebase security, scalability & technical debt audits",
      "Fixed-milestone roadmap & total-cost-of-ownership modeling",
    ],
    techStack: ["C4 Modeling", "OpenAPI / Swagger", "OWASP ASVS", "Agile / Scrum"],
  },
];

export const engagementModelsData: EngagementModel[] = [
  {
    id: "fixed-scope-delivery",
    badge: "Model 01 · Predictable Budget",
    title: "Fixed-Scope Turnkey Product Delivery",
    tagline: "End-to-end architecture, engineering, QA & cloud launch",
    description:
      "Ideal when you have defined business objectives and want SheikhGo Technologies to own full-lifecycle execution—from BRD blueprint to production deployment—under transparent milestone sign-offs.",
    idealFor: [
      "Custom ERP, CRM & booking platforms",
      "MVP-to-Scale SaaS product launches",
      "Omnichannel E-Commerce & Touch POS rollouts",
    ],
    slaHighlight: "Milestone-based delivery with full IP & repository ownership",
  },
  {
    id: "dedicated-pods",
    badge: "Model 02 · Rapid Capacity",
    title: "Dedicated Engineering Pods & Augmentation",
    tagline: "Senior .NET, Python, React & DevOps engineers embedded in your workflow",
    description:
      "Scale your internal engineering velocity within days. Our senior full-stack developers and solution architects integrate directly into your Slack, Jira, and GitHub pipelines across UAE, EU, and PK time zones.",
    idealFor: [
      "Accelerating enterprise roadmap backlogs",
      "Legacy .NET / SQL modernization initiatives",
      "Specialized IoT telemetry & AI feature squads",
    ],
    slaHighlight: "Flexible monthly scaling with principal architect oversight",
  },
  {
    id: "managed-sla-platforms",
    badge: "Model 03 · Continuous Operations",
    title: "Managed Cloud SLA & Platform Licensing",
    tagline: "24/7 operational reliability for SheikhGo Nexus & mission-critical apps",
    description:
      "Ensure uninterrupted uptime after launch with proactive telemetry monitoring, security patching, database optimization, and priority feature enhancements—or license SheikhGo Nexus as a managed SaaS/white-label platform.",
    idealFor: [
      "Commercial fleets running SheikhGo Nexus",
      "Multi-branch travel & retail operations",
      "Enterprises requiring guaranteed response SLAs",
    ],
    slaHighlight: "99.9% uptime architecture with proactive alerting",
  },
];

export const techStackCategories: TechCategory[] = [
  {
    id: "backend",
    label: "Enterprise Backend & APIs",
    description: "High-throughput, strongly typed server architectures built for concurrency and maintainability.",
    items: [
      { name: ".NET 8 / ASP.NET Core", role: "Enterprise ERP & Microservices" },
      { name: "C# / Worker Services", role: "Background Jobs & TCP Listeners" },
      { name: "Python / Django", role: "Telemetry Pipelines & Rapid APIs" },
      { name: "Node.js / TypeScript", role: "Event-Driven Gateways" },
      { name: "REST / GraphQL / WebSockets", role: "Real-Time Client Sync" },
      { name: "GT06 Binary Protocol", role: "GPS Hardware Socket Ingestion" },
    ],
  },
  {
    id: "frontend",
    label: "Web, Mobile & Touch Interfaces",
    description: "Fast, accessible, responsive user interfaces engineered for desktop command centers and field devices.",
    items: [
      { name: "Next.js (App Router)", role: "SEO & Enterprise Web Portals" },
      { name: "React & TypeScript", role: "Interactive Operational Dashboards" },
      { name: "Angular", role: "Large-Scale Modular ERP Frontends" },
      { name: "Tailwind CSS", role: "Design-System UI Consistency" },
      { name: "Flutter / React Native", role: "Cross-Platform iOS & Android Apps" },
      { name: "Touch POS / ESC-POS", role: "Retail Counter & Barcode Systems" },
    ],
  },
  {
    id: "ai-data",
    label: "AI, Telemetry & Data Engineering",
    description: "Structured transactional ledgers paired with time-series telemetry and applied AI intelligence.",
    items: [
      { name: "Microsoft SQL Server", role: "Mission-Critical Financial Ledgers" },
      { name: "PostgreSQL / TimescaleDB", role: "Geospatial & Time-Series Telemetry" },
      { name: "Redis", role: "Sub-Millisecond Caching & Streams" },
      { name: "Applied LLM Pipelines", role: "Operational Copilots & Summaries" },
      { name: "Predictive Anomaly Rules", role: "Idle Fuel & Maintenance Alerts" },
      { name: "SMS & WhatsApp Gateways", role: "Automated Instant Notifications" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud, Containers & DevOps",
    description: "Automated deployment pipelines, zero-downtime releases, and hardened cloud infrastructure.",
    items: [
      { name: "Microsoft Azure", role: "Enterprise App Services & SQL" },
      { name: "Amazon Web Services (AWS)", role: "Scalable Compute & Storage" },
      { name: "Docker", role: "Reproducible Container Runtimes" },
      { name: "GitHub Actions", role: "Automated CI/CD & Quality Gates" },
      { name: "Vercel Edge Network", role: "Global Frontend Acceleration" },
      { name: "Linux / Nginx", role: "Reverse Proxy & Socket Routing" },
    ],
  },
];

export const industriesData = [
  {
    name: "Fleet, Mobility & Logistics",
    tag: "Core Specialization",
    summary:
      "End-to-end GPS hardware telemetry, multi-branch vehicle dispatch, driver behavior scoring, fuel control, and automated corporate rental billing.",
    capabilities: [
      "Direct GT06 & multi-protocol GPS tracker ingestion (Jimi One, SinoTrack)",
      "Live geospatial fleet command centers & instant geofence/ignition alerts",
      "Preventive maintenance scheduling & idle fuel waste analytics",
    ],
  },
  {
    name: "Travel, Aviation & Corporate Transport",
    tag: "Enterprise ERP",
    summary:
      "High-availability booking engines, chauffeur roster orchestration, supplier API aggregators, and multi-branch corporate fleet ERP workflows.",
    capabilities: [
      "Conflict-free reservation & multi-city vehicle dispatch boards",
      "Automated corporate contract tariffs, overtime & toll reconciliation",
      "Automated WhatsApp & SMS traveler itinerary alerts",
    ],
  },
  {
    name: "Retail, FMCG & Specialty Commerce",
    tag: "Omnichannel & POS",
    summary:
      "Touch-first counter Point of Sale terminals seamlessly synchronized with barcode warehouse stock, mobile apps, and online storefronts.",
    capabilities: [
      "High-speed touch POS for retail & specialty food/confectionery chains",
      "Real-time central warehouse to branch stock transfer ledgers",
      "Integrated e-commerce catalogs, loyalty & daily Z-report analytics",
    ],
  },
  {
    name: "Public Sector & Smart Infrastructure",
    tag: "Enterprise Governance",
    summary:
      "Standards-compliant digital service modules, secure inter-departmental integration layers, and auditable enterprise platforms built to public-sector rigor.",
    capabilities: [
      "Strict role-based access control (RBAC) & full audit logging",
      "High-reliability .NET Core & SQL Server transactional backbones",
      "Standards-aligned API interoperability & security hardening",
    ],
  },
  {
    name: "Healthcare & Diagnostic Networks",
    tag: "Digital Operations",
    summary:
      "Multi-clinic patient scheduling, encrypted digital lab report delivery, medical consumable inventory control, and branch billing.",
    capabilities: [
      "Role-based clinical, laboratory & administrative portals",
      "Automated SMS/WhatsApp patient report notifications",
      "Multi-branch revenue & inventory reconciliation",
    ],
  },
  {
    name: "Distribution & Manufacturing SMEs",
    tag: "Supply Chain",
    summary:
      "Complete operational visibility from raw material procurement and production batching to field-sales mobile ordering and route accounting.",
    capabilities: [
      "Custom bill-of-materials (BOM) & batch expiry tracking",
      "Field-sales mobile order capture & customer credit-limit enforcement",
      "Executive P&L, cash-flow, and product margin dashboards",
    ],
  },
];

export const caseStudiesData: CaseStudy[] = [
  {
    slug: "sheikhgo-nexus-fleet-intelligence",
    title: "SheikhGo Nexus: Real-Time GPS Telemetry & AI Fleet Intelligence Platform",
    clientRegion: "UAE & Pakistan",
    industry: "Fleet & Mobility",
    metricBadge: "< 2s Telemetry Latency",
    summary:
      "Architected a multi-tenant IoT telemetry and AI fleet analytics SaaS platform ingesting live binary TCP packets from commercial GPS trackers with instant SMS/WhatsApp alerting.",
    challenge:
      "Commercial fleet operators faced fragmented hardware portals, delayed ignition and power-cut tamper alerts, and zero visibility into idle fuel burn across multi-branch fleets.",
    architecture:
      "Engineered stateful TCP socket listeners for GT06-protocol trackers (Jimi One, SinoTrack) decoupled via Redis streams into a Django & PostgreSQL geospatial pipeline with SMS gateways and AI diagnostics.",
    outcomes: [
      "Sub-2-second live GPS coordinate ingestion and map state rendering",
      "Instant SMS & WhatsApp alerts for ignition, overspeeding, and geofence breaches",
      "Multi-tenant SaaS architecture supporting SMEs to enterprise transport fleets",
    ],
    stack: ["Python", "Django", "GT06 TCP Protocol", "Redis", "PostgreSQL", "Next.js"],
  },
  {
    slug: "multi-branch-travel-fleet-erp",
    title: "Multi-Branch Travel & Corporate Fleet ERP Ecosystem",
    clientRegion: "Middle East & South Asia",
    industry: "Travel & Logistics",
    metricBadge: "Same-Day Billing Cycle",
    summary:
      "Designed and delivered a domain-driven multi-branch ERP governing reservations, vehicle dispatch, chauffeur rosters, corporate contracts, and automated financial ledgers.",
    challenge:
      "Manual spreadsheet dispatch across regional branches caused double-booked vehicles, unbilled overtime hours, and a 7-day lag in monthly corporate invoicing.",
    architecture:
      "Built a multi-tenant .NET / ASP.NET Core & SQL Server ERP enforcing strict branch-level data isolation, automated tariff rules, and live fleet availability boards.",
    outcomes: [
      "Eliminated vehicle scheduling conflicts across multi-city branches",
      "Compressed corporate invoicing cycle from 7 days to same-day generation",
      "Full financial audit trail across reservations, fuel logs, and maintenance",
    ],
    stack: [".NET 8 / ASP.NET Core", "SQL Server", "Angular", "Docker", "Microsoft Azure"],
  },
  {
    slug: "omnichannel-retail-pos-suite",
    title: "Touch-First Retail POS & Omnichannel Commerce Suite",
    clientRegion: "Pakistan & GCC",
    industry: "Retail & Specialty Commerce",
    metricBadge: "40% Faster Checkout",
    summary:
      "Delivered an integrated touch-screen Point of Sale, barcode warehouse system, mobile app, and web storefront for high-volume multi-outlet retail operations.",
    challenge:
      "Peak-hour counter queues and disconnected online vs. in-store stock caused overselling on fast-moving items and manual end-of-day cash reconciliation discrepancies.",
    architecture:
      "Created a responsive touch-first POS terminal with instant barcode & weight-scale support backed by a centralized ASP.NET Core & PostgreSQL stock ledger synced to Next.js e-commerce.",
    outcomes: [
      "40% faster checkout throughput during peak seasonal demand",
      "Real-time inventory synchronization across physical outlets and online store",
      "Automated daily branch Z-reports and item-level margin analytics",
    ],
    stack: ["Next.js", "ASP.NET Core", "PostgreSQL", "Tailwind CSS", "Barcode / ESC-POS"],
  },
];

export const insightsData: InsightArticle[] = [
  {
    slug: "architecting-multi-tenant-erp-systems",
    title: "Architecting Multi-Tenant ERP Systems for Regional Expansion",
    category: "Enterprise Architecture",
    readTime: "6 min read",
    publishedAt: "November 2026",
    excerpt:
      "Database isolation patterns, branch-level RBAC strategies, and multi-currency ledger designs required when scaling an ERP across UAE, Saudi, and South Asian markets.",
    author: "Ali Raza Tahir",
    authorRole: "Principal Solution Architect, SheikhGo Technologies",
    sections: [
      {
        heading: "Selecting the Right Tenant & Branch Isolation Model",
        body: "When building ERP platforms serving multiple legal entities or regional branches, row-level tenant isolation backed by composite tenant-and-branch indexes provides the optimal balance between operational cost and strict governance. Every repository query and background worker must enforce tenant context automatically.",
      },
      {
        heading: "Designing Multi-Currency & Tax-Ready Financial Ledgers",
        body: "Cross-border expansion across GCC and South Asian jurisdictions requires immutable ledger entries capturing both transaction currency and base reporting currency at the exact posting rate, paired with configurable VAT/GST calculation rules.",
      },
      {
        heading: "Zero-Downtime Migrations for Live Operations",
        body: "Operational ERPs cannot afford prolonged weekend downtime. Applying expand-and-contract schema migrations alongside containerized blue-green releases ensures dispatchers and POS terminals operate continuously.",
      },
    ],
  },
  {
    slug: "ingesting-gt06-gps-telemetry-at-scale",
    title: "Ingesting Raw GT06 GPS Telemetry at Scale Without Dropping Packets",
    category: "IoT & Fleet Engineering",
    readTime: "7 min read",
    publishedAt: "October 2026",
    excerpt:
      "Engineering lessons from SheikhGo Nexus: handling persistent TCP sockets, binary CRC-ITU validation, heartbeat ACK timing, and real-time geofence evaluation.",
    author: "SheikhGo Engineering Team",
    authorRole: "IoT & Telemetry Practice",
    sections: [
      {
        heading: "Why Binary TCP Protocols Demand Stateful Edge Listeners",
        body: "Unlike REST webhooks, hardware trackers such as Jimi One and SinoTrack maintain persistent cellular TCP sockets, transmitting compact hexadecimal frames (login 0x01, heartbeat 0x13, GPS location 0x12/0x22). Missing a prompt 5-byte ACK forces devices to drop and reconnect repeatedly.",
      },
      {
        heading: "Decoupling Socket Ingestion from Alert Evaluation",
        body: "Our architecture separates lightweight asynchronous socket listeners from downstream workers via Redis streams. This guarantees millisecond packet acknowledgment while geofence checks, ignition alerts, and SMS gateways scale independently.",
      },
    ],
  },
  {
    slug: "pragmatic-ai-integration-for-enterprise-workflows",
    title: "Pragmatic AI Integration: Moving Beyond Chatbots in Operations",
    category: "Applied AI",
    readTime: "5 min read",
    publishedAt: "September 2026",
    excerpt:
      "Where applied AI delivers measurable ROI today—from automated fleet anomaly summaries and invoice reconciliation to structured document extraction.",
    author: "Ali Raza Tahir",
    authorRole: "Principal Solution Architect, SheikhGo Technologies",
    sections: [
      {
        heading: "Grounded Intelligence Over Generic Wrappers",
        body: "Enterprise operators do not need another isolated chat box. High-value AI embeds directly into existing operational workflows—flagging abnormal idle fuel consumption, summarizing driver compliance exceptions, or validating supplier bills against purchase orders.",
      },
      {
        heading: "Hybrid Cloud & Private Inference Governance",
        body: "By abstracting model providers behind a unified internal gateway, organizations can route sensitive financial or telemetry payloads to private models while leveraging frontier APIs for complex reasoning.",
      },
    ],
  },
];
