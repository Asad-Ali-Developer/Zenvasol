import type { Metadata } from "next";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CTASection } from "@/components/shared/CTASection";
import { RevealMask } from "@/components/motion/RevealMask";

export const metadata: Metadata = {
  title: "Engineering Playbook — Delivery Process & QA",
  description:
    "How Zenvasol delivers enterprise Web, Mobile, and Custom ERP software from Discovery and Architecture to Automated QA and Zero-Downtime Launch.",
};

export default function ProcessPage() {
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
                Engineering Playbook · 5 Phases
              </p>
            </RevealMask>
            <RevealMask delay={0.05}>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
                De-risked delivery from discovery to production cutover.
              </h1>
            </RevealMask>
            <RevealMask delay={0.1}>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Enterprise software fails when architecture is improvised mid-build.
                Our five-stage playbook enforces strict quality gates, live
                staging visibility, and verifiable data migrations.
              </p>
            </RevealMask>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            {[
              { label: "SPRINT CADENCE", value: "2-Week Vertical Slices" },
              { label: "STAGING VISIBILITY", value: "Live PR Previews" },
              { label: "QUALITY GATES", value: "Playwright + Strict TS" },
              { label: "CUTOVER STRATEGY", value: "Parallel Zero-Halt" },
            ].map((spec) => (
              <div
                key={spec.label}
                className="bg-card/90 p-5 dark:bg-[#0D1528]/90"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                  {spec.label}
                </p>
                <p className="mt-1.5 font-display text-sm font-semibold text-foreground sm:text-base">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-18 sm:py-24 border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProcessTimeline />
        </div>
      </section>

      <CTASection
        eyebrow="START PHASE 01"
        headline="Ready to kick off Discovery & Architecture?"
        description="Book an engineering scoping call to walk through your current stack, workflows, and target rollout window."
      />
    </div>
  );
}

