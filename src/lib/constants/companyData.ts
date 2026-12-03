export interface ServiceDetail {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  image: string;
  iconName:
    | "BrainCircuit"
    | "Code2"
    | "Globe"
    | "Smartphone"
    | "Boxes"
    | "Radar"
    | "CloudCog"
    | "Compass";
  challenges: { title: string; description: string }[];
  solutions: { title: string; description: string }[];
  features: string[];
  techStack: string[];
  benefits: { title: string; description: string }[];
}

export interface ProductDetail {
  id: string;
  name: string;
  badge: string;
  isFlagship?: boolean;
  tagline: string;
  description: string;
  image: string;
  highlights: string[];
  modules: { title: string; description: string }[];
  techStack: string[];
}

export interface IndustryDetail {
  id: string;
  name: string;
  tag: string;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  expectedValue: string;
  capabilities: string[];
}

export interface TechGroup {
  id: string;
  label: string;
  subtitle: string;
  technologies: {
    name: string;
    role: string;
    badge: string;
  }[];
}

export interface ProcessStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export const verifiedCompanyMetrics = [
  {
    id: "experience",
    value: 8,
    prefix: "",
    suffix: "+",
    decimals: 0,
    label: "Years Engineering Leadership",
    detail: "Enterprise, public-sector & GCC delivery pedigree",
  },
  {
    id: "telemetry",
    value: 2,
    prefix: "< ",
    suffix: "s",
    decimals: 0,
    label: "Live Telemetry Ingestion",
    detail: "Stateful GT06 TCP socket to live command map",
  },
  {
    id: "uptime",
    value: 99.9,
    prefix: "",
    suffix: "%",
    decimals: 1,
    label: "Cloud & Telemetry SLA Target",
    detail: "Containerized, observable cloud architectures",
  },
  {
    id: "regions",
    value: 4,
    prefix: "",
    suffix: " Regions",
    decimals: 0,
    label: "Global Delivery Footprint",
    detail: "UAE · Saudi Arabia · Europe · Pakistan HQ",
  },
];

