import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { RevealMask } from "@/components/motion/RevealMask";

export interface TelemetrySpecItem {
  label: string;
  value: string;
}

interface DetailHeroProps {
  backHref: string;
  backLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  badgeText?: string;
  telemetrySpecs: TelemetrySpecItem[];
  actions?: React.ReactNode;
}

export function DetailHero({
  backHref,
  backLabel,
  eyebrow,
  title,
  description,
  badgeText,
  telemetrySpecs,
  actions,
}: DetailHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Subtle architectural backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 arch-grid-bg opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--accent-tint)_0%,transparent_58%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            {backLabel}
          </Link>

          {badgeText && <Badge variant="accent">{badgeText}</Badge>}
        </div>

        <div className="mt-8 max-w-4xl space-y-5">
          <RevealMask>
            <p className="telemetry-label text-accent">{eyebrow}</p>
          </RevealMask>

          <RevealMask delay={0.05}>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
              {title}
            </h1>
          </RevealMask>

          <RevealMask delay={0.1}>
            <p className="max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
          </RevealMask>

          {actions && <div className="pt-2 flex flex-wrap gap-3">{actions}</div>}
        </div>

        {/* Project / Service Telemetry Strip */}
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
          {telemetrySpecs.map((spec) => (
            <div
              key={spec.label}
              className="bg-card/90 p-5 dark:bg-[#0D1528]/90"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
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
  );
}

interface DetailPageFallbackProps {
  backHref: string;
  backLabel: string;
}

export function DetailPageFallback({
  backHref,
  backLabel,
}: DetailPageFallbackProps) {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 arch-grid-bg opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--accent-tint)_0%,transparent_58%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              {backLabel}
            </Link>
            <div className="h-6 w-28 animate-pulse rounded-full bg-secondary/70" />
          </div>

          <div className="mt-8 max-w-4xl space-y-5">
            <div className="h-4 w-44 animate-pulse rounded bg-accent/20" />
            <div className="h-12 w-3/4 animate-pulse rounded-lg bg-secondary/70 sm:h-14" />
            <div className="space-y-2.5">
              <div className="h-5 w-full max-w-2xl animate-pulse rounded bg-secondary/50" />
              <div className="h-5 w-4/5 max-w-xl animate-pulse rounded bg-secondary/50" />
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <div className="h-11 w-48 animate-pulse rounded-xl bg-accent/25" />
              <div className="h-11 w-44 animate-pulse rounded-xl bg-secondary/60" />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="space-y-2 bg-card/90 p-5 dark:bg-[#0D1528]/90"
              >
                <div className="h-3 w-20 animate-pulse rounded bg-secondary/60" />
                <div className="h-5 w-28 animate-pulse rounded bg-secondary/80" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-22">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <div className="h-4 w-40 animate-pulse rounded bg-accent/20" />
            <div className="h-9 w-80 animate-pulse rounded-lg bg-secondary/70" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-36 animate-pulse rounded-2xl border border-border bg-card/60 p-6"
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

