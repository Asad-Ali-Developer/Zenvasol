"use client";

import * as React from "react";
import { useTheme } from "next-themes";

interface PointerState {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  active: boolean;
}

export function HeroKineticCanvas() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const [reducedMotion, setReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    if (reducedMotion) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let startTime = performance.now();

    const pointer: PointerState = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      active: false,
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !animationFrameId) {
          startTime = performance.now();
          animationFrameId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.targetX = x;
        pointer.targetY = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    const isDark = resolvedTheme !== "light";

    const palette = isDark
      ? {
          gridDot: "rgba(148, 163, 184, 0.22)",
          gridDotActive: [94, 194, 168] as const,
          gridLine: "rgba(148, 163, 184, 0.055)",
          ribbonPrimary: "rgba(94, 194, 168, 0.42)",
          ribbonSecondary: "rgba(148, 163, 184, 0.24)",
          ribbonIndigo: "rgba(56, 97, 166, 0.36)",
          nodeGlow: "rgba(94, 194, 168, 0.72)",
        }
      : {
          gridDot: "rgba(24, 34, 56, 0.16)",
          gridDotActive: [78, 140, 125] as const,
          gridLine: "rgba(24, 34, 56, 0.05)",
          ribbonPrimary: "rgba(78, 140, 125, 0.44)",
          ribbonSecondary: "rgba(24, 34, 56, 0.2)",
          ribbonIndigo: "rgba(24, 34, 56, 0.28)",
          nodeGlow: "rgba(78, 140, 125, 0.78)",
        };

    const ribbons = [
      {
        yRatio: 0.28,
        amp: 46,
        freq: 0.0022,
        speed: 0.00042,
        phase: 0,
        color: palette.ribbonPrimary,
        lineWidth: 1.75,
        zBias: -24,
      },
      {
        yRatio: 0.44,
        amp: 62,
        freq: 0.0018,
        speed: 0.00034,
        phase: 1.4,
        color: palette.ribbonIndigo,
        lineWidth: 1.4,
        zBias: 18,
      },
      {
        yRatio: 0.62,
        amp: 50,
        freq: 0.0025,
        speed: 0.00048,
        phase: 2.9,
        color: palette.ribbonPrimary,
        lineWidth: 1.5,
        zBias: -14,
      },
      {
        yRatio: 0.76,
        amp: 36,
        freq: 0.0019,
        speed: 0.0003,
        phase: 4.1,
        color: palette.ribbonSecondary,
        lineWidth: 1.15,
        zBias: 28,
      },
    ];

    const render = (now: number) => {
      if (!isVisible) {
        animationFrameId = 0;
        return;
      }

      const t = now - startTime;

      // Damped spring smoothing for cursor field
      if (pointer.active) {
        pointer.x += (pointer.targetX - pointer.x) * 0.1;
        pointer.y += (pointer.targetY - pointer.y) * 0.1;
      } else {
        pointer.x += (-1000 - pointer.x) * 0.04;
        pointer.y += (-1000 - pointer.y) * 0.04;
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Isometric architectural dot-grid & faint structural lines
      const spacing = width < 640 ? 44 : 52;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      ctx.strokeStyle = palette.gridLine;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let c = 0; c <= cols; c += 2) {
        const x = c * spacing;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 0; r <= rows; r += 2) {
        const y = r * spacing;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      const influenceRadius = 185;
      const [ar, ag, ab] = palette.gridDotActive;

      for (let r = 0; r < rows; r++) {
        const rowOffset = r % 2 === 0 ? 0 : spacing * 0.5;
        const baseY = r * spacing;
        for (let c = 0; c < cols; c++) {
          const baseX = c * spacing + rowOffset;
          const dx = pointer.x - baseX;
          const dy = pointer.y - baseY;
          const dist = Math.hypot(dx, dy);

          if (dist < influenceRadius) {
            const strength = 1 - dist / influenceRadius;
            const eased = strength * strength;
            const radius = 1.2 + eased * 2.1;
            ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, ${0.22 + eased * 0.65})`;
            ctx.beginPath();
            ctx.arc(baseX, baseY, radius, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = palette.gridDot;
            ctx.fillRect(baseX - 0.85, baseY - 0.85, 1.7, 1.7);
          }
        }
      }

      // 2. Flowing Bézier data-ribbons echoing interlocking Z curves
      const segments = 28;
      const stepX = width / segments;

      for (let i = 0; i < ribbons.length; i++) {
        const ribbon = ribbons[i];
        const pts: { x: number; y: number }[] = [];

        for (let s = 0; s <= segments; s++) {
          const x = s * stepX;
          const progress = s / segments;
          // Subtle Z-diagonal architectural inflection
          const zInflection =
            Math.sin((progress - 0.5) * Math.PI) * ribbon.zBias;
          let y =
            height * ribbon.yRatio +
            zInflection +
            Math.sin(x * ribbon.freq + t * ribbon.speed + ribbon.phase) *
              ribbon.amp +
            Math.cos(x * ribbon.freq * 0.55 - t * ribbon.speed * 0.7) *
              (ribbon.amp * 0.35);

          // Magnetic cursor bend with smooth falloff
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 220) {
            const pull = Math.pow(1 - dist / 220, 2);
            y += (dy >= 0 ? 1 : -1) * pull * 28;
          }

          pts.push({ x, y });
        }

        ctx.save();
        ctx.strokeStyle = ribbon.color;
        ctx.lineWidth = ribbon.lineWidth;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);

        for (let s = 1; s < pts.length - 1; s++) {
          const xc = (pts[s].x + pts[s + 1].x) * 0.5;
          const yc = (pts[s].y + pts[s + 1].y) * 0.5;
          ctx.quadraticCurveTo(pts[s].x, pts[s].y, xc, yc);
        }
        const last = pts[pts.length - 1];
        ctx.lineTo(last.x, last.y);
        ctx.stroke();

        // Traveling telemetry node along the ribbon
        const nodeT = ((t * ribbon.speed * 0.45 + i * 0.27) % 1 + 1) % 1;
        const idx = Math.min(
          pts.length - 2,
          Math.floor(nodeT * (pts.length - 1))
        );
        const localT = nodeT * (pts.length - 1) - idx;
        const nx = pts[idx].x + (pts[idx + 1].x - pts[idx].x) * localT;
        const ny = pts[idx].y + (pts[idx + 1].y - pts[idx].y) * localT;

        ctx.fillStyle = palette.nodeGlow;
        ctx.beginPath();
        ctx.arc(nx, ny, 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = palette.ribbonPrimary;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(nx, ny, 7, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [resolvedTheme, reducedMotion]);

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <svg
          className="h-full w-full opacity-55"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="zenvasol-static-grid"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.7"
                className="text-border"
              />
              <circle
                cx="0"
                cy="0"
                r="1.4"
                fill="currentColor"
                className="text-accent/40"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#zenvasol-static-grid)" />
          <path
            d="M 0 180 C 320 90, 620 280, 1440 160"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-accent/35"
          />
          <path
            d="M 0 360 C 420 440, 860 220, 1440 340"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            className="text-foreground/15"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Subtle radial edge vignette so content stays razor sharp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,var(--background)_96%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}

