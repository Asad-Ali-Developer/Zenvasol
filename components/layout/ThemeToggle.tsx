"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = mounted ? resolvedTheme === "dark" : true;

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={handleToggle}
          aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className="relative overflow-hidden rounded-lg border-border bg-card/70 hover:border-accent/50"
        >
          <Sun
            strokeWidth={1.5}
            className={`h-[18px] w-[18px] text-foreground transition-all duration-300 ${
              isDark
                ? "rotate-0 scale-100 opacity-100"
                : "-rotate-90 scale-0 opacity-0"
            }`}
          />
          <Moon
            strokeWidth={1.5}
            className={`absolute h-[18px] w-[18px] text-foreground transition-all duration-300 ${
              isDark
                ? "rotate-90 scale-0 opacity-0"
                : "rotate-0 scale-100 opacity-100"
            }`}
          />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        {isDark ? "Architectural Light Mode" : "Obsidian Dark Mode"}
      </TooltipContent>
    </Tooltip>
  );
}

