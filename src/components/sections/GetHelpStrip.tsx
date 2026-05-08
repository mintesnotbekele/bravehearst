"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Phone, Lock, MessageCircle, Clock, ArrowRight } from "lucide-react";
import { getHomepageData } from "@/data/data";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ElementType> = {
  Lock, MessageCircle, Clock, Phone,
};

export function GetHelpStrip() {
  const { getHelp } = getHomepageData();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      className="section bg-bg"
      aria-labelledby="get-help-heading"
    >
      <div className="container">
        <div
          ref={ref}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-health-600 p-8 sm:p-12"
        >
          {/* Decorative elements */}
          <div
            className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/5"
            aria-hidden
          />
          <div
            className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-white/5"
            aria-hidden
          />
          <div
            className="absolute right-12 bottom-12 h-32 w-32 rounded-full border border-white/10"
            aria-hidden
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2
                id="get-help-heading"
                className="text-balance text-3xl font-bold text-white sm:text-4xl"
              >
                {getHelp.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/80 md:text-lg">
                {getHelp.body}
              </p>

              {/* Feature list */}
              <ul className="mt-6 flex flex-col gap-3" role="list">
                {getHelp.features.map((feature) => {
                  const Icon = ICON_MAP[feature.icon] ?? Lock;
                  return (
                    <li key={feature.id} className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15">
                        <Icon className="h-4 w-4 text-white" aria-hidden />
                      </div>
                      <span className="text-sm font-medium text-white/90">
                        {feature.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </motion.div>

            {/* Right */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start gap-4 lg:items-center"
            >
              {/* Phone CTA */}
              <a
                href={`tel:${getHelp?.phone?.replace(/\s+/g, "")}`}
                className={cn(
                  "group flex w-full items-center gap-4 rounded-2xl bg-white p-5 shadow-lg",
                  "transition-all hover:shadow-xl hover:scale-[1.02] no-underline lg:w-auto lg:min-w-[280px]"
                )}
                aria-label={`Call our helpline: ${getHelp.phone}`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600">
                  <Phone className="h-5 w-5 text-white" aria-hidden />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                    {getHelp.phoneLabel}
                  </p>
                  <p className="text-xl font-bold text-text">{getHelp.phone}</p>
                </div>
              </a>

              {/* Get help link */}
              <Link
                href={getHelp.ctaHref}
                className={cn(
                  "group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl",
                  "border-2 border-white/40 bg-white/10 px-8 py-4",
                  "text-base font-semibold text-white backdrop-blur-sm",
                  "transition-all hover:bg-white/20 hover:border-white/60 no-underline lg:w-auto lg:min-w-[280px]"
                )}
              >
                {getHelp.ctaLabel}
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}