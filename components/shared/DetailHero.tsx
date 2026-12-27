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