export const servicesCatalog: ServiceDetail[] = [
  {
    slug: "ai-machine-learning",
    number: "01",
    title: "AI & Machine Learning Solutions",
    shortTitle: "AI & Machine Learning",
    category: "Applied Intelligence",
    tagline: "Embed practical, governed intelligence directly into enterprise operations.",
    shortDescription:
      "Applied LLM workflows, predictive diagnostics, intelligent document processing, and hybrid cloud or private Ollama inference pipelines.",
    overview:
      "SheikhGo Technologies engineers production-grade AI systems designed around real operational workflows rather than generic chat wrappers. From Azure OpenAI and OpenAI orchestration to private on-premise Ollama deployments and telemetry anomaly detection, we connect structured enterprise data with governed machine intelligence.",
    image: "/images/services/ai-machine-learning.webp",
    iconName: "BrainCircuit",
    challenges: [
      {
        title: "Manual Operational Triage",
        description:
          "Teams spend hours reviewing raw logs, invoices, dispatch exceptions, and unstructured documents manually.",
      },
      {
        title: "Data Privacy & Governance Risks",
        description:
          "Sending sensitive financial, clinical, or fleet records to unmonitored public endpoints creates compliance exposure.",
      },
      {
        title: "Disconnected AI Prototypes",
        description:
          "Standalone AI proofs-of-concept fail to integrate with core SQL Server, ERP, or real-time IoT pipelines.",
      },
    ],
    solutions: [
      {
        title: "Workflow-Embedded AI Copilots",
        description:
          "Contextual assistants integrated directly inside ERP, dispatch, and finance dashboards with strict role-based permissions.",
      },
      {
        title: "Predictive Telemetry & Anomaly Engines",
        description:
          "Automated detection of abnormal fuel consumption, prolonged vehicle idling, route deviations, and maintenance intervals.",
      },
      {
        title: "Hybrid & Private Model Routing",
        description:
          "Unified inference gateways supporting OpenAI, Azure OpenAI, and self-hosted Ollama models for sensitive workloads.",
      },
    ],
    features: [
      "Retrieval-Augmented Generation (RAG) over enterprise knowledge bases",
      "Automated invoice, contract & document data extraction",
      "Predictive fleet maintenance & fuel anomaly diagnostics",
      "Private local LLM deployment using Ollama & containerized gateways",
      "Audit logging, prompt guardrails & token cost governance",
      "Seamless REST & event-stream integration with .NET and Python backends",
    ],
    techStack: ["OpenAI", "Azure OpenAI", "Ollama", "Python", ".NET 8", "PostgreSQL / pgvector", "Redis"],
    benefits: [
      {
        title: "Faster Operational Decisions",
        description: "Surface actionable exception summaries to managers in real time.",
      },
      {
        title: "Enterprise Data Sovereignty",
        description: "Keep sensitive corporate records protected via Azure private endpoints or self-hosted models.",
      },
      {
        title: "Seamless ERP Integration",
        description: "AI outputs trigger verified workflows across your existing business platforms.",
      },
    ],
  },
  {
    slug: "software-development",
    number: "02",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    category: "Core Engineering",
    tagline: "Mission-critical backend architectures and bespoke enterprise applications.",
    shortDescription:
      "Scalable, domain-driven custom software engineered on C#, .NET, ASP.NET Core, Python, and enterprise relational databases.",
    overview:
      "Off-the-shelf software rarely fits complex multi-branch operations. We architect and deliver custom enterprise software tailored to your exact domain rules, approval hierarchies, and integration ecosystem—complete with full documentation and intellectual property ownership.",
    image: "/images/services/software-development.webp",
    iconName: "Code2",
    challenges: [
      {
        title: "Rigid Off-the-Shelf Software",
        description:
          "Generic SaaS tools force teams into awkward manual workarounds and expensive per-seat licensing.",
      },
      {
        title: "Legacy Technical Debt",
        description:
          "Aging monolithic applications slow down feature releases and create reliability bottlenecks under peak load.",
      },
      {
        title: "Fragmented Data Silos",
        description:
          "Departments operate on disconnected spreadsheets and isolated databases without a single source of truth.",
      },
    ],
    solutions: [
      {
        title: "Domain-Driven Backend Systems",
        description:
          "Clean, modular C# / ASP.NET Core and Python services built with strict separation of concerns and automated testing.",
      },
      {
        title: "Enterprise API & Middleware Hubs",
        description:
          "Secure REST, GraphQL, and WebSocket gateways uniting payment providers, SMS/WhatsApp channels, and accounting suites.",
      },
      {
        title: "Legacy Platform Modernization",
        description:
          "Phased refactoring of legacy desktop or web systems into modern cloud-ready architectures without operational disruption.",
      },
    ],
    features: [
      "Clean Architecture & Domain-Driven Design (DDD) foundations",
      "High-concurrency background workers & scheduled job engines",
      "Granular Role-Based Access Control (RBAC) & immutable audit trails",
      "SQL Server, Oracle & PostgreSQL schema modeling and query tuning",
      "Comprehensive OpenAPI / Swagger documentation",
      "Full source-code repository & intellectual property ownership",
    ],
    techStack: ["C#", ".NET 8", "ASP.NET Core", "SQL Server", "Oracle", "Python", "Docker"],
    benefits: [
      {
        title: "Built Around Your Workflow",
        description: "Software adapts to your competitive business logic rather than restricting it.",
      },
      {
        title: "Long-Term Maintainability",
        description: "Strongly typed codebases and clear architectural boundaries reduce future maintenance overhead.",
      },
      {
        title: "Zero Per-User License Lock-In",
        description: "Scale branches and internal users without escalating third-party SaaS fees.",
      },
    ],
  },
  {
    slug: "web-development",
    number: "03",
    title: "Web Development",
    shortTitle: "Web Development",
    category: "Digital Platforms",
    tagline: "High-performance web portals, B2B platforms, and executive command centers.",
    shortDescription:
      "Fast, accessible, SEO-engineered web applications built with Next.js, React, Angular, and TypeScript.",
    overview:
      "We engineer modern web applications ranging from high-converting corporate ecosystems and B2B booking portals to real-time operational command dashboards. Every interface is crafted for speed, accessibility, responsive clarity, and Core Web Vitals excellence.",
    image: "/images/services/web-development.webp",
    iconName: "Globe",
    challenges: [
      {
        title: "Slow, Outdated Web Portals",
        description:
          "Sluggish page loads and clunky UI patterns erode enterprise credibility and hurt search visibility.",
      },
      {
        title: "Complex Real-Time State",
        description:
          "Dashboards streaming live telemetry, bookings, or multi-branch stock struggle with browser responsiveness.",
      },
      {
        title: "Inconsistent Cross-Device UX",
        description:
          "Interfaces break down across tablets, widescreen dispatch monitors, and mobile browsers.",
      },
    ],
    solutions: [
      {
        title: "Next.js & React Web Applications",
        description:
          "Server-rendered and hybrid web portals delivering instant navigation, dynamic SEO metadata, and edge performance.",
      },
      {
        title: "Modular Angular Enterprise Frontends",
        description:
          "Structured, form-intensive enterprise workspaces engineered for multi-module ERP and financial operations.",
      },
      {
        title: "Real-Time Operational Dashboards",
        description:
          "WebSocket-driven analytics boards, geospatial maps, and touch-friendly POS web terminals.",
      },
    ],
    features: [
      "Server-Side Rendering (SSR) & Static Generation (SSG) with Next.js",
      "Strict TypeScript component systems & reusable design tokens",
      "Real-time WebSocket data visualization & interactive maps",
      "WCAG-aligned keyboard navigation & semantic HTML",
      "Enterprise authentication (SSO, OAuth2, JWT, multi-tenant sessions)",
      "Core Web Vitals & technical SEO optimization",
    ],
    techStack: ["Next.js", "React", "Angular", "TypeScript", "Tailwind CSS", "REST / WebSockets"],
    benefits: [
      {
        title: "Superior User Adoption",
        description: "Intuitive, responsive interfaces shorten staff training time and elevate customer trust.",
      },
      {
        title: "Search & Conversion Ready",
        description: "Semantic architecture and fast rendering strengthen organic discoverability.",
      },
      {
        title: "Unified Design System",
        description: "Reusable UI components accelerate future feature rollouts across portals.",
      },
    ],
  },
  {
    slug: "mobile-development",
    number: "04",
    title: "Mobile App Development",
    shortTitle: "Mobile Development",
    category: "Enterprise Mobility",
    tagline: "Cross-platform iOS and Android apps connecting field teams and customers.",
    shortDescription:
      "Sleek, resilient mobile applications built with Flutter and Xamarin for drivers, field sales, executives, and consumers.",
    overview:
      "Modern operations extend far beyond the office desk. We build high-reliability iOS and Android mobile applications using Flutter and .NET/Xamarin—empowering fleet drivers, field-sales agents, clinical staff, and retail customers with live synchronization and offline-tolerant workflows.",
    image: "/images/services/mobile-development.webp",
    iconName: "Smartphone",
    challenges: [
      {
        title: "Field & Dispatch Blind Spots",
        description:
          "Drivers, technicians, and field reps rely on phone calls and paper slips instead of live mobile workflows.",
      },
      {
        title: "Dual-Codebase Maintenance Cost",
        description:
          "Maintaining separate native iOS and Android teams doubles development timelines and feature drift.",
      },
      {
        title: "Unreliable Connectivity in the Field",
        description:
          "Mobile apps fail when vehicles or field agents pass through low-signal zones.",
      },
    ],
    solutions: [
      {
        title: "Cross-Platform Flutter & .NET Mobile Apps",
        description:
          "Native-speed iOS and Android experiences delivered from a unified, maintainable codebase.",
      },
      {
        title: "Driver, Field-Sales & Operations Companions",
        description:
          "Role-specific apps featuring live GPS trip tracking, attendance check-in, digital proof-of-delivery, and barcode scanning.",
      },
      {
        title: "Customer Booking & E-Commerce Apps",
        description:
          "Polished consumer apps with instant push notifications, order tracking, and secure payment flows.",
      },
    ],
    features: [
      "Unified iOS & Android delivery with Flutter and Xamarin / .NET MAUI",
      "Background GPS location telemetry & trip status updates",
      "Offline-resilient local storage with automatic queue synchronization",
      "Biometric login, push notifications & WhatsApp deep-linking",
      "Camera barcode / QR scanning & digital signature capture",
      "App Store & Google Play release management",
    ],
    techStack: ["Flutter", "Dart", "Xamarin / .NET", "REST APIs", "WebSockets", "Firebase / Push"],
    benefits: [
      {
        title: "Faster Cross-Platform Launch",
        description: "Ship synchronized feature updates across iOS and Android simultaneously.",
      },
      {
        title: "Real-Time Field Visibility",
        description: "Capture trip milestones, orders, and inspections directly at the point of work.",
      },
      {
        title: "Seamless ERP Sync",
        description: "Every mobile action updates central dispatch, inventory, and billing ledgers instantly.",
      },
    ],
  },
  {
    slug: "erp-solutions",
    number: "05",
    title: "Enterprise ERP Solutions",
    shortTitle: "Enterprise ERP",
    category: "Business Systems",
    tagline: "Composable, multi-tenant ERP platforms unifying finance, operations, and branches.",
    shortDescription:
      "Custom multi-branch ERP ecosystems governing finance, procurement, inventory, HR, contracts, and automated billing.",
    overview:
      "We design and implement modular Enterprise Resource Planning (ERP) systems built around multi-entity and multi-branch governance. Powered by .NET, SQL Server, Oracle, and modern web frontends, our ERP platforms unify operational dispatch, inventory, corporate contracts, and tax-ready financial ledgers.",
    image: "/images/services/erp-solutions.webp",
    iconName: "Boxes",
    challenges: [
      {
        title: "Multi-Branch Reconciliation Delays",
        description:
          "Consolidating revenue, stock transfers, and expenses across regional branches takes days of spreadsheet work.",
      },
      {
        title: "Complex Contract & Tariff Rules",
        description:
          "Corporate billing involves custom rate cards, overtime rules, multi-currency ledgers, and regional VAT/GST compliance.",
      },
      {
        title: "Weak Access & Audit Controls",
        description:
          "Growing organizations need strict branch isolation and approval workflows to prevent revenue leakage.",
      },
    ],
    solutions: [
      {
        title: "Multi-Tenant & Multi-Branch Core",
        description:
          "Row- and schema-level isolation enabling holding groups and regional branches to operate securely on one platform.",
      },
      {
        title: "Automated Financial & Tariff Engines",
        description:
          "Configurable contract pricing, automated invoicing, multi-currency posting, and real-time P&L reporting.",
      },
      {
        title: "Integrated Inventory, POS & Procurement",
        description:
          "End-to-end stock visibility from supplier purchase orders and central warehouses to retail counters.",
      },
    ],
    features: [
      "Multi-company, multi-branch & multi-currency ledger architecture",
      "Automated corporate invoicing, receivables & VAT/tax rules",
      "Central warehouse, batch/expiry & branch stock transfer control",
      "HR, attendance, roster & payroll workflow modules",
      "Granular approval matrices & complete compliance audit logs",
      "Executive KPI, cash-flow & branch profitability dashboards",
    ],
    techStack: [".NET 8", "ASP.NET Core", "C#", "SQL Server", "Oracle", "Angular", "React"],
    benefits: [
      {
        title: "Single Source of Operational Truth",
        description: "Eliminate duplicate data entry across finance, warehouse, and branch teams.",
      },
      {
        title: "Accelerated Billing Cycles",
        description: "Generate accurate corporate invoices directly from verified operational logs.",
      },
      {
        title: "Audit-Ready Governance",
        description: "Track every approval, ledger entry, and stock movement with user-level traceability.",
      },
    ],
  },
  {
    slug: "fleet-management",
    number: "06",
    title: "Fleet Management & GPS Tracking",
    shortTitle: "Fleet & GPS Tracking",
    category: "IoT & Telematics",
    tagline: "Real-time hardware GPS telemetry, fleet ERP workflows, and AI route intelligence.",
    shortDescription:
      "End-to-end commercial fleet tracking, GT06 hardware socket ingestion, fuel monitoring, maintenance, and dispatch control.",
    overview:
      "Anchored by our flagship SheikhGo Nexus platform, we engineer high-concurrency GPS tracking and fleet management ecosystems. We connect directly to commercial GPS trackers over binary TCP sockets, pairing live vehicle telemetry with driver rosters, fuel cost control, preventive maintenance, and corporate trip billing.",
    image: "/images/services/fleet-management.webp",
    iconName: "Radar",
    challenges: [
      {
        title: "Delayed or Fragmented Vehicle Tracking",
        description:
          "Third-party tracker portals suffer from lag, dropped packets, and zero integration with dispatch or billing.",
      },
      {
        title: "Uncontrolled Fuel & Idle Costs",
        description:
          "Unauthorized detours, excessive engine idling, and unverified fuel logs erode fleet operating margins.",
      },
      {
        title: "Reactive Vehicle Breakdowns",
        description:
          "Missed oil, tire, and inspection intervals lead to costly roadside downtime and missed SLAs.",
      },
    ],
    solutions: [
      {
        title: "Direct Binary GPS Socket Ingestion",
        description:
          "Stateful TCP listeners supporting GT06-protocol hardware (Jimi One, SinoTrack, Teltonika) with sub-2-second updates.",
      },
      {
        title: "Instant Exception & Tamper Alerting",
        description:
          "Automated SMS, WhatsApp, and command-center alerts for ignition events, geofence breaches, overspeeding, and power cuts.",
      },
      {
        title: "Unified Trip, Fuel & Maintenance ERP",
        description:
          "Complete lifecycle tracking of vehicles, drivers, trip sheets, fuel consumption, and service schedules.",
      },
    ],
    features: [
      "Live geospatial fleet map with vehicle clustering & trip history replay",
      "Direct GT06 & multi-protocol GPS hardware integration",
      "Geofencing, ignition on/off, overspeed & tamper SMS/WhatsApp alerts",
      "Driver roster, attendance & safety behavior scoring",
      "Fuel log reconciliation & idle-burn anomaly detection",
      "Preventive maintenance alerts & document expiry tracking",
    ],
    techStack: ["Python", "Django", ".NET Worker Services", "GT06 TCP", "Redis Streams", "PostgreSQL", "Next.js"],
    benefits: [
      {
        title: "Complete Fleet Visibility",
        description: "Monitor live vehicle locations, ignition states, and active trips from desktop or mobile.",
      },
      {
        title: "Disciplined Cost Control",
        description: "Curb idle fuel waste, unauthorized vehicle usage, and unscheduled maintenance.",
      },
      {
        title: "Hardware-to-Invoice Integration",
        description: "Link live GPS mileage and trip completion directly to corporate client billing.",
      },
    ],
  },
  {
    slug: "cloud-devops",
    number: "07",
    title: "Cloud & DevOps Solutions",
    shortTitle: "Cloud & DevOps",
    category: "Cloud Infrastructure",
    tagline: "Resilient cloud architectures, Docker containerization, and zero-downtime CI/CD.",
    shortDescription:
      "Enterprise cloud engineering across Microsoft Azure and AWS with automated CI/CD pipelines, Docker, and 24/7 observability.",
    overview:
      "Reliable software requires resilient infrastructure. We design, migrate, and manage cloud environments across Microsoft Azure, AWS, and hardened Linux servers—implementing reproducible Docker runtimes, automated CI/CD release gates, database scaling, and proactive health monitoring.",
    image: "/images/services/cloud-devops.webp",
    iconName: "CloudCog",
    challenges: [
      {
        title: "Fragile Manual Deployments",
        description:
          "Manual server uploads cause configuration drift, release anxiety, and unexpected production outages.",
      },
      {
        title: "Database & Traffic Bottlenecks",
        description:
          "Unoptimized SQL queries and single-node servers stall during peak business hours or telemetry spikes.",
      },
      {
        title: "Security & Backup Gaps",
        description:
          "Lack of automated encrypted backups, SSL/TLS hardening, and uptime alerting puts business continuity at risk.",
      },
    ],
    solutions: [
      {
        title: "Azure & AWS Cloud Architecture",
        description:
          "Right-sized, cost-governed cloud topologies engineered for high availability, network isolation, and regional compliance.",
      },
      {
        title: "Containerization & Automated CI/CD",
        description:
          "Dockerized microservices and automated GitHub Actions / Azure DevOps pipelines with zero-downtime deployments.",
      },
      {
        title: "Database Tuning & Disaster Recovery",
        description:
          "SQL Server and PostgreSQL indexing, read-replica scaling, automated point-in-time backups, and health telemetry.",
      },
    ],
    features: [
      "Microsoft Azure & Amazon Web Services (AWS) cloud architecture",
      "Docker containerization & Linux / Nginx reverse-proxy orchestration",
      "Automated CI/CD build, lint, test & blue-green release pipelines",
      "SQL Server, Oracle & PostgreSQL performance optimization",
      "SSL/TLS security hardening, WAF rules & secrets management",
      "Centralized logging, uptime telemetry & disaster recovery drills",
    ],
    techStack: ["Microsoft Azure", "AWS", "Docker", "CI/CD", "GitHub Actions", "Linux / Nginx", "Redis"],
    benefits: [
      {
        title: "Predictable, Zero-Downtime Releases",
        description: "Ship improvements confidently during business hours without interrupting active users.",
      },
      {
        title: "Optimized Cloud Spend",
        description: "Right-sized compute and tuned queries prevent runaway cloud infrastructure bills.",
      },
      {
        title: "Hardened Business Continuity",
        description: "Automated backups and proactive alerting safeguard mission-critical operations.",
      },
    ],
  },
  {
    slug: "it-consultancy",
    number: "08",
    title: "IT Consultancy & Digital Transformation",
    shortTitle: "IT Consultancy",
    category: "Strategy & Architecture",
    tagline: "Principal-level solution architecture, BRD blueprints, and digital transformation roadmaps.",
    shortDescription:
      "De-risk complex technology investments with C4 architecture blueprints, BRDs, legacy audits, and transformation strategy.",
    overview:
      "Successful enterprise software starts long before the first line of code is written. Led by principal solution architects with over 8 years of GCC, European, and South Asian delivery experience, our consultancy practice aligns technology roadmaps with commercial ROI through rigorous discovery, Business Requirement Documents (BRDs), and system architecture blueprints.",
    image: "/images/services/it-consultancy.webp",
    iconName: "Compass",
    challenges: [
      {
        title: "Unclear Scope & Budget Overruns",
        description:
          "Jumping straight into coding without documented requirements leads to scope creep and missed expectations.",
      },
      {
        title: "Architectural Bottlenecks",
        description:
          "Poor early decisions in multi-tenancy, schema design, or API boundaries force expensive rewrites later.",
      },
      {
        title: "Stalled Digital Transformation",
        description:
          "Leadership teams struggle to sequence ERP, cloud, and AI initiatives without disrupting daily operations.",
      },
    ],
    solutions: [
      {
        title: "Technical Discovery & BRD Engineering",
        description:
          "Comprehensive stakeholder workshops producing clear Business Requirement Documents, user stories, and acceptance criteria.",
      },
      {
        title: "C4 System & Database Architecture",
        description:
          "Detailed C4 diagrams, Entity-Relationship Diagrams (ERDs), RBAC matrices, and OpenAPI integration contracts.",
      },
      {
        title: "Phased Digital Transformation Advisory",
        description:
          "Pragmatic modernization roadmaps Audit-evaluating legacy codebases, security posture, and build-vs-buy trade-offs.",
      },
    ],
    features: [
      "End-to-end Business Requirement Documents (BRDs) & functional specs",
      "C4 system architecture modeling & database ERD blueprints",
      "Legacy codebase scalability, security (OWASP) & tech-debt audits",
      "Phased enterprise digital transformation roadmaps",
      "Vendor evaluation, build-vs-buy analysis & TCO modeling",
      "Dedicated fractional CTO / Principal Solution Architect oversight",
    ],
    techStack: ["C4 Architecture", "OpenAPI / Swagger", "OWASP ASVS", "ERD Modeling", "Agile / Scrum", "Cloud FinOps"],
    benefits: [
      {
        title: "De-Risked Technology Investment",
        description: "Validate scope, architecture, and milestones before committing major engineering budgets.",
      },
      {
        title: "Executive & Engineering Alignment",
        description: "Bridge business stakeholders and engineering squads with unambiguous documentation.",
      },
      {
        title: "Future-Proof Scalability",
        description: "Architectures designed from day one for multi-branch growth and AI readiness.",
      },
    ],
  },
];

