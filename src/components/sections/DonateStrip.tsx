"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Heart, ArrowRight } from "lucide-react";
import { getHomepageData } from "@/data/data";
import { cn } from "@/lib/utils";

const QUICK_IMPACTS = [
  { amount: "ETB 500", impact: "Funds one cancer screening" },
  { amount: "ETB 2,000", impact: "One month of counseling" },
  { amount: "ETB 10,000", impact: "Sponsors surgery" },
];

export function DonateStrip() {
  const { donateStrip } = getHomepageData();
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      aria-labelledby="donate-heading"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0" aria-hidden>
        <Image
          src={donateStrip.backgroundImage}
          alt={donateStrip.backgroundImageAlt}
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-neutral-950/85" />
      </div>

      <div className="relative z-10 section">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500/20 backdrop-blur-sm ring-1 ring-brand-400/30"
            >
              <Heart
                className="h-7 w-7 text-brand-300"
                fill="currentColor"
                aria-hidden
              />
            </motion.div>

            <motion.h2
              id="donate-heading"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-balance text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
            >
              {donateStrip.headline}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-5 text-base leading-relaxed text-white/75 md:text-lg"
            >
              {donateStrip.body}
            </motion.p>

            {/* Quick impact chips */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              {QUICK_IMPACTS.map((item) => (
                <div
                  key={item.amount}
                  className="rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm"
                >
                  <span className="text-sm font-bold text-white">
                    {item.amount}
                  </span>
                  <span className="mx-1.5 text-white/40">·</span>
                  <span className="text-sm text-white/70">{item.impact}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              <Link
                href={donateStrip.ctaHref}
                className={cn(
                  "group inline-flex items-center gap-2.5 rounded-full",
                  "bg-gradient-brand px-8 py-4 text-base font-bold text-white",
                  "shadow-xl shadow-brand-500/30 transition-all duration-300",
                  "hover:shadow-2xl hover:shadow-brand-500/40 hover:scale-105 no-underline"
                )}
              >
                <Heart className="h-5 w-5" fill="currentColor" aria-hidden />
                {donateStrip.ctaLabel}
              </Link>

              <Link
                href={donateStrip.secondaryHref}
                className={cn(
                  "group inline-flex items-center gap-2 rounded-full",
                  "border border-white/30 bg-white/10 px-8 py-4 text-base font-semibold text-white",
                  "backdrop-blur-sm transition-all hover:bg-white/20 no-underline"
                )}
              >
                {donateStrip.secondaryLabel}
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