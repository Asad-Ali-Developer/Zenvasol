"use client";

import { Command as CommandIcon } from "lucide-react";

export function HeroCommandTrigger() {
  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("zenvasol:open-command"));
  };

  return (
    <button
      type="button"
      onClick={openCommandPalette}
      className="group inline-flex items-center gap-2.5 rounded-xl border border-border bg-card/75 px-3.5 py-2 text-xs text-muted-foreground backdrop-blur-md transition-all hover:border-accent/50 hover:text-foreground cursor-pointer"
    >
      <CommandIcon className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
      <span>Press</span>
      <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[11px] text-foreground">
        ⌘K
      </kbd>
      <span>to jump to Web, Mobile, ERP or switch themes</span>
    </button>
  );
}

