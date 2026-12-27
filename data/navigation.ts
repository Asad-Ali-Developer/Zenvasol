import type { NavItem } from "@/types/content";

export const STUDIO_INFO = {
  name: "Zenvasol",
  tagline: "Architectural Web, Mobile & Custom ERP Engineering",
  email: "hello@zenvasol.com",
  location: "Remote-First · Global Engineering Studio",
  availability: "ACCEPTING Q1–Q2 ARCHITECTURE ENGAGEMENTS",
  responseSla: "< 24h Engineering Response",
  github: "https://github.com/zenvasol",
  linkedin: "https://linkedin.com/company/zenvasol",
  x: "https://x.com/zenvasol",
} as const;

export const MAIN_NAV_ITEMS: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    description: "Web Platforms, Mobile Apps & Custom ERPs",
    shortcut: "G S",
  },
  {
    label: "Work",
    href: "/work",
    description: "Production case studies & measurable telemetry",
    shortcut: "G W",
  },
  {
    label: "Process",
    href: "/process",
    description: "Discovery, architecture, sprints & automated QA",
    shortcut: "G P",
  },
  {
    label: "About",
    href: "/about",
    description: "Studio philosophy, founder & tech radar",
    shortcut: "G A",
  },
  {
    label: "Contact",
    href: "/contact",
    description: "Configure project scope & request architecture call",
    shortcut: "G C",
  },
];

export const SOLUTION_LINKS: NavItem[] = [
  {
    label: "Web Engineering",
    href: "/services/web-engineering",
    description: "High-throughput SaaS platforms, portals & Next.js systems",
  },
  {
    label: "Mobile Applications",
    href: "/services/mobile-apps",
    description: "Offline-first iOS & Android apps with native ergonomics",
  },
  {
    label: "Custom ERP Systems",
    href: "/services/custom-erp",
    description: "Bespoke inventory, finance, supply-chain & ops engines",
  },
];

export const COMMAND_CASE_STUDIES: NavItem[] = [
  {
    label: "AetherFlow Supply ERP",
    href: "/work/aetherflow-erp",
    description: "Custom ERP • -42% Ops Time",
  },
  {
    label: "VeloGrid Fleet Mobile",
    href: "/work/velogrid-mobile",
    description: "Mobile App • 99.94% Offline Sync",
  },
  {
    label: "NordicLedger SaaS Platform",
    href: "/work/nordicledger-web",
    description: "Web Platform • 64ms Global p95",
  },
  {
    label: "Helios Precision MES",
    href: "/work/helios-mes-erp",
    description: "Custom ERP • +38% Floor Throughput",
  },
];

export const FOOTER_COLUMNS = {
  solutions: SOLUTION_LINKS,
  studio: [
    { label: "Case Studies", href: "/work" },
    { label: "Engineering Playbook", href: "/process" },
    { label: "About Zenvasol", href: "/about" },
    { label: "Start a Project", href: "/contact" },
  ],
};

