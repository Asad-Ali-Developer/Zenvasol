import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Shield, Sparkles, Terminal } from "lucide-react";
import { ENGINEERING_PRINCIPLES, TECH_RADAR } from "@/data/process";
import { STUDIO_INFO } from "@/data/navigation";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { TechStackPills } from "@/components/shared/TechStackPills";
import { CTASection } from "@/components/shared/CTASection";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { RevealMask } from "@/components/motion/RevealMask";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Zenvasol — Studio Philosophy & Technology Radar",
  description:
    "The engineering principles, founder story, and production technology radar behind Zenvasol.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 arch-grid-bg opacity-45"
        />
        <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-18 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <RevealMask>
              <p className="telemetry-label text-accent">
                About Zenvasol · Studio & Founder
              </p>
            </RevealMask>
            <RevealMask delay={0.05}>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
                Small, senior, and relentlessly allergic to software bloat.
              </h1>
            </RevealMask>
            <RevealMask delay={0.1}>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Zenvasol was founded to bridge the gap between design-forward
                product studios and heavy enterprise ERP integrators—delivering
                mission-critical systems that are both rock-solid underneath and
                effortless to operate.
              </p>
            </RevealMask>
          </div>
        </div>
      </section>

      {/* Studio Story & Credentials */}
      <section className="py-18 sm:py-24 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <p className="telemetry-label text-accent">01 · Why We Exist</p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">
                Built by principal engineers who stay in the codebase
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                Traditional agencies pitch with senior partners and staff the
                actual build with rotating junior generalists. Meanwhile, legacy
                ERP vendors lock teams into rigid multi-year licenses that still
                require dozens of fragile Excel sheets to close the month.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                We take a deliberately focused model: Zenvasol partners with a
                small cohort of ambitious operators each quarter. You work
                directly with the architects designing your database schema,
                crafting your UI system, and verifying your production cutover.
              </p>
              <div className="pt-2">
                <Button asChild variant="accent" size="lg">
                  <Link href="/contact">
                    Start a Conversation
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SpotlightCard className="p-7 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="telemetry-label text-accent">
                    STUDIO CREDENTIALS
                  </span>
                  <Badge variant="accent">ACTIVE</Badge>
                </div>

                <dl className="space-y-4">
                  {[
                    {
                      term: "Operating Model",
                      value: "Independent Senior Engineering Studio",
                    },
                    {
                      term: "Core Verticals",
                      value: "Supply Chain, Logistics, FinTech, Manufacturing, B2B SaaS",
                    },
                    {
                      term: "Time-Zone Overlap",
                      value: "US East / Europe / MENA Synchronous Collaboration",
                    },
                    {
                      term: "Direct Channel",
                      value: STUDIO_INFO.email,
                    },
                  ].map((item) => (
                    <div
                      key={item.term}
                      className="border-b border-border pb-3.5 last:border-0 last:pb-0"
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                        {item.term}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-foreground">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="py-18 sm:py-24 border-b border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="02 · Engineering Principles"
            title="Zero bloat. Human-first UX."
            description="Four non-negotiable standards that govern every architecture review and pull request at Zenvasol."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {ENGINEERING_PRINCIPLES.map((item, idx) => {
              const Icon =
                idx === 0
                  ? Terminal
                  : idx === 1
                    ? Sparkles
                    : idx === 2
                      ? Shield
                      : CheckCircle2;
              return (
                <SpotlightCard key={item.index} className="p-7 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="telemetry-label text-accent">
                      PRINCIPLE {item.index}
                    </span>
                    <span className="icon-frame h-9 w-9 text-accent">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.5} />
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Radar */}
      <section className="py-18 sm:py-24 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="03 · Technology Radar"
            title="Boringly reliable at the core. Modern at the surface."
            description="We choose battle-tested, strictly typed tools with long-term community backing—so your team is never stranded on hypeware."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TECH_RADAR.map((group) => (
              <SpotlightCard key={group.category} className="p-7 space-y-5">
                <div>
                  <span className="telemetry-label text-accent">
                    {group.ring}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                    {group.category}
                  </h3>
                </div>
                <TechStackPills items={group.items} />
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="WORK WITH ZENVASOL"
        headline="Looking for an engineering partner that sweats the details?"
        description="Send us your project context and let's evaluate how we can help ship your next milestone."
      />
    </div>
  );
}

