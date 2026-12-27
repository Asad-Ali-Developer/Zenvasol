"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowUpRight,
  Copy,
  Globe,
  Home,
  Laptop,
  Layers,
  Mail,
  Moon,
  Smartphone,
  Sun,
  Terminal,
  Workflow,
  Briefcase,
  Building2,
} from "lucide-react";
import { toast } from "sonner";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";
import {
  COMMAND_CASE_STUDIES,
  SOLUTION_LINKS,
  STUDIO_INFO,
} from "@/data/navigation";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const { setTheme } = useTheme();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const navigate = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  const copyEmail = async () => {
    onOpenChange(false);
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.email);
      toast.success("Studio email copied", {
        description: `${STUDIO_INFO.email} is now in your clipboard.`,
      });
    } catch {
      toast.info("Studio email", {
        description: STUDIO_INFO.email,
      });
    }
  };

  const switchTheme = (mode: "light" | "dark" | "system", label: string) => {
    setTheme(mode);
    onOpenChange(false);
    toast.success(`Theme switched to ${label}`);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Jump to solutions, case studies, or commands..." />
      <CommandList>
        <CommandEmpty>No matching routes or actions found.</CommandEmpty>

        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => navigate("/")}>
            <Home className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>Home</span>
            <CommandShortcut>/</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => navigate("/services")}>
            <Terminal className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>Solutions Hub</span>
            <CommandShortcut>/services</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => navigate("/work")}>
            <Briefcase className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>Case Studies Archive</span>
            <CommandShortcut>/work</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => navigate("/process")}>
            <Workflow className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>Engineering Playbook</span>
            <CommandShortcut>/process</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => navigate("/about")}>
            <Building2 className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>Studio & Philosophy</span>
            <CommandShortcut>/about</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => navigate("/contact")}>
            <Mail className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>Start a Project Scope</span>
            <CommandShortcut>/contact</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Core Solutions">
          {SOLUTION_LINKS.map((item) => {
            const Icon =
              item.href.includes("web")
                ? Globe
                : item.href.includes("mobile")
                  ? Smartphone
                  : Layers;
            return (
              <CommandItem
                key={item.href}
                onSelect={() => navigate(item.href)}
              >
                <Icon className="h-4 w-4 text-accent" strokeWidth={1.5} />
                <div className="flex flex-col">
                  <span>{item.label}</span>
                  {item.description && (
                    <span className="text-xs text-muted-foreground">
                      {item.description}
                    </span>
                  )}
                </div>
                <ArrowUpRight
                  className="ml-auto h-3.5 w-3.5 text-muted-foreground"
                  strokeWidth={1.5}
                />
              </CommandItem>
            );
          })}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Flagship Case Studies">
          {COMMAND_CASE_STUDIES.map((study) => (
            <CommandItem
              key={study.href}
              onSelect={() => navigate(study.href)}
            >
              <ArrowUpRight
                className="h-4 w-4 text-accent"
                strokeWidth={1.5}
              />
              <div className="flex flex-col">
                <span>{study.label}</span>
                {study.description && (
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {study.description}
                  </span>
                )}
              </div>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Quick Actions & Theme">
          <CommandItem onSelect={copyEmail}>
            <Copy className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>Copy Studio Email ({STUDIO_INFO.email})</span>
            <CommandShortcut>COPY</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => switchTheme("dark", "Obsidian Telemetry")}
          >
            <Moon className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>Switch to Obsidian Dark Mode</span>
          </CommandItem>
          <CommandItem
            onSelect={() => switchTheme("light", "Architectural Studio")}
          >
            <Sun className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>Switch to Architectural Light Mode</span>
          </CommandItem>
          <CommandItem onSelect={() => switchTheme("system", "System Default")}>
            <Laptop className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>Use System Theme</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

