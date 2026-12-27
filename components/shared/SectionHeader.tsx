import * as React from "react";
import { RevealMask } from "@/components/motion/RevealMask";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center"
          ? "items-center text-center max-w-3xl mx-auto"
          : "md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className={cn("space-y-3", align === "left" && "max-w-2xl")}>
        <RevealMask>
          <p className="telemetry-label inline-flex items-center gap-2 text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {eyebrow}
          </p>
        </RevealMask>

        <RevealMask delay={0.05}>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
        </RevealMask>

        {description && (
          <RevealMask delay={0.1}>
            <p className="text-base leading-relaxed text-muted-foreground">
              {description}
            </p>
          </RevealMask>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

