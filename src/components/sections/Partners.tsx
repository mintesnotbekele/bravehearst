"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";

import { cn } from "@/lib/utils";
import { getPartners } from "@/data/data";

// Partner logo placeholder — in production replace with real SVG/Image
function PartnerLogo({
  name,
  type,
}: {
  name: string;
  type: string;
}) {
  const TYPE_COLORS: Record<string, string> = {
    healthcare: "bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-300",
    government: "bg-health-50 text-health-700 dark:bg-health-900/20 dark:text-health-300",
    ngo: "bg-action-50 text-action-700 dark:bg-action-900/20 dark:text-action-300",
    academic: "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300",
    corporate: "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300",
  };

  return (
    <div
      className={cn(
        "flex h-16 min-w-[180px] items-center justify-center rounded-xl px-6",
        "border border-border/60 transition-all duration-300",
        "hover:border-border-strong hover:shadow-md",
        TYPE_COLORS[type] ?? TYPE_COLORS.ngo
      )}
      title={name}
    >
      <span className="text-center text-sm font-semibold leading-tight">
        {name}
      </span>
    </div>
  );
}

export function Partners() {
  const  partners = getPartners();
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  // Duplicate for seamless loop
  const doubled = [...partners?.items, ...partners?.items];

  return (
    <section
      ref={ref}
      className="section-sm bg-bg border-y border-border overflow-hidden"
      aria-labelledby="partners-heading"
    >
      <div className="container mb-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionLabel variant="neutral">
            {partners.sectionLabel}
          </SectionLabel>
        </motion.div>
        <motion.h2
          id="partners-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-4 text-2xl font-bold text-text sm:text-3xl"
        >
          {partners.headline}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-2 text-text-muted"
        >
          {partners.subheadline}
        </motion.p>
      </div>

      {/* Marquee track */}
      <div
        className="relative overflow-hidden"
        aria-label="Partner organizations"
      >
        {/* Fade edges */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent"
          aria-hidden
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex gap-4"
          style={{
            animation: "marquee 32s linear infinite",
          }}
        >
          {doubled.map((partner, idx) => (
            <a
              key={`${partner.id}-${idx}`}
              href={partner.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${partner.name}`}
              className="no-underline shrink-0"
            >
              <PartnerLogo name={partner.name} type={partner.type} />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}