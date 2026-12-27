export type ServiceSlug = "web-engineering" | "mobile-apps" | "custom-erp";

export type ProjectCategory = "web" | "mobile" | "erp";

export interface TelemetryMetric {
  label: string;
  value: string;
  detail: string;
}

export interface ArchitectureLayer {
  code: string;
  title: string;
  summary: string;
  technologies: string[];
}

export interface DeliverableItem {
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: ServiceSlug;
  index: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  heroDescription: string;
  iconName: "globe" | "smartphone" | "layers";
  category: ProjectCategory;
  typicalTimeline: string;
  engagementFit: string;
  keyOutcomes: TelemetryMetric[];
  architectureLayers: ArchitectureLayer[];
  deliverables: DeliverableItem[];
  techStack: string[];
  ctaHeadline: string;
  ctaDescription: string;
  relatedProjectSlugs: string[];
}

export interface CaseStudyScreenshot {
  title: string;
  caption: string;
  viewType: "desktop" | "mobile" | "architecture";
  accentMetric: string;
  highlights: string[];
}

export interface CaseStudyItem {
  slug: string;
  index: string;
  title: string;
  client: string;
  industry: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  timeline: string;
  role: string;
  headlineMetric: string;
  summary: string;
  challenge: string;
  architectureSummary: string;
  architecturePillars: {
    title: string;
    detail: string;
  }[];
  impactMetrics: TelemetryMetric[];
  engineeringHighlights: string[];
  techStack: string[];
  showcaseViews: CaseStudyScreenshot[];
  featured?: boolean;
  serviceSlug: ServiceSlug;
}

export interface ProcessStep {
  index: string;
  code: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  qualityGate: string;
}

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  shortcut?: string;
}

