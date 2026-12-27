import type { ServiceItem, ServiceSlug } from "@/types/content";

export const SERVICES: ServiceItem[] = [
  {
    slug: "web-engineering",
    index: "01",
    eyebrow: "01 · Web Engineering",
    title: "Web Platforms & SaaS Architecture",
    shortTitle: "Web Platforms",
    tagline:
      "Edge-fast SaaS applications, multi-tenant portals, and mission-critical web tools built for clarity under load.",
    summary:
      "We architect full-stack web platforms using Next.js, TypeScript, and resilient Postgres backends—eliminating UI lag, fragile state, and brittle deployments.",
    heroDescription:
      "Modern operational teams expect consumer-grade responsiveness from enterprise web software. We engineer type-safe, server-first web platforms with sub-100ms interactions, strict RBAC security, and maintainable component systems.",
    iconName: "globe",
    category: "web",
    typicalTimeline: "6 – 14 Weeks",
    engagementFit: "B2B SaaS, Customer Portals, Internal Operations Dashboards",
    keyOutcomes: [
      {
        label: "P95 RESPONSE",
        value: "< 80ms",
        detail: "Edge-cached reads & optimized Postgres indexing",
      },
      {
        label: "LIGHTHOUSE SCORE",
        value: "98 / 100",
        detail: "Core Web Vitals engineered from commit zero",
      },
      {
        label: "DEPLOY CADENCE",
        value: "Daily CI",
        detail: "Zero-downtime previews & automated E2E gates",
      },
      {
        label: "TYPE COVERAGE",
        value: "100% TS",
        detail: "End-to-end strict schemas across DB, API & UI",
      },
    ],
    architectureLayers: [
      {
        code: "Layer 01 · Interface",
        title: "Design System & Server-First UI",
        summary:
          "Modular React 19 & Next.js App Router layouts with accessible Radix primitives, streaming boundaries, and optimistic mutations.",
        technologies: ["Next.js", "React 19", "TypeScript", "Tailwind CSS"],
      },
      {
        code: "Layer 02 · API & Auth",
        title: "Multi-Tenant Security & Contracts",
        summary:
          "Zod-validated REST/RPC boundaries, SSO/SAML & fine-grained RBAC, audit trails, and webhook orchestration.",
        technologies: ["Zod", "Auth.js / SSO", "OpenAPI", "Rate Limiting"],
      },
      {
        code: "Layer 03 · Data & Infra",
        title: "Resilient Persistence & Observability",
        summary:
          "Relational PostgreSQL modeling with connection pooling, Redis caching, background queues, and OpenTelemetry tracing.",
        technologies: ["PostgreSQL", "Prisma / Drizzle", "Redis", "Vercel / AWS"],
      },
    ],
    deliverables: [
      {
        title: "System Architecture Blueprint",
        description:
          "Domain models, ERDs, API contracts, and infrastructure topology approved before sprint one.",
      },
      {
        title: "Tokenized UI Component Library",
        description:
          "Reusable accessible primitives styled to your brand with full Light/Dark parity and keyboard flows.",
      },
      {
        title: "Production CI/CD & Monitoring",
        description:
          "Automated Playwright smoke tests, preview environments, Sentry telemetry, and runbooks.",
      },
      {
        title: "Full Ownership & Clean Handoff",
        description:
          "Documented TypeScript monorepo with zero proprietary lock-in so your team can scale seamlessly.",
      },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "React",
      "PostgreSQL",
      "Drizzle ORM",
      "Redis",
      "Tailwind CSS",
      "Playwright",
      "AWS / Vercel",
    ],
    ctaHeadline: "Ready to engineer a faster web platform?",
    ctaDescription:
      "Share your current bottlenecks or product roadmap. We'll respond within 24 hours with an architectural assessment.",
    relatedProjectSlugs: ["nordicledger-web", "stratos-commerce-web"],
  },
  {
    slug: "mobile-apps",
    index: "02",
    eyebrow: "02 · Mobile Applications",
    title: "Cross-Platform & Offline-First Mobile",
    shortTitle: "Mobile Apps",
    tagline:
      "Fluid iOS and Android applications engineered for field teams, logistics operators, and demanding consumer workflows.",
    summary:
      "From offline-resilient warehouse and fleet apps to polished customer mobile experiences, we ship 60fps native-feel software from a disciplined shared core.",
    heroDescription:
      "Real-world mobile environments have dead zones, gloved hands, barcode scanners, and strict battery budgets. We build deterministic offline sync engines paired with native gesture ergonomics across iOS and Android.",
    iconName: "smartphone",
    category: "mobile",
    typicalTimeline: "8 – 16 Weeks",
    engagementFit: "Field Operations, Fleet/Logistics, B2C & Companion Apps",
    keyOutcomes: [
      {
        label: "FRAME BUDGET",
        value: "60 / 120fps",
        detail: "Native-driven gestures & zero JS-thread jank",
      },
      {
        label: "OFFLINE SYNC",
        value: "99.94%",
        detail: "Conflict-free local SQLite queues & delta replay",
      },
      {
        label: "SHARED CODEBASE",
        value: "92% Reuse",
        detail: "Unified TypeScript domain logic across iOS & Android",
      },
      {
        label: "CRASH-FREE RATE",
        value: "99.9%",
        detail: "Automated device-farm QA & phased OTA rollouts",
      },
    ],
    architectureLayers: [
      {
        code: "Layer 01 · Native Shell",
        title: "Fluid UI & Hardware Integration",
        summary:
          "React Native / Expo New Architecture with Reanimated transitions, camera/NFC/Bluetooth peripherals, and biometric auth.",
        technologies: ["React Native", "Expo", "Reanimated", "Biometrics / NFC"],
      },
      {
        code: "Layer 02 · Local-First",
        title: "Offline Persistence & Sync Engine",
        summary:
          "Encrypted on-device SQLite storage with idempotent mutation queues, optimistic updates, and deterministic conflict resolution.",
        technologies: ["SQLite / WatermelonDB", "TanStack Query", "Background Sync"],
      },
      {
        code: "Layer 03 · Release Ops",
        title: "Store Delivery & Telemetry",
        summary:
          "Automated EAS / Fastlane pipelines for App Store and Play Store compliance, crash analytics, and instant OTA patches.",
        technologies: ["EAS Build", "Fastlane", "Sentry Mobile", "Push Notifications"],
      },
    ],
    deliverables: [
      {
        title: "Interactive UX & Field Prototypes",
        description:
          "Thumb-zone validated flows tested under real lighting, connectivity, and single-hand constraints.",
      },
      {
        title: "iOS & Android Production Builds",
        description:
          "Signed, store-approved binaries with native splash screens, deep links, and push notification plumbing.",
      },
      {
        title: "Offline Sync Specification",
        description:
          "Battle-tested synchronization protocol ensuring zero lost records when devices drop offline.",
      },
      {
        title: "Automated Release Pipeline",
        description:
          "One-command staging builds via TestFlight and Firebase App Distribution for rapid stakeholder review.",
      },
    ],
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Swift / Kotlin Modules",
      "SQLite",
      "Reanimated",
      "GraphQL / REST",
      "Sentry",
    ],
    ctaHeadline: "Shipping a mobile app that can't afford downtime?",
    ctaDescription:
      "Let's map your iOS and Android architecture, hardware integrations, and offline requirements.",
    relatedProjectSlugs: ["velogrid-mobile", "meridian-care-mobile"],
  },
  {
    slug: "custom-erp",
    index: "03",
    eyebrow: "03 · ERP Architecture",
    title: "Custom ERP & Operational Core Systems",
    shortTitle: "Custom ERPs",
    tagline:
      "Bespoke inventory, procurement, manufacturing, and finance systems tailored to how your enterprise actually operates.",
    summary:
      "Stop contorting your business around bloated off-the-shelf ERP licenses. We architect lean, auditable operational platforms with real-time ledger accuracy.",
    heroDescription:
      "Legacy ERP suites force teams back into shadow spreadsheets and charge steep per-seat taxes. Zenvasol designs modular, event-driven custom ERPs that unify purchasing, inventory, production, invoicing, and live executive telemetry.",
    iconName: "layers",
    category: "erp",
    typicalTimeline: "12 – 24 Weeks (Phased)",
    engagementFit: "Supply Chain, Manufacturing, Distribution, Multi-Entity Ops",
    keyOutcomes: [
      {
        label: "OPS EFFICIENCY",
        value: "-42% Time",
        detail: "Automated PO approvals, reconciliation & dispatch",
      },
      {
        label: "LEDGER ACCURACY",
        value: "100% Audit",
        detail: "Immutable double-entry event logs & role trails",
      },
      {
        label: "LICENSE SAVINGS",
        value: "Zero Seat Tax",
        detail: "Own your operational IP without per-user fees",
      },
      {
        label: "MIGRATION SAFETY",
        value: "Zero Halt",
        detail: "Parallel-run cutovers with automated data verification",
      },
    ],
    architectureLayers: [
      {
        code: "Layer 01 · Workflow Engine",
        title: "Role-Specific Operator Consoles",
        summary:
          "Keyboard-first grids, barcode/warehouse views, approval queues, and instant cross-entity search built for speed.",
        technologies: ["Next.js", "TanStack Table", "Command Workflows", "RBAC"],
      },
      {
        code: "Layer 02 · Domain Core",
        title: "Transactional Ledger & State Machines",
        summary:
          "Strict ACID workflows for inventory lots, multi-warehouse transfers, BOMs, purchase orders, and automated GL postings.",
        technologies: ["PostgreSQL", "Event Sourcing", "Temporal / BullMQ", "Zod"],
      },
      {
        code: "Layer 03 · Integrations",
        title: "Accounting, EDI & BI Bridges",
        summary:
          "Bi-directional connectors for Stripe, NetSuite/QuickBooks, shipping carriers, EDI partners, and live warehouse telemetry.",
        technologies: ["EDI / Webhooks", "Accounting APIs", "Warehouse Scanners", "ClickHouse / BI"],
      },
    ],
    deliverables: [
      {
        title: "Operational Process & Data Audit",
        description:
          "Shadowing your teams to map shadow spreadsheets, edge cases, approval rules, and legacy bottlenecks.",
      },
      {
        title: "Modular Phased ERP Rollout",
        description:
          "Incremental module launches (Inventory → Procurement → Finance) that deliver ROI within the first quarter.",
      },
      {
        title: "Legacy Data Migration & Parity Suite",
        description:
          "Repeatable ETL scripts with automated balance checks so historical records migrate cleanly.",
      },
      {
        title: "Role Training & SLA Support",
        description:
          "Operator documentation, live cutover war-room support, and ongoing engineering stewardship.",
      },
    ],
    techStack: [
      "TypeScript",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Redis / BullMQ",
      "TanStack Table",
      "Docker",
      "OpenTelemetry",
      "AWS",
    ],
    ctaHeadline: "Ready to architect your custom ERP?",
    ctaDescription:
      "Tell us where spreadsheets and legacy licenses are slowing your operation down—we'll outline a phased migration plan.",
    relatedProjectSlugs: ["aetherflow-erp", "helios-mes-erp"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServiceSlugs(): ServiceSlug[] {
  return SERVICES.map((s) => s.slug);
}

