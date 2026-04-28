"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Stethoscope, HandHeart, BookOpen, Home,
         ArrowRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getFeaturedPrograms, getHomepageData } from "@/data/data";
import { cn } from "@/lib/utils";
import { Variants } from "framer-motion";

const ICON_MAP: Record<string, React.ElementType> = {
  Stethoscope, HandHeart, BookOpen, Home,
};

const STATUS_MAP: Record<string, { label: string; color: string }> = {
  active: {
    label: "Active",
    color: "bg-success/10 text-success border-success/20",
  },
  expanding: {
    label: "Expanding",
    color: "bg-action-100 text-action-700 border-action-200 dark:bg-action-900/30 dark:text-action-300 dark:border-action-800",
  },
  planned: {
    label: "Planned",
    color: "bg-neutral-100 text-neutral-600 border-neutral-200 dark:bg-neutral-800 dark:text-neutral-400",
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function FeaturedPrograms() {
  const programs = getFeaturedPrograms();
  const { programs: programsSection } = getHomepageData();
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="section bg-bg-subtle"
      aria-labelledby="programs-heading"
    >
      <div className="container">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <SectionLabel variant="health">
                {programsSection.sectionLabel}
              </SectionLabel>
            </motion.div>

            <motion.h2
              id="programs-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-4 text-balance text-3xl font-bold text-text sm:text-4xl"
            >
              {programsSection.headline}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-3 text-text-muted"
            >
              {programsSection.subheadline}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="shrink-0"
          >
            <Link
              href={programsSection.ctaHref}
              className={cn(
                "group inline-flex items-center gap-2 rounded-full border border-border",
                "bg-bg-elevated px-5 py-2.5 text-sm font-semibold text-text",
                "transition-all hover:border-brand-300 hover:shadow-md no-underline"
              )}
            >
              {programsSection.ctaLabel}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </motion.div>
        </div>

        {/* Program cards */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
        >
          {programs.map((program) => {
            const Icon = ICON_MAP[program.icon] ?? Stethoscope;
            const status = STATUS_MAP[program.status];

            return (
              <motion.div key={program.id} variants={cardVariant}>
                <Link
                  href={`/programs#${program.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg-elevated shadow-sm transition-all duration-300 hover:shadow-lg hover:border-brand-200 dark:hover:border-brand-800 no-underline"
                >
                  {/* Image */}
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={program.image}
                      alt={program.imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/70 via-neutral-900/20 to-transparent" />

                    {/* Status badge */}
                    <div className="absolute right-3 top-3">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold",
                          status.color
                        )}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {status.label}
                      </span>
                    </div>

                    {/* Icon over image */}
                    <div className="absolute bottom-3 left-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
                        <Icon className="h-4.5 w-4.5 text-white" aria-hidden />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-500">
                      {program.category}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-text group-hover:text-brand-600 transition-colors">
                      {program.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted line-clamp-3">
                      {program.description}
                    </p>

                    {/* Key stat */}
                    <div className="mt-4 rounded-xl bg-bg-subtle p-3">
                      <p className="text-xl font-bold text-brand-600 dark:text-brand-400">
                        {program.stats[0].value}
                      </p>
                      <p className="text-xs text-text-muted">
                        {program.stats[0].label}
                      </p>
                    </div>

                    {/* Learn more */}
                    <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                      Learn more
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}