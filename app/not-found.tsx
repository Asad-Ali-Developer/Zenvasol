import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[72vh] items-center justify-center overflow-hidden px-4 py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 arch-grid-bg opacity-45"
      />
      <div className="relative z-10 max-w-lg text-center space-y-6">
        <span className="icon-frame mx-auto h-12 w-12 text-accent">
          <Compass className="h-6 w-6" strokeWidth={1.5} />
        </span>

        <p className="telemetry-label text-accent">Error 404 · Route Not Found</p>

        <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Coordinates outside mapped architecture
        </h1>

        <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
          The page or slug you requested doesn&apos;t exist in the current
          Zenvasol registry. Return to the main showcase or press{" "}
          <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-xs text-foreground">
            ⌘K
          </kbd>{" "}
          to jump anywhere instantly.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button asChild variant="accent" size="lg">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              Return Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/work">Browse Case Studies</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

