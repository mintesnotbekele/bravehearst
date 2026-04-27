import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  variant?: "brand" | "health" | "action" | "neutral";
}

export function SectionLabel({
  children,
  className,
  variant = "brand",
}: SectionLabelProps) {
  const variants = {
    brand:
      "bg-brand-50 text-brand-700 border-brand-200 dark:bg-brand-900/30 dark:text-brand-300 dark:border-brand-800",
    health:
      "bg-health-50 text-health-700 border-health-200 dark:bg-health-900/30 dark:text-health-300 dark:border-health-800",
    action:
      "bg-action-50 text-action-700 border-action-200 dark:bg-action-900/30 dark:text-action-300 dark:border-action-800",
    neutral:
      "bg-neutral-100 text-neutral-700 border-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-widest",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}