import { Globe, Layers, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceIconProps {
  name: "globe" | "smartphone" | "layers";
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function ServiceIcon({
  name,
  className,
  size = "md",
}: ServiceIconProps) {
  const Icon =
    name === "globe" ? Globe : name === "smartphone" ? Smartphone : Layers;

  const boxSize =
    size === "sm"
      ? "h-9 w-9"
      : size === "lg"
        ? "h-12 w-12"
        : "h-10.5 w-10.5";

  const iconSize =
    size === "sm"
      ? "h-4.5 w-4.5"
      : size === "lg"
        ? "h-5.5 w-5.5"
        : "h-5 w-5";

  return (
    <span
      className={cn(
        "icon-frame shrink-0 text-accent shadow-xs",
        boxSize,
        className
      )}
    >
      <Icon className={iconSize} strokeWidth={1.5} />
    </span>
  );
}

