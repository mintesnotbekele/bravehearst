"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  align?: "left" | "center";
  variant?: "brand" | "health" | "action" | "neutral";
  className?: string;
}

export function PageHeader({
  eyebrow,
  headline,
  subheadline,
  align = "center",
  variant = "brand",
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "py-16 md:py-20 lg:py-24",
        "border-b border-border bg-bg-subtle",
        className
      )}
    >
      <div className="container">
        <div
          className={cn(
            "max-w-3xl",
            align === "center" && "mx-auto text-center"
          )}
        >
          {eyebrow && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <SectionLabel variant={variant}>{eyebrow}</SectionLabel>
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: eyebrow ? 0.1 : 0 }}
            className="mt-4 text-balance text-4xl font-bold text-text sm:text-5xl lg:text-6xl"
          >
            {headline}
          </motion.h1>

          {subheadline && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-5 text-base leading-relaxed text-text-muted md:text-lg lg:text-xl"
            >
              {subheadline}
            </motion.p>
          )}
        </div>
      </div>
    </div>
  );
}