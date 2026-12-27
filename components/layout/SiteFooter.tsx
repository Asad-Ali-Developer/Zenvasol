import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { ZenvasolLogo } from "@/components/brand/ZenvasolLogo";
import { FOOTER_COLUMNS, STUDIO_INFO } from "@/data/navigation";

const SOCIAL_LINKS = [
  { label: "GitHub", href: STUDIO_INFO.github },
  { label: "LinkedIn", href: STUDIO_INFO.linkedin },
  { label: "X", href: STUDIO_INFO.x },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-card/45 dark:bg-[#070B14]">
      {/* Subtle architectural top accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-5">
            <Link href="/" className="inline-flex">
              <ZenvasolLogo variant="horizontal" size="md" />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Independent engineering studio building high-velocity web
              platforms, offline-first mobile apps, and custom ERP systems.
            </p>

            {/* Refined availability status pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/85 px-3.5 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="text-xs font-medium text-foreground">
                Available for Q1–Q2 engagements
              </span>
            </div>
          </div>

          {/* Solutions Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold text-foreground">
              Solutions
            </h3>
            <ul className="space-y-3">
              {FOOTER_COLUMNS.solutions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-opacity hover:opacity-80"
                >
                  All solutions
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold text-foreground">
              Studio
            </h3>
            <ul className="space-y-3">
              {FOOTER_COLUMNS.studio.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-foreground">
              Get in touch
            </h3>

            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="group flex items-center justify-between rounded-xl border border-border bg-card/80 px-4 py-3 transition-colors hover:border-accent/50"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Mail
                  className="h-4 w-4 shrink-0 text-accent"
                  strokeWidth={1.5}
                />
                <span className="truncate text-sm font-medium text-foreground">
                  {STUDIO_INFO.email}
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                strokeWidth={1.5}
              />
            </a>

            <p className="text-xs text-muted-foreground">
              Direct to principal architects · Response within 24 hours.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3 opacity-70" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Location Bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Zenvasol. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>{STUDIO_INFO.location}</span>
            <Link
              href="/contact"
              className="font-medium text-foreground transition-colors hover:text-accent"
            >
              Start a project →
            </Link>
          </div>
        </div>
      </div>

      {/* Seamless subtle bottom wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden px-4 pt-2 pb-1 text-center"
        style={{
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.9) 10%, rgba(0,0,0,0.08) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.9) 10%, rgba(0,0,0,0.08) 100%)",
        }}
      >
        <span className="block font-display text-[clamp(3.6rem,15vw,11.5rem)] font-semibold leading-[0.78] tracking-[-0.06em] text-foreground/[0.045] dark:text-foreground/[0.05]">
          Zenvasol
        </span>
      </div>
    </footer>
  );
}
