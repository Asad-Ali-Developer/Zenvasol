import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Compass, Repeat } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { TechStackPills } from "@/components/shared/TechStackPills";
import { CTASection } from "@/components/shared/CTASection";
import { ArchitectureMatrix } from "@/components/sections/ArchitectureMatrix";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { RevealMask } from "@/components/motion/RevealMask";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Solutions Hub — Web Platforms, Mobile Apps & Custom ERPs",
  description:
    "Explore Zenvasol's engineering capabilities across Web Platforms, offline-first Mobile Applications, and Custom ERP Systems.",
};

const ENGAGEMENT_MODELS = [
  {
    code: "Model 01 · Milestone Delivery",
    title: "Fixed-Scope Architecture & Build",
    icon: Compass,
    idealFor: "Well-defined launches, MVPs, v2 replatforms, and phased ERP modules.",
    highlights: [
      "Guaranteed milestone schedule & locked budget envelope",
      "Upfront architecture blueprint & interactive UI prototypes",
      "Two-week staging releases with stakeholder acceptance",
      "30-day post-launch hypercare & full repo handoff",
    ],
    ctaParam: "web" as const,
  },
  {
    code: "Model 02 · Continuous Velocity",
    title: "Dedicated Engineering Retainer",
    icon: Repeat,
    idealFor: "Growing SaaS companies and enterprises evolving mission-critical platforms.",
    highlights: [
      "Senior principal architect + full-stack engineering pod",
      "Direct Slack/Linear integration with your product team",
      "Continuous roadmap shipping, performance tuning & security updates",
      "Flexible monthly capacity with transparent sprint telemetry",
    ],
    ctaParam: "full-suite" as const,
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 arch-grid-bg opacity-45"
        />
        <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-18 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <RevealMask>
              <p className="telemetry-label text-accent">
                Solutions Hub · Web, Mobile & ERP
              </p>
            </RevealMask>
            <RevealMask delay={0.05}>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
                Full-lifecycle software engineering for high-leverage teams.
              </h1>
            </RevealMask>
            <RevealMask delay={0.1}>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Whether launching a multi-tenant web product, equipping field
                operators with offline mobile apps, or replacing brittle ERP
                licenses—we architect systems built to endure.
              </p>
            </RevealMask>
          </div>
        </div>
      </section>

      {/* Side-by-Side Capability Overview */}
      <section className="py-18 sm:py-24 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="01 · Core Capabilities"
            title="Select a capability to inspect architecture & deliverables"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <SpotlightCard
                key={service.slug}
                className="p-7 flex flex-col justify-between"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <ServiceIcon name={service.iconName} size="lg" />
                    <Badge variant="telemetry">{service.typicalTimeline}</Badge>
                  </div>

                  <div>
                    <p className="telemetry-label text-accent">
                      {service.eyebrow}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {service.summary}
                    </p>
                  </div>

                  <div className="space-y-2 border-t border-border pt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                      KEY DELIVERABLES
                    </p>
                    <ul className="space-y-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item.title}
                          className="flex items-center gap-2 text-xs text-foreground"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-accent"
                            strokeWidth={1.6}
                          />
                          <span>{item.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <TechStackPills items={service.techStack} limit={5} />
                  </div>
                </div>

                <div className="mt-7 flex items-center gap-2.5 border-t border-border pt-5">
                  <Button asChild variant="accent" className="flex-1">
                    <Link href={`/services/${service.slug}`}>
                      Inspect Spec
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href={`/contact?service=${service.category}`}>
                      Scope
                    </Link>
                  </Button>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Architecture Stack Matrix */}
      <section className="py-18 sm:py-24 border-b border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="02 · Architecture Stack Matrix"
            title="Inspect our layered engineering blueprints"
            description="Switch between Web, Mobile, and Custom ERP tracks to see how we structure interface, contracts, and persistence."
          />

          <ArchitectureMatrix />
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-18 sm:py-24 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="03 · Engagement Models"
            title="Flexible partnership structures"
            description="Clear commercial alignment—no surprise change orders or bloated agency overhead."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {ENGAGEMENT_MODELS.map((model) => {
              const Icon = model.icon;
              return (
                <SpotlightCard
                  key={model.code}
                  className="p-7 sm:p-9 flex flex-col justify-between"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="telemetry-label text-accent">
                        {model.code}
                      </span>
                      <span className="icon-frame h-10 w-10 text-accent">
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-semibold text-foreground">
                        {model.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">
                          Best for:
                        </span>{" "}
                        {model.idealFor}
                      </p>
                    </div>

                    <ul className="space-y-3 pt-2">
                      {model.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-foreground/90"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            strokeWidth={1.5}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-border pt-5">
                    <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                      <Link href={`/contact?service=${model.ctaParam}`}>
                        Discuss This Model
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      </Link>
                    </Button>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="ARCHITECTURE CONSULTATION"
        headline="Not sure which engagement track fits your roadmap?"
        description="Walk us through your current systems and constraints. We'll help you map the leanest path to production."
      />
    </div>
  );
}

