import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { RevealMask } from "@/components/motion/RevealMask";
import { STUDIO_INFO } from "@/data/navigation";

interface CTASectionProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  primaryLabel?: string;
  preselectedService?: "web" | "mobile" | "erp" | "full-suite";
}

export function CTASection({
  eyebrow = "INITIATE ENGAGEMENT",
  headline = "Ready to architect software your team actually loves using?",
  description = "Tell us what you're building or modernizing—whether a flagship Web Platform, offline-first Mobile App, or Custom ERP. A senior architect responds within 24 hours.",
  primaryLabel = "Configure Project Scope",
  preselectedService,
}: CTASectionProps) {
  const contactHref = preselectedService
    ? `/contact?service=${preselectedService}`
    : "/contact";

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-[#182238] px-6 py-14 text-[#F1F5F9] shadow-2xl sm:px-12 sm:py-18 dark:bg-[#0D1528]">
          {/* Subtle architectural dot grid & sage radial highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundSize: "32px 32px",
              backgroundImage:
                "radial-gradient(circle, rgba(94, 194, 168, 0.45) 1px, transparent 1px)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#5EC2A8]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#4E8C7D]/15 blur-3xl"
          />

          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <RevealMask>
                <p className="telemetry-label inline-flex items-center gap-2 text-[#5EC2A8]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#5EC2A8]" />
                  {eyebrow}
                </p>
              </RevealMask>

              <RevealMask delay={0.05}>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
                  {headline}
                </h2>
              </RevealMask>

              <RevealMask delay={0.1}>
                <p className="text-base leading-relaxed text-[#CBD5E1]">
                  {description}
                </p>
              </RevealMask>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <MagneticButton>
                <Button
                  asChild
                  size="xl"
                  className="bg-[#5EC2A8] text-[#090E1A] hover:bg-[#6FD0B7] font-semibold shadow-lg"
                >
                  <Link href={contactHref}>
                    {primaryLabel}
                    <ArrowUpRight className="h-4.5 w-4.5" strokeWidth={1.75} />
                  </Link>
                </Button>
              </MagneticButton>

              <Button
                asChild
                size="xl"
                variant="outline"
                className="border-white/20 bg-white/5 text-white hover:border-[#5EC2A8]/60 hover:bg-white/10"
              >
                <a href={`mailto:${STUDIO_INFO.email}`}>
                  <Mail className="h-4 w-4 text-[#5EC2A8]" strokeWidth={1.5} />
                  {STUDIO_INFO.email}
                </a>
              </Button>
            </div>
          </div>

          <div className="relative z-10 mt-10 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-white/12 pt-6 text-xs font-medium text-[#94A3B8]">
            <span>NDA ready on request</span>
            <span>Fixed scope or retainer</span>
            <span>100% IP ownership</span>
            <span className="text-[#5EC2A8]">{STUDIO_INFO.responseSla}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

