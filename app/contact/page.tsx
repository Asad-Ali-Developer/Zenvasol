import * as React from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Clock, Lock, Mail, Sparkles } from "lucide-react";
import { ContactProjectForm } from "@/components/forms/ContactProjectForm";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { RevealMask } from "@/components/motion/RevealMask";
import { STUDIO_INFO } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Start a Project — Scope & Engineering Inquiry",
  description:
    "Configure your Web Platform, Mobile Application, or Custom ERP scope and connect directly with Zenvasol's principal architects.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 arch-grid-bg opacity-45"
        />
        <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <RevealMask>
              <p className="telemetry-label text-accent">
                Project Scope & Inquiry · Direct to Architects
              </p>
            </RevealMask>
            <RevealMask delay={0.05}>
              <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[54px] lg:leading-[1.06]">
                Configure your project scope.
              </h1>
            </RevealMask>
            <RevealMask delay={0.1}>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Share the fundamentals of your Web Platform, Mobile App, or
                Custom ERP build. No sales gatekeepers—your brief goes straight
                to the senior engineers who will architect the solution.
              </p>
            </RevealMask>
          </div>
        </div>
      </section>

      {/* Main Split Form & Aesthetic Sticky Sidebar */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Form Panel */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl border border-border bg-card/85 p-6 sm:p-9 shadow-sm dark:bg-[#0D1528]/80">
                <React.Suspense
                  fallback={
                    <div className="py-12 text-center text-xs font-medium text-muted-foreground">
                      Loading scope configurator...
                    </div>
                  }
                >
                  <ContactProjectForm />
                </React.Suspense>
              </div>
            </div>

            {/* Sticky Studio Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              {/* Direct Contact Card */}
              <SpotlightCard className="p-7 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-tint px-3 py-1">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  <span className="text-xs font-medium text-accent">
                    Replies within 24 hours
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    Prefer direct email?
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Send RFPs, architecture diagrams, or walkthroughs straight
                    to our engineering inbox.
                  </p>
                </div>

                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="group flex items-center justify-between rounded-xl border border-border bg-secondary/45 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/50"
                >
                  <span className="inline-flex items-center gap-2.5 min-w-0">
                    <Mail
                      className="h-4 w-4 shrink-0 text-accent"
                      strokeWidth={1.5}
                    />
                    <span className="truncate">{STUDIO_INFO.email}</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    strokeWidth={1.5}
                  />
                </a>
              </SpotlightCard>

              {/* Connected Next-Steps Timeline Card */}
              <SpotlightCard className="p-7 space-y-6">
                <div className="space-y-1">
                  <h3 className="font-display text-base font-semibold text-foreground">
                    What happens next
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Clear engineering process from first reply to kickoff.
                  </p>
                </div>

                <ol className="relative space-y-6">
                  {/* Delicate vertical connector line */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[17px] top-9 bottom-9 w-px bg-border"
                  />

                  {[
                    {
                      icon: Clock,
                      title: "Technical review",
                      meta: "Within 24 hours",
                      body: "A principal engineer reviews your scope, stack, and integration requirements.",
                    },
                    {
                      icon: Sparkles,
                      title: "30-min architecture call",
                      meta: "Direct & focused",
                      body: "We align on constraints, data migration risks, and phasing options.",
                    },
                    {
                      icon: Lock,
                      title: "Proposal & roadmap",
                      meta: "NDA available",
                      body: "You receive clear milestones, commercial options, and target timeline.",
                    },
                  ].map((step) => {
                    const Icon = step.icon;
                    return (
                      <li
                        key={step.title}
                        className="relative flex items-start gap-3.5"
                      >
                        <span className="icon-frame relative z-10 h-9 w-9 shrink-0 text-accent">
                          <Icon className="h-4 w-4" strokeWidth={1.5} />
                        </span>
                        <div className="space-y-0.5 pt-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-display text-sm font-semibold text-foreground">
                              {step.title}
                            </p>
                            <span className="text-[11px] font-medium text-accent">
                              · {step.meta}
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed text-muted-foreground">
                            {step.body}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </SpotlightCard>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
