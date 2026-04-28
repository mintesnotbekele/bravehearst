"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { Heart, ArrowRight, Shield, Users, Stethoscope,
         Play, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { getHeroData } from "@/data/data";
import heroImage from "@/assets/hero.png";

const ICON_MAP: Record<string, React.ElementType> = {
  Shield, Users, Stethoscope, Heart,
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export function Hero() {
  const hero = getHeroData();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-neutral-950"
      aria-label="Hero section"
    >
      {/* ── Parallax background image ── */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 z-0"
        aria-hidden
      >
        <Image
          src={heroImage}
          alt={hero.backgroundImageAlt}
          fill
          priority
          quality={90}
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/95 via-neutral-950/75 to-neutral-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-neutral-950/20" />
      </motion.div>

      {/* ── Decorative orbs ── */}
      <div
        className="absolute left-1/3 top-1/4 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/10 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute right-1/4 bottom-1/4 h-64 w-64 rounded-full bg-health-500/8 blur-3xl"
        aria-hidden
      />

      {/* ── Main content ── */}
      <motion.div
        style={{ y: contentY, opacity }}
        className="container relative z-10 py-20 md:py-28"
      >
        <div className="max-w-3xl"
      style={{
      background: "linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0) 100%)",
     
      
        padding: "50px",
      borderRadius: "10%"
    }} >
              {/* Eyebrow */}
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-action-400 animate-pulse-soft" />
              {hero.eyebrow}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-6 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            No Ethiopian Should{" "}
            <span className="relative">
              <span className="text-gradient-brand">Face Cancer</span>
              <motion.span
                className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-brand"
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden
              />
            </span>{" "}
            Alone
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg md:text-xl"
          >
            {hero.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              href={hero.primaryCta.href}
              className={cn(
                "group inline-flex items-center gap-2.5 rounded-full",
                "bg-gradient-brand px-7 py-3.5 text-base font-semibold text-white",
                "shadow-lg shadow-brand-500/30 transition-all duration-300",
                "hover:shadow-xl hover:shadow-brand-500/40 hover:scale-105 no-underline"
              )}
            >
              <Heart className="h-5 w-5" fill="currentColor" aria-hidden />
              {hero.primaryCta.label}
            </Link>

            <Link
              href={hero.secondaryCta.href}
              className={cn(
                "group inline-flex items-center gap-2.5 rounded-full",
                "border border-white/30 bg-white/10 px-7 py-3.5 text-base font-semibold text-white",
                "backdrop-blur-sm transition-all duration-300",
                "hover:bg-white/20 hover:border-white/50 no-underline"
              )}
            >
              {hero.secondaryCta.label}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            {hero.trustBadges.map((badge) => {
              const Icon = ICON_MAP[badge.icon] ?? Shield;
              return (
                <div
                  key={badge.id}
                  className="flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-2 backdrop-blur-sm"
                >
                  <Icon className="h-3.5 w-3.5 text-brand-300" aria-hidden />
                  <span className="text-xs font-medium text-white/80">
                    {badge.label}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        aria-hidden
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1.5"
        >
          <span className="text-[10px] font-medium uppercase tracking-widest text-white/40">
            Scroll
          </span>
          <ChevronDown className="h-5 w-5 text-white/40" />
        </motion.div>
      </motion.div>

      {/* ── Floating video CTA (optional) ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-10 right-8 z-10 hidden lg:block"
      >
        <button
          type="button"
          aria-label="Watch our story — 2 minute video"
          className={cn(
            "group flex items-center gap-3 rounded-2xl",
            "border border-white/20 bg-white/10 p-3 backdrop-blur-md",
            "transition-all duration-300 hover:bg-white/20 hover:border-white/30"
          )}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 transition-transform group-hover:scale-110">
            <Play className="h-4 w-4 text-white" fill="currentColor" />
          </div>
          <div className="text-left">
            <p className="text-xs font-semibold text-white">Watch Our Story</p>
            <p className="text-[11px] text-white/60">2 min · No sound needed</p>
          </div>
        </button>
      </motion.div>
    </section>
  );
}