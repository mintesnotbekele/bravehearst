"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView, Variants } from "framer-motion";
import { ArrowRight, MapPin, Quote } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getFeaturedStories, getHomepageData } from "@/data/data";
import { cn } from "@/lib/utils";

const OUTCOME_MAP: Record<string, { label: string; color: string }> = {
  survivor: {
    label: "Survivor",
    color: "bg-success/10 text-success border-success/20",
  },
  ongoing: {
    label: "In Treatment",
    color: "bg-brand-100 text-brand-700 border-brand-200 dark:bg-brand-900/30 dark:text-brand-300 dark:border-brand-800",
  },
  "in-memory": {
    label: "In Memory",
    color: "bg-neutral-100 text-neutral-600 border-neutral-200 dark:bg-neutral-800 dark:text-neutral-400",
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function FeaturedStories() {
  const stories = getFeaturedStories();
  const { featuredStories } = getHomepageData();
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="section bg-bg overflow-hidden"
      aria-labelledby="stories-heading"
    >
      <div className="container">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <SectionLabel variant="action">
              {featuredStories.sectionLabel}
            </SectionLabel>
          </motion.div>

          <motion.h2
            id="stories-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-4 text-balance text-3xl font-bold text-text sm:text-4xl"
          >
            {featuredStories.headline}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 text-text-muted"
          >
            {featuredStories.subheadline}
          </motion.p>
        </div>

        {/* Story cards */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {stories.map((story, idx) => {
            const outcome = OUTCOME_MAP[story.outcome];
            const isFeatured = idx === 0;

            return (
              <motion.article
                key={story.id}
                variants={cardVariant}
                className={cn(
                  "group flex flex-col overflow-hidden rounded-2xl border border-border",
                  "bg-bg-elevated shadow-sm transition-all duration-300 hover:shadow-xl",
                  isFeatured && "md:col-span-1"
                )}
                aria-label={`Story of ${story.name}`}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden sm:h-60">
                  <Image
                    src={story.image}
                    alt={story.imageAlt}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/30 to-transparent" />

                  {/* Outcome badge */}
                  <div className="absolute left-3 top-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm",
                        outcome.color
                      )}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
                      {outcome.label}
                    </span>
                  </div>

                  {/* Name over image */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-lg font-bold text-white">
                      {story.name}
                    </p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin className="h-3 w-3 text-white/70" aria-hidden />
                      <span className="text-xs text-white/70">
                        {story.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  {/* Diagnosis */}
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-500">
                    {story.diagnosis}
                  </p>

                  {/* Headline */}
                  <h3 className="mt-2 text-base font-bold leading-snug text-text group-hover:text-brand-600 transition-colors line-clamp-2">
                    {story.headline}
                  </h3>

                  {/* Pull quote */}
                  <div className="mt-4 flex-1 rounded-xl bg-bg-subtle p-4">
                    <Quote
                      className="mb-2 h-4 w-4 text-brand-300 dark:text-brand-700"
                      aria-hidden
                    />
                    <p className="text-sm leading-relaxed text-text-muted italic line-clamp-3">
                      {story.pullQuote}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-text-muted">{story.year}</span>
                    <Link
                      href={`/stories#${story.id}`}
                      className={cn(
                        "group/link inline-flex items-center gap-1.5",
                        "text-sm font-semibold text-brand-600 hover:text-brand-700 no-underline"
                      )}
                    >
                      Read story
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1"
                        aria-hidden
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-10 text-center"
        >
          <Link
            href={featuredStories.ctaHref}
            className={cn(
              "group inline-flex items-center gap-2 rounded-full border border-border",
              "bg-bg-elevated px-6 py-3 text-sm font-semibold text-text",
              "transition-all hover:border-brand-300 hover:shadow-md no-underline"
            )}
          >
            {featuredStories.ctaLabel}
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}