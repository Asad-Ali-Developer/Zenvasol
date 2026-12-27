import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { HeroKineticCanvas } from "@/components/motion/HeroKineticCanvas";
import { RevealMask } from "@/components/motion/RevealMask";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { CTASection } from "@/components/shared/CTASection";
import { HeroCommandTrigger } from "@/components/sections/HeroCommandTrigger";
import { HomeBento } from "@/components/sections/HomeBento";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Button } from "@/components/ui/button";
import { PROCESS_STEPS, ENGINEERING_PRINCIPLES } from "@/data/process";

const CAPABILITIES_TICKER = [
  "Web Platforms & SaaS",
  "Offline-First Mobile Apps",
  "Custom ERP Architecture",
  "ACID Inventory & Ledger Cores",
  "Design Systems & Telemetry UI",
  "Zero-Downtime Legacy Migration",
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* FULL-BLEED KINETIC HERO */}
      <section className="relative flex min-h-[86vh] items-center overflow-hidden border-b border-border -mt-20 pt-28 pb-20 sm:pt-36 sm:pb-24">
        <HeroKineticCanvas />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl space-y-7">
            {/* Live Availability Pill */}
            <RevealMask>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/80 px-3.5 py-1.5 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="text-xs font-medium text-foreground">
                  Accepting Q1–Q2 architecture engagements
                </span>
              </div>
            </RevealMask>

            {/* Primary Display Heading */}
            <RevealMask delay={0.06}>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-[64px] lg:leading-[1.05]">
                Architectural software for{" "}
                <span className="text-accent">Web, Mobile & Custom ERP</span>{" "}
                operations.
              </h1>
            </RevealMask>

            {/* Lead Copy */}
            <RevealMask delay={0.12}>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Zenvasol is an independent engineering studio crafting
                high-velocity web platforms, offline-resilient mobile apps, and
                bespoke ERP systems—built with clarity and zero operational
                bloat.
              </p>
            </RevealMask>

            {/* Primary & Secondary CTAs */}
            <RevealMask delay={0.18}>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <MagneticButton>
                  <Button
                    asChild
                    variant="accent"
                    size="xl"
                    className="font-semibold"
                  >
                    <Link href="/contact">
                      Configure Project Scope
                      <ArrowUpRight className="h-4.5 w-4.5" strokeWidth={1.75} />
                    </Link>
                  </Button>
                </MagneticButton>

                <Button asChild variant="outline" size="xl">
                  <Link href="/work">
                    Inspect Case Studies
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </Button>
              </div>
            </RevealMask>

            {/* Cmd+K Quick Command Prompt */}
            <RevealMask delay={0.24}>
              <div className="pt-1">
                <HeroCommandTrigger />
              </div>
            </RevealMask>
          </div>

          {/* Clean Hero Telemetry Strip */}
          <div className="mt-16 grid grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border overflow-hidden rounded-2xl border border-border bg-card/80 backdrop-blur-md sm:grid-cols-4 dark:bg-[#0D1528]/75">
            {[
              { label: "P95 system latency", value: "< 80ms" },
              { label: "Avg. ops time saved", value: "-42%" },
              { label: "Offline sync reliability", value: "99.94%" },
              { label: "Client IP ownership", value: "100%" },
            ].map((stat) => (
              <div key={stat.label} className="px-6 py-5">
                <p className="font-display text-2xl font-semibold text-foreground">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE CAPABILITIES TICKER */}
      <section
        aria-label="Core engineering capabilities"
        className="overflow-hidden border-b border-border bg-card/45 py-4"
      >
        <div className="animate-marquee flex items-center gap-10">
          {[...CAPABILITIES_TICKER, ...CAPABILITIES_TICKER].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex shrink-0 items-center gap-10"
            >
              <span className="text-xs font-medium tracking-wide text-muted-foreground">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-accent/70"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CORE SOLUTIONS */}
      <section className="py-20 sm:py-28 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="Solutions"
            title="Three disciplined pillars. One unified architecture."
            description="Every engagement is built from scratch around your exact operational workflows—never patched together from brittle templates."
            action={
              <Button asChild variant="outline">
                <Link href="/services">
                  Explore Solutions Hub
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </Button>
            }
          />

          <HomeBento />
        </div>
      </section>

      {/* SELECTED CASE STUDIES */}
      <section className="py-20 sm:py-28 border-b border-border bg-card/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="Selected Work"
            title="Shipped systems measured in production"
            description="Verified operational gains across supply-chain ERPs, offline cold-chain fleets, and global B2B SaaS platforms."
            action={
              <Button asChild variant="outline">
                <Link href="/work">
                  View All Case Studies
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </Button>
            }
          />

          <FeaturedWork />
        </div>
      </section>

      {/* 4-STEP ENGINEERING FLOW — Clean Swiss Hairline Strip */}
      <section className="py-20 sm:py-28 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="Engineering Flow"
            title="Predictable delivery built for enterprise trust"
            description="Clear architecture gates, bi-weekly staging builds, and automated QA eliminate surprises before launch."
            action={
              <Button asChild variant="outline">
                <Link href="/process">
                  Read Full Playbook
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </Button>
            }
          />

          <div className="grid grid-cols-1 divide-y sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x divide-border overflow-hidden rounded-2xl border border-border bg-card/75 dark:bg-[#10182B]/55">
            {PROCESS_STEPS.slice(0, 4).map((step) => (
              <div
                key={step.index}
                className="p-7 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-semibold text-accent">
                      {step.index}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.summary}
                  </p>
                </div>

                <p className="pt-4 border-t border-border/70 text-xs font-medium text-foreground/85">
                  {step.deliverables[0]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HUMAN-CRAFTED PHILOSOPHY */}
      <section className="py-20 sm:py-28 border-b border-border bg-card/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="telemetry-label inline-flex items-center gap-2 text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Philosophy
              </p>

              <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Software engineered for the people running your business every
                day.
              </h2>

              <p className="text-base leading-relaxed text-muted-foreground">
                Too much enterprise software feels slow, cluttered, and
                punishing to use. We combine systems-level database discipline
                with crisp, distraction-free interfaces so your teams work with
                confidence.
              </p>

              <div className="pt-2">
                <Button asChild variant="outline">
                  <Link href="/about">
                    Meet the Studio
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {ENGINEERING_PRINCIPLES.map((principle, idx) => {
                const Icon =
                  idx === 0
                    ? Terminal
                    : idx === 1
                      ? Cpu
                      : idx === 2
                        ? ShieldCheck
                        : CheckCircle2;
                return (
                  <SpotlightCard key={principle.index} className="p-7 space-y-3.5">
                    <span className="icon-frame h-9.5 w-9.5 text-accent">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.5} />
                    </span>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                      {principle.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {principle.description}
                    </p>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* HIGH-CONTRAST CONVERSION CTA */}
      <CTASection />
    </div>
  );
}
