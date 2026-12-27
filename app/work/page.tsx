import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import { ProjectFilterGrid } from "@/components/sections/ProjectFilterGrid";
import { CTASection } from "@/components/shared/CTASection";
import { RevealMask } from "@/components/motion/RevealMask";

export const metadata: Metadata = {
  title: "Case Studies Archive — Web, Mobile & Custom ERP Work",
  description:
    "Filterable archive of production Web Platforms, Mobile Applications, and Custom ERP systems engineered by Zenvasol.",
};

export default function WorkPage() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 arch-grid-bg opacity-45"
        />
        <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-18 sm:px-6 sm:pt-20 sm:pb-22 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <RevealMask>
              <p className="telemetry-label text-accent">
                Production Archive · {PROJECTS.length} Case Studies
              </p>
            </RevealMask>
            <RevealMask delay={0.05}>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
                Systems shipped. Telemetry verified.
              </h1>
            </RevealMask>
            <RevealMask delay={0.1}>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Every case study documents the operational bottleneck, the
                architecture we built to solve it, and the measured impact after
                go-live.
              </p>
            </RevealMask>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-22 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectFilterGrid projects={PROJECTS} />
        </div>
      </section>

      <CTASection
        eyebrow="BUILD YOUR NEXT CASE STUDY"
        headline="Have a complex operational problem waiting for clean engineering?"
        description="Share your scope and target timeline. We'll respond with concrete architectural thoughts within 24 hours."
      />
    </div>
  );
}

