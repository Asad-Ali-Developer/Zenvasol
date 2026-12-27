"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Command as CommandIcon,
  Home,
  Layers,
  Mail,
  Menu,
  Workflow,
} from "lucide-react";
import { ZenvasolLogo } from "@/components/brand/ZenvasolLogo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { CommandPalette } from "@/components/layout/CommandPalette";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  MAIN_NAV_ITEMS,
  SOLUTION_LINKS,
  STUDIO_INFO,
} from "@/data/navigation";
import { cn } from "@/lib/utils";

const NAV_ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  "/": Home,
  "/services": Layers,
  "/work": Briefcase,
  "/process": Workflow,
  "/about": Building2,
  "/contact": Mail,
};

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [commandOpen, setCommandOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const handleOpenEvent = () => setCommandOpen(true);
    window.addEventListener("zenvasol:open-command", handleOpenEvent);
    return () =>
      window.removeEventListener("zenvasol:open-command", handleOpenEvent);
  }, []);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const drawerNavItems = [
    {
      label: "Home",
      href: "/",
      description: "Overview & featured capabilities",
    },
    ...MAIN_NAV_ITEMS,
  ];

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled ? "py-2.5" : "py-4"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={cn(
              "flex h-15 items-center justify-between rounded-2xl border px-4 sm:px-5 transition-all duration-300",
              scrolled
                ? "glass-surface border-border/90 shadow-[0_8px_30px_rgba(9,14,26,0.08)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)]"
                : "border-border/60 bg-card/55 backdrop-blur-md dark:bg-[#0D1527]/50"
            )}
          >
            {/* Brand Lockup */}
            <Link
              href="/"
              aria-label="Zenvasol Home"
              className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ZenvasolLogo variant="horizontal" size="sm" />
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-1"
            >
              {MAIN_NAV_ITEMS.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative px-3.5 py-2 text-sm font-medium transition-colors rounded-lg",
                      active
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="zenvasol-active-nav"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-lg border border-accent/25 bg-accent-tint"
                      />
                    )}
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setCommandOpen(true)}
                aria-label="Open Command Palette"
                className="hidden sm:inline-flex h-9.5 items-center gap-2 rounded-lg border-border bg-card/70 px-3 text-xs text-muted-foreground hover:text-foreground"
              >
                <CommandIcon
                  className="h-3.5 w-3.5 text-accent"
                  strokeWidth={1.5}
                />
                <span className="hidden lg:inline">Quick Jump</span>
                <kbd className="rounded border border-border bg-secondary/80 px-1.5 py-0.5 font-mono text-[10px] text-foreground">
                  ⌘K
                </kbd>
              </Button>

              <ThemeToggle />

              <Button
                asChild
                variant="accent"
                size="sm"
                className="hidden lg:inline-flex h-9.5 px-4 font-medium"
              >
                <Link href="/contact">
                  Scope a Build
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </Button>

              {/* Floating Glass Navigation Sidebar Drawer */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label="Open navigation menu"
                    className="md:hidden rounded-lg border-border bg-card/70"
                  >
                    <Menu className="h-4.5 w-4.5" strokeWidth={1.5} />
                  </Button>
                </SheetTrigger>

                <SheetContent
                  side="right"
                  className="overflow-hidden p-0 flex flex-col"
                >
                  {/* Subtle radial ambient highlight at top */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/15 blur-3xl"
                  />

                  {/* Drawer Header */}
                  <div className="relative px-6 pt-6 pb-5 border-b border-border/80">
                    <SheetHeader className="pr-10">
                      <SheetTitle>
                        <ZenvasolLogo variant="horizontal" size="sm" />
                      </SheetTitle>
                      <SheetDescription className="pt-2">
                        <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                          </span>
                          Available for Q1–Q2 projects
                        </span>
                      </SheetDescription>
                    </SheetHeader>
                  </div>

                  {/* Scrollable Navigation Body */}
                  <div className="relative flex-1 overflow-y-auto px-4 py-5 space-y-6">
                    {/* Primary Routes */}
                    <div className="space-y-1">
                      <p className="px-3 pb-1.5 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                        Navigation
                      </p>
                      <nav
                        aria-label="Mobile Navigation"
                        className="flex flex-col gap-1"
                      >
                        {drawerNavItems.map((item) => {
                          const active = isRouteActive(item.href);
                          const Icon = NAV_ICONS[item.href] ?? Home;

                          return (
                            <SheetClose asChild key={item.href}>
                              <Link
                                href={item.href}
                                className={cn(
                                  "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all",
                                  active
                                    ? "bg-accent-tint text-foreground"
                                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                                )}
                              >
                                {active && (
                                  <span
                                    aria-hidden="true"
                                    className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full bg-accent"
                                  />
                                )}
                                <span
                                  className={cn(
                                    "flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-lg border transition-colors",
                                    active
                                      ? "border-accent/35 bg-card text-accent"
                                      : "border-border/80 bg-card/60 text-muted-foreground group-hover:text-foreground"
                                  )}
                                >
                                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block font-display text-sm font-semibold leading-tight text-foreground">
                                    {item.label}
                                  </span>
                                  {item.description && (
                                    <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                                      {item.description}
                                    </span>
                                  )}
                                </span>
                                <ArrowUpRight
                                  className={cn(
                                    "h-3.5 w-3.5 shrink-0 transition-all",
                                    active
                                      ? "text-accent opacity-100"
                                      : "opacity-0 -translate-x-1 group-hover:opacity-70 group-hover:translate-x-0"
                                  )}
                                  strokeWidth={1.5}
                                />
                              </Link>
                            </SheetClose>
                          );
                        })}
                      </nav>
                    </div>

                    {/* Quick Solution Tracks */}
                    <div className="space-y-2.5 px-1">
                      <p className="px-2 text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
                        Core Solutions
                      </p>
                      <div className="flex flex-wrap gap-2 px-1">
                        {SOLUTION_LINKS.map((solution) => (
                          <SheetClose asChild key={solution.href}>
                            <Link
                              href={solution.href}
                              className="inline-flex items-center gap-1 rounded-lg border border-border bg-card/70 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground"
                            >
                              {solution.label.replace(" Systems", "").replace(" Applications", "")}
                            </Link>
                          </SheetClose>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Clean Bottom Action Dock */}
                  <div className="relative border-t border-border/80 bg-secondary/25 p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <a
                        href={`mailto:${STUDIO_INFO.email}`}
                        className="font-medium text-muted-foreground transition-colors hover:text-accent"
                      >
                        {STUDIO_INFO.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => setCommandOpen(true)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2 py-1 text-[11px] font-medium text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <CommandIcon
                          className="h-3 w-3 text-accent"
                          strokeWidth={1.5}
                        />
                        <span>⌘K</span>
                      </button>
                    </div>

                    <SheetClose asChild>
                      <Button
                        asChild
                        variant="accent"
                        size="lg"
                        className="w-full font-semibold"
                      >
                        <Link href="/contact">
                          Start Project Scope
                          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                        </Link>
                      </Button>
                    </SheetClose>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
    </>
  );
}
