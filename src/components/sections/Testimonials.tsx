"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getTestimonials } from "@/data/data";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const testimonials = getTestimonials();
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const prev = () =>
    setActive((i) => (i - 1 + testimonials.items.length) % testimonials.items.length);
  const next = () =>
    setActive((i) => (i + 1) % testimonials.items.length);

  const current = testimonials.items[active];

  return (
    <section
      ref={ref}
      className="section bg-bg-subtle"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        {/* Header */}
        <div className="mx-auto max-w-xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <SectionLabel>{testimonials.sectionLabel}</SectionLabel>
          </motion.div>
          <motion.h2
            id="testimonials-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-4 text-3xl font-bold text-text sm:text-4xl"
          >
            {testimonials.headline}
          </motion.h2>
        </div>

        {/* Testimonial carousel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-12 max-w-3xl"
        >
          <div className="relative rounded-3xl border border-border bg-bg-elevated p-8 shadow-lg sm:p-12">
            {/* Large quote decoration */}
            <Quote
              className="absolute left-8 top-8 h-12 w-12 text-brand-100 dark:text-brand-900"
              aria-hidden
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Quote */}
                <blockquote className="relative z-10 pt-4 text-lg leading-relaxed text-text sm:text-xl sm:leading-relaxed">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="mt-8 flex items-center gap-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-brand-200 dark:ring-brand-800">
                    <Image
                      src={current.image}
                      alt={current.author}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-text">{current.author}</p>
                    <p className="text-sm text-brand-600 dark:text-brand-400">
                      {current.role}
                    </p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin className="h-3 w-3 text-text-muted" aria-hidden />
                      <span className="text-xs text-text-muted">
                        {current.location}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="mt-8 flex items-center justify-between">
              {/* Dots */}
              <div className="flex items-center gap-2" role="tablist" aria-label="Testimonials">
                {testimonials.items.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={active === idx}
                    aria-label={`Testimonial ${idx + 1}`}
                    onClick={() => setActive(idx)}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      active === idx
                        ? "w-6 bg-brand-500"
                        : "w-2 bg-border-strong hover:bg-text-muted"
                    )}
                  />
                ))}
              </div>

              {/* Arrows */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full",
                    "border border-border bg-bg transition-all",
                    "hover:border-brand-300 hover:bg-brand-50 dark:hover:bg-brand-900/20"
                  )}
                >
                  <ChevronLeft className="h-4 w-4 text-text-muted" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full",
                    "border border-border bg-bg transition-all",
                    "hover:border-brand-300 hover:bg-brand-50 dark:hover:bg-brand-900/20"
                  )}
                >
                  <ChevronRight className="h-4 w-4 text-text-muted" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}