export const productsCatalog: ProductDetail[] = [
  {
    id: "sheikhgo-nexus",
    name: "SheikhGo Nexus",
    badge: "Flagship Enterprise Platform",
    isFlagship: true,
    tagline: "Intelligent Fleet Management. Complete Operational Control.",
    description:
      "Our flagship enterprise Fleet Management and GPS Tracking ERP—uniting direct binary GPS hardware socket ingestion, real-time geospatial command centers, instant SMS/WhatsApp exception alerts, driver mobile workflows, and AI fleet diagnostics inside a secure multi-tenant platform.",
    image: "/images/products/nexus-command-center.webp",
    highlights: [
      "Sub-2-second live GT06 binary TCP telemetry ingestion (Jimi One, SinoTrack & multi-protocol)",
      "Instant SMS, WhatsApp & dashboard alerts for ignition, geofence, overspeed & power-cut tamper",
      "Complete vehicle, driver, trip, fuel, maintenance & corporate billing ERP lifecycle",
      "Companion SheikhGo Driver mobile workflow & multi-tenant branch hierarchy",
    ],
    modules: [
      {
        title: "Real-Time GPS Tracking",
        description: "Live geospatial tracking, ignition state, speed vectors, and historical route playback.",
      },
      {
        title: "Vehicle Management",
        description: "Centralized vehicle profiles, registration/insurance expiry alerts, and allocation status.",
      },
      {
        title: "Driver Management",
        description: "Chauffeur rosters, attendance logs, license compliance, and driving behavior scoring.",
      },
      {
        title: "Fuel Monitoring",
        description: "Fuel refill logs, mileage-to-fuel reconciliation, and excessive idle-burn detection.",
      },
      {
        title: "Maintenance Management",
        description: "Odometer- and date-triggered preventive service schedules, workshop logs, and parts cost tracking.",
      },
      {
        title: "Route Optimization",
        description: "Geofence corridors, waypoint adherence, and route deviation alerting for dispatch teams.",
      },
      {
        title: "Fleet Analytics",
        description: "Utilization ratios, cost-per-kilometer insights, and AI-generated operational anomaly summaries.",
      },
      {
        title: "Trip Management",
        description: "End-to-end trip dispatch, digital trip sheets, passenger/cargo manifests, and automated invoicing.",
      },
    ],
    techStack: ["Python", "Django", ".NET 8", "GT06 TCP Socket", "Redis Streams", "PostgreSQL", "Next.js", "Flutter"],
  },
  {
    id: "fleet-erp",
    name: "SheikhGo Fleet ERP",
    badge: "Commercial Transport Core",
    tagline: "Multi-branch fleet financials, contracts, workshop inventory, and corporate billing.",
    description:
      "Purpose-built for commercial transport operators, logistics carriers, and corporate vehicle leasing enterprises requiring tight integration between dispatch operations, workshop spare parts, and multi-branch accounting ledgers.",
    image: "/images/products/nexus-fleet-ecosystem.webp",
    highlights: [
      "Multi-branch corporate leasing & long-term transport contract tariff engine",
      "Automated overtime, toll, fuel surcharge & VAT-compliant invoice generation",
      "Workshop job cards, tire/battery serial tracking & spare-parts inventory",
      "Vehicle-level P&L profitability & receivables aging dashboards",
    ],
    modules: [
      {
        title: "Contract & Tariff Engine",
        description: "Flexible daily, monthly, per-km, and slab-based corporate billing templates.",
      },
      {
        title: "Workshop & Spare Parts",
        description: "Job card workflows, vendor procurement, and per-vehicle maintenance ledger.",
      },
      {
        title: "Multi-Branch Finance",
        description: "Automated client invoicing, driver allowances, and branch-isolated financial reporting.",
      },
    ],
    techStack: [".NET 8 / ASP.NET Core", "C#", "SQL Server", "Angular / React", "Docker"],
  },
  {
    id: "travel-management",
    name: "Travel Management Solutions",
    badge: "Mobility & Tourism ERP",
    tagline: "Conflict-free reservations, chauffeur dispatch, itinerary orchestration, and B2B portals.",
    description:
      "Engineered for travel agencies, tour operators, airport transfer networks, and corporate mobility desks managing multi-city itineraries, supplier fleets, and VIP passenger schedules.",
    image: "/images/industries/travel-tourism.webp",
    highlights: [
      "Centralized reservation calendar & conflict-free multi-city vehicle/chauffeur dispatch",
      "B2B corporate travel desk portals & supplier rate-card aggregation",
      "Automated WhatsApp & SMS passenger itinerary and driver assignment notifications",
      "Multi-currency package costing, agent commissions & supplier settlement ledgers",
    ],
    modules: [
      {
        title: "Reservation & Dispatch Board",
        description: "Visual availability matrix preventing double-bookings across branches and vehicle classes.",
      },
      {
        title: "Traveler & Chauffeur Alerts",
        description: "Automated pickup confirmations, flight/schedule updates, and live trip status links.",
      },
      {
        title: "Agency & Corporate Billing",
        description: "Multi-currency vouchers, B2B credit limits, and automated monthly corporate statements.",
      },
    ],
    techStack: ["ASP.NET Core", "Next.js", "TypeScript", "SQL Server", "WhatsApp / SMS APIs"],
  },
  {
    id: "custom-enterprise-systems",
    name: "Custom Enterprise Systems & Touch POS",
    badge: "Bespoke Platforms & Commerce",
    tagline: "Tailored multi-tenant ERPs, omnichannel Touch POS suites, and workflow automation.",
    description:
      "From high-speed touch-screen Point of Sale terminals synchronized with central warehouses and Next.js e-commerce storefronts to bespoke healthcare, construction, and distribution ERPs engineered around your exact operational blueprint.",
    image: "/images/services/erp-solutions.webp",
    highlights: [
      "Touch-first retail POS terminals with barcode scanner, weight-scale & ESC-POS receipt support",
      "Real-time inventory sync across physical branches, central warehouses & online storefronts",
      "Custom departmental portals with strict RBAC, audit trails & executive analytics",
      "Full intellectual property transfer & scalable cloud or hybrid deployment",
    ],
    modules: [
      {
        title: "Omnichannel Touch POS",
        description: "Fast counter checkout, batch/expiry tracking, and automated daily Z-report reconciliation.",
      },
      {
        title: "Warehouse & Supply Chain",
        description: "Purchase orders, bill-of-materials (BOM), inter-branch stock transfers, and margin tracking.",
      },
      {
        title: "Bespoke Domain Portals",
        description: "Tailored operational modules built on .NET, React, Next.js, and enterprise SQL databases.",
      },
    ],
    techStack: ["Next.js", "ASP.NET Core", "PostgreSQL", "SQL Server", "Flutter", "Tailwind CSS"],
  },
];

