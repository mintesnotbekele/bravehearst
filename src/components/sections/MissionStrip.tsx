"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Quote } from "lucide-react";
import { getHomepageData } from "@/data/data";

export function MissionStrip() {
  const { missionStrip } = getHomepageData();
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="section bg-bg overflow-hidden"
      aria-labelledby="mission-heading"
    >
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Opening quote mark */}
            <Quote
              className="mb-4 h-10 w-10 text-brand-200 dark:text-brand-800"
              aria-hidden
            />

            <h2
              id="mission-heading"
              className="text-balance text-3xl font-bold leading-tight text-text sm:text-4xl lg:text-5xl"
            >
              {missionStrip.headline}
            </h2>

            <p className="mt-6 text-base leading-relaxed text-text-muted md:text-lg">
              {missionStrip.body}
            </p>

            {/* Key stat */}
            <div className="mt-8 inline-flex items-start gap-4 rounded-2xl border border-brand-200/60 bg-brand-50/60 p-5 dark:border-brand-800/40 dark:bg-brand-900/20">
              <div>
                <p className="text-4xl font-bold text-brand-600 dark:text-brand-400">
                  {missionStrip.stat.value}
                </p>
                <p className="mt-1 text-sm font-medium text-text">
                  {missionStrip.stat.label}
                </p>
                <p className="mt-0.5 text-xs text-text-muted">
                  Source: {missionStrip.stat.source}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src={missionStrip.image}
                alt={missionStrip.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-900/30 via-transparent to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.45, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-5 -left-5 rounded-2xl border border-border bg-bg-elevated p-4 shadow-xl sm:-left-8 sm:-bottom-6 sm:p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-text-muted">
                Without intervention
              </p>
              <p className="mt-1 text-2xl font-bold text-error sm:text-3xl">
                70%
              </p>
              <p className="mt-0.5 max-w-[160px] text-xs text-text-muted sm:text-sm">
                diagnosed at late stage in Ethiopia
              </p>
            </motion.div>

            {/* Decorative shape */}
            <div
              className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-brand-100 dark:bg-brand-900/30 -z-10"
              aria-hidden
            />
            <div
              className="absolute -right-8 -top-8 h-32 w-32 rounded-full border border-brand-200/50 dark:border-brand-800/30 -z-10"
              aria-hidden
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}