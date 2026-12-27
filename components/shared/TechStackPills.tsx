import { cn } from "@/lib/utils";

interface TechStackPillsProps {
  items: readonly string[];
  limit?: number;
  className?: string;
}

export function TechStackPills({
  items,
  limit,
  className,
}: TechStackPillsProps) {
  const visible = limit ? items.slice(0, limit) : items;
  const remaining = limit && items.length > limit ? items.length - limit : 0;

  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {visible.map((tech) => (
        <li
          key={tech}
          className="inline-flex items-center rounded-md bg-secondary/70 px-2.5 py-1 font-sans text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          {tech}
        </li>
      ))}
      {remaining > 0 && (
        <li className="inline-flex items-center rounded-md bg-accent-tint px-2.5 py-1 font-sans text-xs font-medium text-accent">
          +{remaining}
        </li>
      )}
    </ul>
  );
}