export const industriesCatalog: IndustryDetail[] = [
  {
    id: "transportation-logistics",
    name: "Transportation & Logistics",
    tag: "Core Specialization",
    image: "/images/products/nexus-fleet-ecosystem.webp",
    summary:
      "Digitize commercial trucking, cargo distribution, and corporate fleets with live GPS telemetry, dispatch automation, and fuel cost governance.",
    challenge:
      "Fleet operators contend with blind spots after dispatch, delayed tamper or overspeed alerts, idle fuel waste, and manual spreadsheet trip reconciliation across branches.",
    solution:
      "SheikhGo Nexus and our Fleet ERP unify direct GT06 GPS socket tracking, automated geofence/ignition WhatsApp alerts, preventive maintenance, and contract-linked trip invoicing.",
    expectedValue:
      "Continuous real-time visibility across every vehicle, tighter control over fuel and maintenance expenses, and faster, audit-ready trip billing.",
    capabilities: [
      "Sub-2s live GPS tracking & historical route playback",
      "Automated geofence, ignition, overspeed & power-cut alerts",
      "Fuel reconciliation, driver rosters & preventive maintenance",
    ],
  },
  {
    id: "travel-tourism",
    name: "Travel & Tourism",
    tag: "Mobility & Booking ERP",
    image: "/images/industries/travel-tourism.webp",
    summary:
      "Orchestrate multi-city bookings, airport transfers, tour packages, and corporate transport contracts on a single conflict-free platform.",
    challenge:
      "High-volume travel desks suffer from double-booked vehicles, manual chauffeur coordination, unbilled overtime, and fragmented multi-currency supplier settlements.",
    solution:
      "Centralized reservation and dispatch boards paired with B2B booking portals, automated WhatsApp traveler alerts, and multi-currency tariff & commission ledgers.",
    expectedValue:
      "Elimination of scheduling conflicts, streamlined passenger communication, and accurate same-day corporate and agency billing.",
    capabilities: [
      "Visual multi-branch vehicle & chauffeur dispatch matrix",
      "Automated SMS & WhatsApp passenger itinerary updates",
      "Multi-currency B2B contracts, vouchers & commission ledgers",
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare",
    tag: "Clinical & Diagnostic Systems",
    image: "/images/industries/healthcare.webp",
    summary:
      "Secure, role-governed digital platforms for multi-clinic networks, diagnostic laboratories, medical supply chains, and patient engagement.",
    challenge:
      "Multi-branch clinics and diagnostic centers face fragmented patient scheduling, manual report distribution, and poor visibility into medical consumable expiry and stock.",
    solution:
      "Encrypted role-based clinical, laboratory, and administrative portals featuring automated SMS/WhatsApp lab report notifications and batch-tracked inventory control.",
    expectedValue:
      "Smoother patient appointment journeys, faster digital diagnostic delivery, and strict governance over clinical stock and branch billing.",
    capabilities: [
      "Role-based patient scheduling, EMR & lab workflow portals",
      "Encrypted digital report delivery via WhatsApp & web",
      "Lot/expiry medical inventory & multi-clinic revenue ledgers",
    ],
  },
  {
    id: "construction",
    name: "Construction",
    tag: "Equipment & Project Control",
    image: "/images/industries/construction.webp",
    summary:
      "Unify heavy machinery GPS telematics, site material procurement, subcontractor milestones, and multi-site cost accounting.",
    challenge:
      "Distributed job sites struggle with unauthorized heavy-equipment usage, fuel pilferage, delayed site material approvals, and cost overruns hidden in disconnected spreadsheets.",
    solution:
      "Geofenced heavy-fleet telemetry combined with multi-project procurement workflows, site store inventory ledgers, and milestone budget tracking.",
    expectedValue:
      "Verified machinery utilization on every site, disciplined procurement approvals, and real-time visibility into project-level cost commitments.",
    capabilities: [
      "Heavy equipment GPS geofencing, engine-hour & fuel tracking",
      "Site material requisitions, PO approvals & GRN workflows",
      "Project-wise cost centers, subcontractor billing & dashboards",
    ],
  },
  {
    id: "retail-ecommerce",
    name: "Retail & E-commerce",
    tag: "Omnichannel & Touch POS",
    image: "/images/industries/retail-ecommerce.webp",
    summary:
      "Synchronize high-speed counter Touch POS terminals, barcode warehouses, mobile shopping apps, and Next.js online storefronts.",
    challenge:
      "Disconnected counter billing and online storefronts lead to oversold items, peak-hour checkout bottlenecks, and manual end-of-day cash reconciliation errors.",
    solution:
      "Touch-optimized retail POS suites with barcode and weight-scale integration backed by a unified real-time warehouse and e-commerce inventory ledger.",
    expectedValue:
      "Rapid counter checkout during peak hours, accurate omnichannel stock availability, and automated daily branch Z-reports and margin analytics.",
    capabilities: [
      "Touch-first POS checkout with barcode & weight-scale support",
      "Live stock sync across retail outlets, warehouse & web store",
      "Automated daily Z-reports, batch expiry & loyalty management",
    ],
  },
  {
    id: "agriculture",
    name: "Agriculture",
    tag: "Agri-Supply & IoT Telemetry",
    image: "/images/industries/agriculture.webp",
    summary:
      "Connect agri-input distribution, cold-chain fleet tracking, crop procurement batching, and field-agent mobile operations.",
    challenge:
      "Agribusinesses and cold-chain distributors face spoilage risk in transit, opaque field-sales credit exposure, and limited traceability from farm procurement to warehouse.",
    solution:
      "IoT-tracked transport logistics, batch and moisture/grade procurement ledgers, and offline-capable mobile apps for field agronomists and territory sales reps.",
    expectedValue:
      "End-to-end batch traceability, protected cold-chain transit schedules, and disciplined territory credit and inventory management.",
    capabilities: [
      "Cold-chain & distribution fleet GPS route & alert telemetry",
      "Crop procurement grading, batch traceability & warehouse stock",
      "Offline-ready field sales ordering & dealer credit enforcement",
    ],
  },
];

export const technologyGroups: TechGroup[] = [
  {
    id: "backend",
    label: "Backend & Databases",
    subtitle: "High-concurrency enterprise servers and transactional data stores",
    technologies: [
      { name: "C#", role: "Strongly-Typed Domain Logic & Worker Services", badge: "C#" },
      { name: ".NET", role: "Enterprise Cross-Platform Runtime (.NET 8)", badge: ".NET" },
      { name: "ASP.NET Core", role: "High-Throughput REST APIs & Microservices", badge: "ASP" },
      { name: "SQL Server", role: "Mission-Critical Financial & ERP Ledgers", badge: "SQL" },
      { name: "Oracle", role: "Enterprise Relational & Legacy Integration", badge: "ORA" },
      { name: "Python & PostgreSQL", role: "GT06 Socket Telemetry & Geospatial Pipelines", badge: "PY" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    subtitle: "Fast, accessible command dashboards and SEO web ecosystems",
    technologies: [
      { name: "React", role: "Interactive Component UI & Live Dashboards", badge: "RCT" },
      { name: "Next.js", role: "SSR/SSG Enterprise Portals & Edge SEO", badge: "NXT" },
      { name: "Angular", role: "Modular Form-Intensive Enterprise ERP Suites", badge: "NG" },
      { name: "TypeScript", role: "End-to-End Type-Safe Frontend Engineering", badge: "TS" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    subtitle: "Cross-platform iOS & Android apps for drivers, field teams, and customers",
    technologies: [
      { name: "Flutter", role: "60fps Cross-Platform iOS & Android Apps", badge: "FLT" },
      { name: "Xamarin", role: ".NET Enterprise Mobile & Field Applications", badge: "XAM" },
    ],
  },
  {
    id: "cloud-devops",
    label: "Cloud & DevOps",
    subtitle: "Containerized runtimes, zero-downtime CI/CD, and hardened cloud ops",
    technologies: [
      { name: "Azure", role: "Enterprise Cloud App Services, SQL & Private AI", badge: "AZR" },
      { name: "AWS", role: "Elastic Compute, Object Storage & Global Networking", badge: "AWS" },
      { name: "Docker", role: "Reproducible Multi-Stage Container Runtimes", badge: "DKR" },
      { name: "CI/CD", role: "Automated Build, Test & Zero-Downtime Releases", badge: "CICD" },
    ],
  },
  {
    id: "ai",
    label: "AI & Intelligence",
    subtitle: "Governed cloud and private inference embedded into business workflows",
    technologies: [
      { name: "OpenAI", role: "Frontier Reasoning, Extraction & Operational Copilots", badge: "OAI" },
      { name: "Azure OpenAI", role: "Enterprise-Governed Private Cloud AI Endpoints", badge: "AZ-AI" },
      { name: "Ollama", role: "Self-Hosted Local LLM Inference & Data Sovereignty", badge: "OLM" },
      { name: "Machine Learning", role: "Telemetry Anomaly, Fuel & Predictive Diagnostics", badge: "ML" },
    ],
  },
];

export const developmentProcess: ProcessStage[] = [
  {
    step: "01",
    title: "Discover",
    subtitle: "Stakeholder Alignment & Domain Audit",
    description:
      "We map your operational workflows, branch structures, hardware/API dependencies, and commercial KPIs to uncover root bottlenecks before proposing solutions.",
    deliverables: ["Stakeholder Discovery Workshops", "Current-State System Audit", "Problem & Opportunity Brief"],
  },
  {
    step: "02",
    title: "Plan",
    subtitle: "BRD Blueprint & Architecture Roadmap",
    description:
      "Principal solution architects author unambiguous Business Requirement Documents (BRDs), multi-tenant database schemas, and fixed-milestone delivery schedules.",
    deliverables: ["Business Requirement Document (BRD)", "C4 System & ERD Blueprints", "Milestone & Sprint Plan"],
  },
  {
    step: "03",
    title: "Design",
    subtitle: "UX Systems & Interactive Prototypes",
    description:
      "We craft intuitive command dashboards, mobile flows, and accessible design systems validated with your operational users prior to full-scale engineering.",
    deliverables: ["Interactive UI/UX Prototypes", "Design System & Component Tokens", "API Contract Definitions"],
  },
  {
    step: "04",
    title: "Develop",
    subtitle: "Agile Full-Stack & Telemetry Sprints",
    description:
      "Senior engineers build strongly typed backend services, web/mobile interfaces, and AI/IoT pipelines in iterative sprints with weekly staging demonstrations.",
    deliverables: ["Clean Production Codebase", "Weekly Staging Releases", "Automated Unit & API Tests"],
  },
  {
    step: "05",
    title: "Deploy",
    subtitle: "QA Hardening & Zero-Downtime Launch",
    description:
      "Following OWASP security checks, SQL load tuning, and user acceptance testing, we execute containerized CI/CD deployment to Azure, AWS, or private cloud.",
    deliverables: ["Security & Performance Sign-Off", "Docker & CI/CD Cutover", "Team Onboarding & Documentation"],
  },
  {
    step: "06",
    title: "Support",
    subtitle: "24/7 Telemetry Monitoring & Evolution",
    description:
      "Post-launch, we provide proactive uptime monitoring, automated backups, SLA incident response, and continuous feature evolution as your business scales.",
    deliverables: ["Proactive Health & Uptime Monitoring", "Managed Cloud SLA Support", "Iterative Roadmap Enhancements"],
  },
];

export const companyProfile = {
  mission:
    "To empower organizations globally with architected software, applied AI intelligence, and real-time operational platforms that turn complexity into sustainable competitive advantage.",
  vision:
    "To be the trusted international engineering partner known for bridging principal-level enterprise rigor with rapid, AI-native product innovation across MEA, Europe, and South Asia.",
  philosophy: [
    {
      title: "Architecture Before Code",
      description:
        "Every engagement begins with documented BRDs, multi-tenant data isolation boundaries, and clear API contracts—eliminating guesswork.",
    },
    {
      title: "Pragmatic, Governed AI",
      description:
        "We embed AI where it produces measurable operational clarity—supporting both frontier cloud APIs and private local models.",
    },
    {
      title: "Production-Grade Ownership",
      description:
        "From raw binary TCP socket listeners to financial SQL ledgers, we engineer systems built for uptime, auditability, and long-term ownership.",
    },
    {
      title: "Transparent Global Delivery",
      description:
        "Direct access to principal architects, weekly staging demos, and seamless collaboration across UAE, Saudi, European, and Pakistan time zones.",
    },
  ],
};

export const leadershipAndPods = {
  leadership: [
    {
      name: "Ali Raza Tahir",
      role: "Founder & Principal Solution Architect",
      focus: "Enterprise .NET Architecture · Multi-Tenant ERP · Applied AI & IoT Systems",
      bio: "Brings over 8 years of hands-on enterprise and public-sector software engineering leadership across the United Arab Emirates and Pakistan—leading architectural discovery, multi-tenant ERP design, and flagship SheikhGo Nexus platform engineering.",
    },
  ],
  engineeringPods: [
    {
      name: "Enterprise .NET & ERP Practice",
      leadRole: "Backend & Financial Systems Pod",
      stack: ["C#", ".NET 8", "ASP.NET Core", "SQL Server", "Oracle"],
      description:
        "Designs multi-tenant ERP cores, automated contract tariff engines, RBAC security layers, and high-integrity financial ledgers.",
    },
    {
      name: "IoT Telemetry & Applied AI Practice",
      leadRole: "Nexus & Intelligence Pod",
      stack: ["Python", "Django", "GT06 TCP", "Redis Streams", "OpenAI / Ollama"],
      description:
        "Builds stateful GPS hardware socket pipelines, real-time geofence/SMS alerting, and workflow-embedded AI diagnostics.",
    },
    {
      name: "Digital Experience & Mobility Practice",
      leadRole: "Web, Mobile & POS Pod",
      stack: ["Next.js", "React", "Angular", "TypeScript", "Flutter"],
      description:
        "Crafts responsive command centers, SEO-engineered web ecosystems, Touch POS terminals, and cross-platform iOS/Android field apps.",
    },
    {
      name: "Cloud Infrastructure & DevOps Practice",
      leadRole: "SRE & Cloud Modernization Pod",
      stack: ["Azure", "AWS", "Docker", "GitHub Actions", "Linux / Nginx"],
      description:
        "Governs containerized deployments, zero-downtime CI/CD pipelines, database performance tuning, and 24/7 operational observability.",
    },
  ],
};

export const careerOpenings = [
  {
    id: "senior-dotnet-architect",
    title: "Senior .NET / C# Backend Engineer",
    department: "Enterprise ERP Practice",
    location: "Lahore HQ (Hybrid) / Remote Collaboration",
    type: "Full-Time",
    summary:
      "Architect and build multi-tenant ASP.NET Core APIs, financial ledgers, and high-throughput SQL Server modules for international enterprise clients.",
    requirements: [
      "Strong proficiency in C#, .NET 8, ASP.NET Core, and Entity Framework / Dapper",
      "Deep experience in relational schema design, indexing, and multi-tenant isolation in SQL Server or PostgreSQL",
      "Solid grasp of Clean Architecture, REST API security, and automated testing",
    ],
  },
  {
    id: "fullstack-nextjs-react",
    title: "Full-Stack Next.js & TypeScript Engineer",
    department: "Digital Platforms & Dashboards",
    location: "Lahore HQ (Hybrid)",
    type: "Full-Time",
    summary:
      "Build real-time operational command dashboards, geospatial fleet views, and high-performance Next.js enterprise portals.",
    requirements: [
      "Production experience with React, Next.js (App Router), TypeScript, and Tailwind CSS",
      "Experience integrating WebSockets, interactive maps, and complex state management",
      "Eye for modern UI craftsmanship, accessibility, and Core Web Vitals optimization",
    ],
  },
  {
    id: "python-iot-ai-engineer",
    title: "Python IoT Telemetry & Applied AI Engineer",
    department: "SheikhGo Nexus & AI Practice",
    location: "Lahore HQ (Hybrid)",
    type: "Full-Time",
    summary:
      "Scale asynchronous TCP hardware ingestion pipelines, Redis event streams, and applied LLM/anomaly detection services powering SheikhGo Nexus.",
    requirements: [
      "Strong Python & Django / asyncio engineering skills with PostgreSQL and Redis",
      "Familiarity with TCP/UDP socket protocols, IoT telemetry, or geospatial queries",
      "Hands-on experience integrating OpenAI, Azure OpenAI, or local Ollama pipelines",
    ],
  },
  {
    id: "flutter-mobile-engineer",
    title: "Flutter Cross-Platform Mobile Developer",
    department: "Enterprise Mobility",
    location: "Lahore HQ (Hybrid)",
    type: "Full-Time",
    summary:
      "Deliver polished iOS and Android companion applications for fleet drivers, field sales teams, and omnichannel retail customers.",
    requirements: [
      "Proven track record shipping production Flutter apps to the App Store and Google Play",
      "Experience with background location services, offline sync queues, and push notifications",
      "Clean state management architecture and REST/WebSocket integration",
    ],
  },
];
