"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SharedTabIndicatorProps {
  layoutId: string;
  className?: string;
}

export function SharedTabIndicator({
  layoutId,
  className,
}: SharedTabIndicatorProps) {
  return (
    <motion.span
      layoutId={layoutId}
      transition={{
        type: "spring",
        stiffness: 420,
        damping: 32,
      }}
      className={cn(
        "absolute inset-0 -z-10 rounded-lg border border-accent/30 bg-accent-tint",
        className
      )}
    />
  );
}

