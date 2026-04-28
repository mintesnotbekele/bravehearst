"use client";

import { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";
import {
  Users, Stethoscope, TrendingUp, Heart,
  MapPin, BookOpen,
} from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getImpactMetrics } from "@/data/data";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ElementType> = {
  Users, Stethoscope, TrendingUp, Heart, MapPin, BookOpen,
};

const COLOR_MAP: Record<string, string> = {
  brand:
    "from-brand-500/20 to-brand-500/5 border-brand-200/60 dark:border-brand-800/60",
  health:
    "from-health-500/20 to-health-500/5 border-health-200/60 dark:border-health-800/60",
  action:
    "from-action-500/20 to-action-500/5 border-action-200/60 dark:border-action-800/60",
};

const ICON_COLOR_MAP: Record<string, string> = {
  brand: "bg-brand-100 text-brand-600 dark:bg-brand-900/40 dark:text-brand-300",
  health: "bg-health-100 text-health-600 dark:bg-health-900/40 dark:text-health-300",
  action: "bg-action-100 text-action-600 dark:bg-action-900/40 dark:text-action-300",
};

const VALUE_COLOR_MAP: Record<string, string> = {
  brand: "text-brand-600 dark:text-brand-400",
  health: "text-health-600 dark:text-health-400",
  action: "text-action-600 dark:text-action-500",
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export function ImpactMetrics() {
  const data = getImpactMetrics();
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="section bg-bg-subtle"
      aria-labelledby="impact-heading"
    >
      <div className="container">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <SectionLabel>{data.sectionLabel}</SectionLabel>
          </motion.div>

          <motion.h2
            id="impact-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-4 text-balance text-3xl font-bold text-text sm:text-4xl lg:text-5xl"
          >
            {data.headline}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-4 text-base text-text-muted md:text-lg"
          >
            {data.subheadline}
          </motion.p>
        </div>

        {/* Metrics grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {data.metrics.map((metric) => {
            const Icon = ICON_MAP[metric.icon] ?? Heart;
            const color = metric.color as string;

            return (
              <motion.div
                key={metric.id}
                variants={cardVariant}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6",
                  "transition-shadow duration-300 hover:shadow-lg",
                  COLOR_MAP[color]
                )}
              >
                {/* Background decoration */}
                <div
                  className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-10 blur-xl"
                  style={{
                    background:
                      color === "brand"
                        ? "var(--brand-500)"
                        : color === "health"
                        ? "var(--health-500)"
                        : "var(--action-500)",
                  }}
                  aria-hidden
                />

                <div className="relative">
                  {/* Icon */}
                  <div
                    className={cn(
                      "mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl",
                      ICON_COLOR_MAP[color]
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>

                  {/* Value */}
                  <div
                    className={cn(
                      "text-4xl font-bold tabular-nums tracking-tight sm:text-5xl",
                      VALUE_COLOR_MAP[color]
                    )}
                    aria-label={`${metric.value}${metric.suffix} ${metric.label}`}
                  >
                    <AnimatedCounter
                      value={metric.value}
                      suffix={metric.suffix}
                      decimals={metric.value % 1 !== 0 ? 1 : 0}
                    />
                  </div>

                  {/* Label */}
                  <p className="mt-1.5 text-base font-semibold text-text">
                    {metric.label}
                  </p>

                  {/* Description */}
                  <p className="mt-1 text-sm leading-relaxed text-text-muted">
                    {metric.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-8 text-center text-xs text-text-muted"
        >
          All figures as of December 2023. Full data available in our{" "}
          <a href="/stories#reports" className="font-medium hover:text-brand-500">
            Annual Report
          </a>
          .
        </motion.p>
      </div>
    </section>
  );
}