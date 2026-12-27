import * as React from "react";
import { cn } from "@/lib/utils";

export interface ZenvasolLogoProps {
  variant?: "icon" | "horizontal";
  themeMode?: "auto" | "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 28, text: "text-base" },
  md: { icon: 32, text: "text-[18px]" },
  lg: { icon: 40, text: "text-xl" },
} as const;

export function ZenvasolLogo({
  variant = "horizontal",
  themeMode = "auto",
  size = "md",
  className,
}: ZenvasolLogoProps) {
  const { icon, text } = SIZE_MAP[size];

  const primaryStrokeClass =
    themeMode === "light"
      ? "stroke-[#182238]"
      : themeMode === "dark"
        ? "stroke-[#F1F5F9]"
        : "stroke-[#182238] dark:stroke-[#F1F5F9]";

  const primaryFillClass =
    themeMode === "light"
      ? "fill-[#182238]"
      : themeMode === "dark"
        ? "fill-[#F1F5F9]"
        : "fill-[#182238] dark:fill-[#F1F5F9]";

  const accentStrokeClass =
    themeMode === "light"
      ? "stroke-[#4E8C7D]"
      : themeMode === "dark"
        ? "stroke-[#5EC2A8]"
        : "stroke-[#4E8C7D] dark:stroke-[#5EC2A8]";

  const accentFillClass =
    themeMode === "light"
      ? "fill-[#4E8C7D]"
      : themeMode === "dark"
        ? "fill-[#5EC2A8]"
        : "fill-[#4E8C7D] dark:fill-[#5EC2A8]";

  const frameClass =
    themeMode === "light"
      ? "fill-[#FFFFFF] stroke-[#E2E8F0]"
      : themeMode === "dark"
        ? "fill-[#10182B] stroke-[#94A3B8]/25"
        : "fill-[#FFFFFF] stroke-[#E2E8F0] dark:fill-[#10182B] dark:stroke-[#94A3B8]/25";

  const wordmarkClass =
    themeMode === "light"
      ? "text-[#182238]"
      : themeMode === "dark"
        ? "text-[#F1F5F9]"
        : "text-[#182238] dark:text-[#F1F5F9]";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 select-none group",
        className
      )}
    >
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 group-hover:scale-[1.03]"
      >
        <rect
          x="1.5"
          y="1.5"
          width="45"
          height="45"
          rx="11"
          strokeWidth="1.5"
          className={frameClass}
        />
        {/* Subtle structural corner ticks */}
        <path
          d="M8.5 11.5V8.5H11.5M39.5 36.5V39.5H36.5"
          strokeWidth="1.25"
          strokeLinecap="round"
          className="stroke-border"
        />
        {/* Upper indigo-ink interlocking ribbon */}
        <path
          d="M13 15.5H32.5C34.2 15.5 35.1 17.5 33.9 18.7L22.5 30.1"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={primaryStrokeClass}
        />
        {/* Lower sage interlocking ribbon */}
        <path
          d="M35 32.5H15.5C13.8 32.5 12.9 30.5 14.1 29.3L25.5 17.9"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={accentStrokeClass}
        />
        {/* Telemetry nodes */}
        <circle cx="34.2" cy="15.5" r="2.1" className={accentFillClass} />
        <circle cx="13.8" cy="32.5" r="2.1" className={primaryFillClass} />
      </svg>

      {variant === "horizontal" && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display font-semibold tracking-[-0.04em]",
              text,
              wordmarkClass
            )}
          >
            Zenva
            <span className="text-[#4E8C7D] dark:text-[#5EC2A8]">sol</span>
          </span>
          <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
            Systems Studio
          </span>
        </span>
      )}
    </span>
  );
}

