import type { CaseStudyItem } from "@/types/content";

export const PROJECTS: CaseStudyItem[] = [
  {
    slug: "aetherflow-erp",
    index: "01",
    title: "AetherFlow Supply ERP",
    client: "AetherFlow Distribution Group",
    industry: "Industrial Supply Chain & Distribution",
    category: "erp",
    categoryLabel: "Custom ERP",
    year: "2026",
    timeline: "18 Weeks (3 Phases)",
    role: "End-to-End Architecture, ERP Engineering & Migration",
    headlineMetric: "-42% Ops Time",
    summary:
      "Replaced a fragmented legacy ERP and 19 manual spreadsheets across 6 regional warehouses with a unified, real-time inventory, procurement, and billing core.",
    challenge:
      "AetherFlow's fulfillment coordinators spent hours reconciling stock counts across regional warehouses, vendor purchase orders, and invoicing—causing stockouts on high-velocity SKUs and delayed month-end close.",
    architectureSummary:
      "We engineered an ACID-compliant double-entry inventory ledger backed by PostgreSQL, event-driven reorder triggers, and keyboard-first dispatch consoles connected directly to warehouse handheld scanners.",
    architecturePillars: [
      {
        title: "Immutable Lot & Bin Ledger",
        detail:
          "Every receipt, transfer, pick, and write-off writes an auditable ledger transaction—eliminating drift between floor stock and finance.",
      },
      {
        title: "Automated PO & Allocation Engine",
        detail:
          "Background workers evaluate lead times and safety thresholds hourly to draft vendor POs with one-click director approval.",
      },
      {
        title: "Zero-Halt Parallel Cutover",
        detail:
          "Migrated 4.2M historical SKU movements via automated ETL validation with zero warehouse downtime during go-live.",
      },
    ],
    impactMetrics: [
      {
        label: "ORDER-TO-DISPATCH",
        value: "-42%",
        detail: "Cycle time reduced from 6.4 hrs to 3.7 hrs",
      },
      {
        label: "STOCK ACCURACY",
        value: "99.8%",
        detail: "Up from 91.2% across 6 distribution hubs",
      },
      {
        label: "MONTH-END CLOSE",
        value: "2 Days",
        detail: "Accelerated from 11 days of manual reconciliation",
      },
      {
        label: "ANNUAL LICENSE ROI",
        value: "$185k",
        detail: "Saved annually by retiring legacy seat licenses",
      },
    ],
    engineeringHighlights: [
      "Keyboard-driven Cmd+K SKU and PO lookup executing in < 35ms across 140,000 SKUs.",
      "Bi-directional Xero/NetSuite general ledger sync with idempotent retry queues.",
      "Granular warehouse-scoped RBAC with cryptographic approval audit logs.",
      "Real-time WebSocket dock status boards for warehouse supervisors.",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Redis / BullMQ",
      "TanStack Table",
      "AWS ECS",
    ],
    showcaseViews: [
      {
        title: "Multi-Warehouse Inventory Command Grid",
        caption:
          "Live bin-level stock telemetry with instant allocation, safety threshold indicators, and bulk PO generation.",
        viewType: "desktop",
        accentMetric: "140k SKUs • 32ms Query",
        highlights: [
          "Real-time bin & lot visibility across 6 hubs",
          "Keyboard-first inline filtering and bulk transfers",
          "Automated low-stock reorder triggers",
        ],
      },
      {
        title: "Event-Driven Ledger Topology",
        caption:
          "Strict transactional separation between floor scanner events, reservation locks, and general ledger postings.",
        viewType: "architecture",
        accentMetric: "ACID Double-Entry",
        highlights: [
          "Idempotent webhook & scanner ingestion queue",
          "Zero race conditions on concurrent SKU picks",
          "Nightly automated balance reconciliation checks",
        ],
      },
      {
        title: "Dock Scanner Companion View",
        caption:
          "High-contrast handheld interface tuned for rapid barcode receiving and pick-list confirmation.",
        viewType: "mobile",
        accentMetric: "< 1.4s Scan-to-Post",
        highlights: [
          "Hardware laser & camera barcode support",
          "Offline pick-list buffer for dead-zone aisles",
          "Haptic and audio confirmation states",
        ],
      },
    ],
    featured: true,
    serviceSlug: "custom-erp",
  },
  {
    slug: "velogrid-mobile",
    index: "02",
    title: "VeloGrid Fleet Mobile",
    client: "VeloGrid Logistics",
    industry: "Cold-Chain Fleet & Last-Mile Delivery",
    category: "mobile",
    categoryLabel: "Mobile App",
    year: "2026",
    timeline: "14 Weeks",
    role: "Mobile Architecture, Offline Sync Engine & Dispatch API",
    headlineMetric: "99.94% Offline Sync",
    summary:
      "Offline-first iOS and Android driver application coordinating 850+ refrigerated fleet vehicles with proof-of-delivery capture, Bluetooth temperature telemetry, and live route dispatch.",
    challenge:
      "Drivers operating across rural corridors frequently lost connectivity, causing previous web-wrapper apps to drop signatures, stall manifests, and trigger compliance penalties on cold-chain temperature logs.",
    architectureSummary:
      "Built on React Native with an encrypted local SQLite database, deterministic delta sync queues, and native BLE background listeners that record cargo temperature even when the phone is locked offline.",
    architecturePillars: [
      {
        title: "Deterministic Local-First Queue",
        detail:
          "Every delivery signature, photo, and manifest mutation commits locally first and replays idempotently on reconnection.",
      },
      {
        title: "Background BLE Sensor Telemetry",
        detail:
          "Native Swift/Kotlin bridge continuously polls cargo thermal probes and alerts drivers before threshold drift.",
      },
      {
        title: "One-Handed Field Ergonomics",
        detail:
          "High-contrast Light/Dark cockpit modes designed for bright sunlight and night driving with oversized touch targets.",
      },
    ],
    impactMetrics: [
      {
        label: "SYNC RELIABILITY",
        value: "99.94%",
        detail: "Zero lost proof-of-delivery records in dead zones",
      },
      {
        label: "STOP COMPLETION",
        value: "-31%",
        detail: "Faster check-in & signature workflow per stop",
      },
      {
        label: "CRASH-FREE SESSIONS",
        value: "99.92%",
        detail: "Across 48+ Android & iOS fleet device models",
      },
      {
        label: "COLD-CHAIN SLA",
        value: "100%",
        detail: "Automated thermal compliance logs per shipment",
      },
    ],
    engineeringHighlights: [
      "On-device image compression reducing cellular photo payloads by 76%.",
      "Native BLE background service with < 3% daily battery footprint.",
      "Zero-downtime OTA updates for urgent manifest rule changes via EAS.",
      "Real-time dispatcher map streaming via throttled geospatial pings.",
    ],
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "SQLite",
      "Swift / Kotlin BLE",
      "Node.js",
      "PostGIS",
    ],
    showcaseViews: [
      {
        title: "Driver Manifest & Stop Cockpit",
        caption:
          "Thumb-first stop progression with live thermal badge, turn-by-turn handoff, and instant offline queue status.",
        viewType: "mobile",
        accentMetric: "60fps Native Gestures",
        highlights: [
          "High-contrast glare-safe typography",
          "One-tap signature & photo POD capture",
          "Live sync indicator showing pending local commits",
        ],
      },
      {
        title: "Dispatch Operations Live Map",
        caption:
          "Companion web control tower monitoring fleet exceptions, ETA drift, and thermal compliance alerts.",
        viewType: "desktop",
        accentMetric: "850+ Active Vehicles",
        highlights: [
          "Sub-second geospatial fleet clustering",
          "Automated delay notifications to consignees",
          "Exception triage queue for dispatchers",
        ],
      },
      {
        title: "Offline-First Sync Architecture",
        caption:
          "Local SQLite write-ahead log paired with idempotency keys and exponential backoff replay.",
        viewType: "architecture",
        accentMetric: "Zero Dropped PODs",
        highlights: [
          "Encrypted SQLite storage on device",
          "Server-authoritative conflict resolution rules",
          "Chunked media upload queue over 3G/LTE",
        ],
      },
    ],
    featured: true,
    serviceSlug: "mobile-apps",
  },
  {
    slug: "nordicledger-web",
    index: "03",
    title: "NordicLedger Treasury Platform",
    client: "NordicLedger Financial Technologies",
    industry: "B2B FinTech & Multi-Entity Treasury",
    category: "web",
    categoryLabel: "Web Platform",
    year: "2025",
    timeline: "12 Weeks",
    role: "Principal Frontend, API Architecture & Design System",
    headlineMetric: "64ms Global p95",
    summary:
      "Multi-currency corporate treasury and cash-flow forecasting SaaS platform handling €1.8B in annual tracked liquidity for European finance teams.",
    challenge:
      "NordicLedger's legacy SPA struggled with 8-second table renders, frequent state desynchronization across multi-entity cash positions, and lacked enterprise SSO and granular approval permissions.",
    architectureSummary:
      "Re-architected from the ground up on Next.js App Router with streaming Server Components, virtualized financial grids, multi-tenant Postgres RLS, and a crisp dual-theme architectural design system.",
    architecturePillars: [
      {
        title: "Streaming Financial Grids",
        detail:
          "Virtualized 50,000-row cash-flow tables with instant column pivots, FX toggles, and zero main-thread blocking.",
      },
      {
        title: "Strict Multi-Tenant Isolation",
        detail:
          "Row-Level Security in PostgreSQL combined with SAML SSO, hardware passkeys, and dual-control payment approvals.",
      },
      {
        title: "Unified Tokenized Design System",
        detail:
          "42 accessible React components shared across the web app, executive PDF exports, and embedded client widgets.",
      },
    ],
    impactMetrics: [
      {
        label: "GLOBAL P95 LOAD",
        value: "64ms",
        detail: "Down from 4.8s on legacy client-only SPA",
      },
      {
        label: "ENTERPRISE CONVERSION",
        value: "+54%",
        detail: "Lift in CFO demo-to-pilot conversion post-relaunch",
      },
      {
        label: "LIGHTHOUSE PERF",
        value: "99 / 100",
        detail: "Across Core Web Vitals on desktop & tablet",
      },
      {
        label: "ANNUAL VOLUME",
        value: "€1.8B",
        detail: "Multi-currency positions reconciled with zero incidents",
      },
    ],
    engineeringHighlights: [
      "Deterministic BigInt decimal arithmetic eliminating floating-point FX rounding errors.",
      "Sub-50ms Cmd+K global search across accounts, counterparties, and wires.",
      "Automated Playwright regression suite covering 180 financial workflows.",
      "SOC 2 Type II ready structured audit logging on every mutation.",
    ],
    techStack: [
      "Next.js",
      "React 19",
      "TypeScript",
      "PostgreSQL RLS",
      "Tailwind CSS",
      "TanStack Query",
      "Playwright",
      "Vercel",
    ],
    showcaseViews: [
      {
        title: "Multi-Entity Liquidity Workbench",
        caption:
          "Consolidated FX cash positions across 14 European banking rails with live 13-week scenario modeling.",
        viewType: "desktop",
        accentMetric: "64ms P95 Render",
        highlights: [
          "Instant currency normalization (EUR/GBP/SEK/USD)",
          "Virtualized 50k-row ledger drill-down",
          "Dual-theme Daylight & Obsidian terminal views",
        ],
      },
      {
        title: "Multi-Tenant Security Boundary",
        caption:
          "Defense-in-depth combining SAML SSO, signed session tokens, and Postgres Row-Level Security policies.",
        viewType: "architecture",
        accentMetric: "SOC 2 Type II Ready",
        highlights: [
          "Tenant-scoped DB sessions at query boundary",
          "Dual-approval state machine for outbound wires",
          "Immutable tamper-evident audit stream",
        ],
      },
      {
        title: "CFO Mobile Approval View",
        caption:
          "Responsive executive approval interface enabling biometric sign-off on time-sensitive treasury transfers.",
        viewType: "mobile",
        accentMetric: "WebAuthn Passkeys",
        highlights: [
          "Zero-friction mobile review of wire batches",
          "Clear counterparty risk & FX spread telemetry",
          "Instant audit receipt generation",
        ],
      },
    ],
    featured: true,
    serviceSlug: "web-engineering",
  },
  {
    slug: "helios-mes-erp",
    index: "04",
    title: "Helios Precision MES & ERP",
    client: "Helios Aero Components",
    industry: "Precision CNC Manufacturing",
    category: "erp",
    categoryLabel: "Custom ERP",
    year: "2025",
    timeline: "22 Weeks",
    role: "ERP/MES Architecture, Shop-Floor UI & Quality Traceability",
    headlineMetric: "+38% Floor Throughput",
    summary:
      "Integrated Manufacturing Execution System and custom ERP linking CNC machine telemetry, multi-level Bills of Materials, and AS9100 aerospace lot traceability.",
    challenge:
      "Paper shop travelers and disconnected scheduling tools caused 22% machine idle time and made aerospace compliance audits take weeks of manual binder assembly.",
    architectureSummary:
      "Designed a live shop-floor scheduling engine paired with digital work-order kiosks, barcode material consumption, and one-click AS9100 certification packet exports.",
    architecturePillars: [
      {
        title: "Finite-Capacity Machine Scheduler",
        detail:
          "Constraint-aware Gantt engine balancing spindle setups, tooling availability, and customer delivery dates.",
      },
      {
        title: "End-to-End Material Genealogy",
        detail:
          "Links raw alloy mill certs directly to every finished serial number for instant aerospace compliance audits.",
      },
      {
        title: "Touch-Ready Shop Kiosks",
        detail:
          "Zero-clutter tablet interfaces mounted at CNC cells for operator clock-ins, tolerance checks, and scrap logging.",
      },
    ],
    impactMetrics: [
      {
        label: "FLOOR THROUGHPUT",
        value: "+38%",
        detail: "Higher spindle utilization via live setup sequencing",
      },
      {
        label: "AUDIT PREP TIME",
        value: "-90%",
        detail: "Lot traceability packets generated in 4 seconds",
      },
      {
        label: "SCRAP VARIANCE",
        value: "-27%",
        detail: "Real-time SPC tolerance alerts catch drift early",
      },
      {
        label: "ON-TIME DELIVERY",
        value: "98.4%",
        detail: "Up from 81% prior to custom MES rollout",
      },
    ],
    engineeringHighlights: [
      "MQTT telemetry ingestion pipeline capturing live CNC cycle states.",
      "Automated PDF generation of AS9100 material & inspection certificates.",
      "Multi-level BOM cost rollups factoring alloy yield and setup labor.",
      "High-reliability local failover node ensuring shop floor runs even during ISP outages.",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "TimescaleDB",
      "MQTT",
      "Docker",
    ],
    showcaseViews: [
      {
        title: "Live CNC Cell Scheduling Board",
        caption:
          "Interactive capacity timeline showing spindle load, setup changeovers, and priority aerospace jobs.",
        viewType: "desktop",
        accentMetric: "+38% Utilization",
        highlights: [
          "Drag-and-drop job resequencing with conflict alerts",
          "Live MQTT machine running/idle telemetry",
          "Automated material shortage flags",
        ],
      },
      {
        title: "Shop-Floor Edge + Cloud Topology",
        caption:
          "Resilient on-premise gateway buffering CNC telemetry and work orders with cloud synchronization.",
        viewType: "architecture",
        accentMetric: "99.99% Floor Uptime",
        highlights: [
          "Local Docker edge cache for zero-ISP resilience",
          "Time-series storage for spindle cycle analytics",
          "Strict serial-to-raw-lot relational graph",
        ],
      },
    ],
    featured: false,
    serviceSlug: "custom-erp",
  },
  {
    slug: "meridian-care-mobile",
    index: "05",
    title: "Meridian Home-Health Mobile",
    client: "Meridian Clinical Network",
    industry: "Healthcare & Mobile Clinician Workflows",
    category: "mobile",
    categoryLabel: "Mobile App",
    year: "2025",
    timeline: "12 Weeks",
    role: "Mobile Engineering, HIPAA Security & EHR Integration",
    headlineMetric: "4.9★ Clinician Rating",
    summary:
      "HIPAA-ready iOS and Android companion app enabling 1,200 visiting nurses to chart patient vitals, verify medication schedules, and sync seamlessly with central EHR systems.",
    challenge:
      "Clinicians were carrying laptops into patient homes and spending two unpaid hours every evening transcribing visit notes into a slow legacy EHR portal.",
    architectureSummary:
      "Engineered a biometric-locked mobile charting experience with structured clinical templates, offline visit caching, and HL7 FHIR synchronization.",
    architecturePillars: [
      {
        title: "Zero-Friction Bedside Charting",
        detail:
          "Adaptive clinical forms with voice-to-structured-field support cut average visit documentation from 14 minutes to 3.5 minutes.",
      },
      {
        title: "HIPAA Encryption at Rest",
        detail:
          "Hardware-backed enclave keys, automatic idle lock, and zero unencrypted PHI persistence.",
      },
      {
        title: "Bi-Directional FHIR Sync",
        detail:
          "Real-time synchronization with hospital EHR care plans and medication alerts.",
      },
    ],
    impactMetrics: [
      {
        label: "CHARTING TIME",
        value: "-74%",
        detail: "Saved 90+ minutes per nurse per shift",
      },
      {
        label: "CLINICIAN ADOPTION",
        value: "97%",
        detail: "Organic rollout across 1,200 field clinicians",
      },
      {
        label: "APP STORE RATING",
        value: "4.9 / 5",
        detail: "Highest-rated internal clinical tool in network",
      },
      {
        label: "BILLING ACCURACY",
        value: "99.6%",
        detail: "Validated visit codes before shift sign-off",
      },
    ],
    engineeringHighlights: [
      "FaceID / TouchID re-authentication with instant session preservation.",
      "Offline encrypted care-plan bundles for zero-signal apartment visits.",
      "WCAG AA contrast and dynamic font scaling across all clinical screens.",
    ],
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "SQLCipher",
      "HL7 FHIR API",
      "Node.js",
      "AWS HIPAA",
    ],
    showcaseViews: [
      {
        title: "Bedside Vitals & Care-Plan Flow",
        caption:
          "Structured clinical capture with instant out-of-range vital warnings and one-tap care-plan verification.",
        viewType: "mobile",
        accentMetric: "-74% Charting Time",
        highlights: [
          "Biometric-gated patient summaries",
          "Offline visit completion with auto-sync",
          "Clear medication interaction flags",
        ],
      },
      {
        title: "FHIR & Zero-Trust Sync Layer",
        caption:
          "End-to-end encrypted data flow between clinician devices and hospital EHR endpoints.",
        viewType: "architecture",
        accentMetric: "HIPAA Compliant",
        highlights: [
          "Hardware enclave key derivation",
          "Audited FHIR R4 resource mapping",
          "Remote device wipe capability",
        ],
      },
    ],
    featured: false,
    serviceSlug: "mobile-apps",
  },
  {
    slug: "stratos-commerce-web",
    index: "06",
    title: "Stratos B2B Wholesale Portal",
    client: "Stratos Architectural Materials",
    industry: "B2B Wholesale & Contract Manufacturing",
    category: "web",
    categoryLabel: "Web Platform",
    year: "2025",
    timeline: "10 Weeks",
    role: "Full-Stack Web Platform & ERP Pricing Integration",
    headlineMetric: "+68% Self-Serve Orders",
    summary:
      "High-speed B2B ordering portal with contract-specific pricing matrices, live factory lead times, and instant CAD/spec sheet downloads for 3,400 trade distributors.",
    challenge:
      "Over 80% of wholesale quotes were handled via phone and email PDFs because off-the-shelf ecommerce tools couldn't model tiered trade pricing, pallet freight rules, and custom cut-to-length SKUs.",
    architectureSummary:
      "Built a custom Next.js wholesale storefront integrated directly with Stratos's inventory and pricing APIs, delivering instant dynamic quotes and automated EDI order confirmation.",
    architecturePillars: [
      {
        title: "Dynamic Contract Pricing Engine",
        detail:
          "Evaluates account tiers, volume breaks, and regional freight rules in real time without stale price caches.",
      },
      {
        title: "Bulk CSV & Quick-Order Pad",
        detail:
          "Contractors paste 200-line material lists directly from Excel and validate live stock in under a second.",
      },
      {
        title: "Instant Quote-to-PO Workflow",
        detail:
          "Generates branded architectural submittals and converts approved quotes directly into warehouse pick tickets.",
      },
    ],
    impactMetrics: [
      {
        label: "SELF-SERVE SHARE",
        value: "+68%",
        detail: "Wholesale orders moved off manual email/phone",
      },
      {
        label: "AVG ORDER VALUE",
        value: "+19%",
        detail: "Driven by transparent volume-break pricing",
      },
      {
        label: "QUOTE TURNAROUND",
        value: "Instant",
        detail: "Reduced from 26 hours of inside-sales triage",
      },
      {
        label: "SEARCH LATENCY",
        value: "28ms",
        detail: "Faceted lookup across 65,000 architectural SKUs",
      },
    ],
    engineeringHighlights: [
      "Edge-indexed faceted catalog search with dimensional tolerance filtering.",
      "Automated PDF submittal generator for commercial architects.",
      "Seamless Stripe ACH + Net-60 credit-limit checkout orchestration.",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Meilisearch",
      "Stripe B2B",
      "Tailwind CSS",
      "Vercel",
    ],
    showcaseViews: [
      {
        title: "Bulk Trade Ordering & Live Pricing Matrix",
        caption:
          "High-density specification table showing account contract tiers, pallet breaks, and live mill availability.",
        viewType: "desktop",
        accentMetric: "+68% Self-Serve",
        highlights: [
          "Paste-from-spreadsheet quick order grid",
          "Real-time freight & pallet cube calculator",
          "One-click architectural submittal PDFs",
        ],
      },
      {
        title: "Catalog & ERP Pricing Sync",
        caption:
          "Sub-30ms catalog indexing paired with live contract pricing resolution from the central inventory database.",
        viewType: "architecture",
        accentMetric: "28ms Faceted Search",
        highlights: [
          "Incremental webhook sync from warehouse ERP",
          "Deterministic pallet & freight calculation service",
          "Automated Net-60 credit limit verification",
        ],
      },
    ],
    featured: false,
    serviceSlug: "web-engineering",
  },
];

export function getProjectBySlug(slug: string): CaseStudyItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): CaseStudyItem[] {
  return PROJECTS.filter((p) => p.featured);
}

export function getRelatedProjects(slugs: string[]): CaseStudyItem[] {
  return PROJECTS.filter((p) => slugs.includes(p.slug));
}

