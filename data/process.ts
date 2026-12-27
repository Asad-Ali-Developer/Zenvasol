import type { ProcessStep } from "@/types/content";

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    code: "Phase 01 · Discovery & Audit",
    title: "Operational Discovery & Scope Framing",
    duration: "Week 1 – 2",
    summary:
      "We map your business workflows, shadow operators, audit legacy databases, and surface hidden edge cases before writing a single line of production code.",
    deliverables: [
      "Workflow & bottleneck map",
      "Data migration & integration inventory",
      "Fixed milestone roadmap & risk register",
    ],
    qualityGate: "Signed Functional Specification & Success Telemetry KPIs",
  },
  {
    index: "02",
    code: "Phase 02 · System Architecture",
    title: "Architecture Blueprint & UX Systems",
    duration: "Week 2 – 4",
    summary:
      "We design the relational schema, API contracts, security boundaries, and clickable interface prototypes so stakeholders validate the exact system early.",
    deliverables: [
      "PostgreSQL ERD & state-machine contracts",
      "Interactive high-fidelity UI prototypes",
      "Security, RBAC & offline sync blueprint",
    ],
    qualityGate: "Architecture Design Review (ADR) & Prototype Sign-Off",
  },
  {
    index: "03",
    code: "Phase 03 · Iterative Sprints",
    title: "Disciplined Two-Week Engineering Sprints",
    duration: "Week 4 – 14",
    summary:
      "Vertical slices ship to live staging previews every sprint—meaning you click through real, data-backed software continuously rather than waiting for a big reveal.",
    deliverables: [
      "Live preview URLs on every pull request",
      "Weekly engineering telemetry & demo walkthrough",
      "Strict TypeScript & Zod schema parity across stack",
    ],
    qualityGate: "Stakeholder Acceptance on Staging Every 10 Business Days",
  },
  {
    index: "04",
    code: "Phase 04 · Automated QA & Security",
    title: "Verification, Load Testing & Hardening",
    duration: "Continuous + Pre-Launch",
    summary:
      "Critical workflows are locked behind automated Playwright end-to-end tests, database migration dry runs, OWASP security checks, and performance profiling.",
    deliverables: [
      "Automated E2E & API contract test suite",
      "Load & latency benchmark report",
      "Accessibility (WCAG AA) & security audit",
    ],
    qualityGate: "Zero Critical Defects • 95+ Core Web Vitals • Verified Backup Restore",
  },
  {
    index: "05",
    code: "Phase 05 · Launch & Stewardship",
    title: "Zero-Downtime Cutover & Telemetry Support",
    duration: "Launch + Ongoing",
    summary:
      "We orchestrate phased production rollouts, legacy ETL cutovers, operator onboarding, and live observability dashboards—staying accountable after launch.",
    deliverables: [
      "Zero-halt production cutover & rollback plan",
      "Live Sentry, OpenTelemetry & uptime alerting",
      "Operator playbooks & optional retainer stewardship",
    ],
    qualityGate: "30-Day Post-Launch Hypercare & Full Repository Handoff",
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    index: "01",
    title: "Zero Bloat, Zero Seat Tax",
    description:
      "Software should compress operational complexity, not amplify it. We strip away superfluous modules and deliver focused, owned systems.",
  },
  {
    index: "02",
    title: "Human-First Telemetry UX",
    description:
      "Enterprise tools deserve the same typographic clarity, keyboard speed, and tactile polish as flagship developer products.",
  },
  {
    index: "03",
    title: "Correctness at the Data Layer",
    description:
      "Pretty interfaces fail if inventory counts drift or offline sync drops records. We design strict schemas and transactional invariants first.",
  },
  {
    index: "04",
    title: "Senior Engineers End-to-End",
    description:
      "No handoffs to junior outsourcing pods after sales. The architects who scope your platform are the engineers who build and launch it.",
  },
] as const;

export const TECH_RADAR = [
  {
    ring: "CORE PRODUCTION",
    category: "Frontend & Mobile",
    items: [
      "Next.js (App Router)",
      "React 19",
      "TypeScript (Strict)",
      "Tailwind CSS",
      "React Native / Expo",
      "Framer Motion",
      "Radix UI / shadcn",
    ],
  },
  {
    ring: "CORE PRODUCTION",
    category: "Backend, Data & ERP",
    items: [
      "PostgreSQL & RLS",
      "Node.js / Edge Runtime",
      "Drizzle & Prisma ORM",
      "Redis & BullMQ",
      "Zod Contract Validation",
      "SQLite Local-First",
      "REST / OpenAPI / Webhooks",
    ],
  },
  {
    ring: "INFRASTRUCTURE & QA",
    category: "Cloud, DevOps & Reliability",
    items: [
      "Vercel & AWS ECS",
      "Docker & GitHub Actions",
      "Playwright E2E",
      "OpenTelemetry & Sentry",
      "Resend Transactional Email",
      "Stripe & Accounting APIs",
      "Meilisearch / PostGIS",
    ],
  },
] as const;

