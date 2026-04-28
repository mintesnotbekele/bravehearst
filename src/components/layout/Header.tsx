"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Heart,
  Phone,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/lib/constants";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import type { NavItem } from "@/types";

// ─── Animation Variants ───────────────────────────────────
const mobileMenuVariants: Variants = {
  hidden: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  },
  visible: {
    opacity: 1,
    height: "auto",
    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
  },
};

const dropdownVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -8,
    scale: 0.97,
    transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
  },
};

const mobileItemVariants: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.04, duration: 0.22, ease: [0.22, 1, 0.36, 1] },
  }),
};

// ─── Desktop Dropdown ─────────────────────────────────────
function NavDropdown({
  item,
  isActive,
}: {
  item: NavItem;
  isActive: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close on route change
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setOpen(true)}
        className={cn(
          "group flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors",
          isActive
            ? "text-brand-600"
            : "text-text-muted hover:text-text"
        )}
      >
        {item.label}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            open && "rotate-180"
          )}
          aria-hidden
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onMouseLeave={() => setOpen(false)}
            className="absolute left-0 top-full z-50 mt-2 w-52 origin-top"
            role="menu"
          >
            <div className="overflow-hidden rounded-xl border border-border bg-bg-elevated shadow-lg">
              {/* Arrow */}
              <div className="absolute -top-2 left-4 h-4 w-4 rotate-45 border-l border-t border-border bg-bg-elevated" />
              <div className="relative p-1.5">
                {item.children?.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    role="menuitem"
                    className={cn(
                      "flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm transition-colors",
                      "text-text-muted hover:text-text hover:bg-neutral-100 dark:hover:bg-neutral-200/10"
                    )}
                  >
                    <span className="h-1 w-1 rounded-full bg-brand-400" aria-hidden />
                    {child.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main Header ──────────────────────────────────────────
export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const pathname = usePathname();

  // Scroll detection
  const handleScroll = useCallback(() => {
    const y = window.scrollY;
    setScrolled(y > 16);

    // Scroll progress indicator
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    setScrollProgress(docHeight > 0 ? (y / docHeight) * 100 : 0);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setMobileExpanded(null);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* ── Top announcement bar ── */}
      <div className="relative z-50 bg-gradient-brand px-4 py-2.5 text-center text-xs font-medium text-white md:text-sm">
        <span className="inline-flex items-center gap-2">
          <Heart className="h-3.5 w-3.5 animate-pulse-soft" aria-hidden />
          Free cancer screening available across Addis Ababa — 
          <Link
            href="/get-help#screening"
            className="ml-1 inline-flex items-center gap-0.5 underline underline-offset-2 hover:no-underline"
          >
            Book your slot
            <ArrowRight className="h-3 w-3" aria-hidden />
          </Link>
        </span>
      </div>

      {/* ── Main header ── */}
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          scrolled
            ? "bg-bg/95 backdrop-blur-xl shadow-md border-b border-border"
            : "bg-transparent"
        )}
        role="banner"
      >
        {/* Scroll progress bar */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-brand transition-all duration-100 ease-linear"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden
        />

        <div className="container">
          <div className="flex h-16 items-center justify-between md:h-18">

            {/* ── Logo ── */}
            <Link
              href="/"
              className="group flex items-center gap-3 rounded-md py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label="Bravehearts of Ethiopia — Home"
            >
              {/* Logo mark */}
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-brand shadow-md transition-transform duration-200 group-hover:scale-105">
                <Heart
                  className="h-5 w-5 text-white"
                  fill="currentColor"
                  aria-hidden
                />
                <div className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-action-400 ring-2 ring-bg" />
              </div>
              {/* Wordmark */}
              <div className="leading-none">
                <span className="block text-sm font-bold tracking-tight text-text sm:text-base">
                  Bravehearts of Ethiopia
                </span>
                <span className="block text-[10px] font-medium uppercase tracking-widest text-text-muted sm:text-[11px]">
                  Cancer Foundation
                </span>
              </div>
            </Link>

            {/* ── Desktop navigation ── */}
            <nav
              className="hidden items-center gap-1 lg:flex"
              aria-label="Main navigation"
            >
              {NAV_ITEMS.map((item) =>
                item.children ? (
                  <NavDropdown
                    key={item.href}
                    item={item}
                    isActive={isActive(item.href)}
                  />
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      isActive(item.href)
                        ? "text-brand-600"
                        : "text-text-muted hover:text-text"
                    )}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            {/* ── Desktop actions ── */}
            <div className="hidden items-center gap-3 lg:flex">
              <ThemeToggle />
              <Link
                href="tel:+251115504200"
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium text-text-muted",
                  "transition-colors hover:text-text no-underline"
                )}
                aria-label="Call us at +251 11 550 4200"
              >
                <Phone className="h-3.5 w-3.5 text-brand-500" aria-hidden />
                <span className="hidden xl:inline">+251 11 550 4200</span>
              </Link>
              <Link
                href="/donate"
                className={cn(
                  "inline-flex items-center gap-2 rounded-full bg-gradient-brand px-5 py-2.5",
                  "text-sm font-semibold text-white shadow-md",
                  "transition-all duration-200 hover:shadow-lg hover:scale-105 no-underline",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                )}
              >
                <Heart className="h-4 w-4" fill="currentColor" aria-hidden />
                Donate Now
              </Link>
            </div>

            {/* ── Mobile controls ── */}
            <div className="flex items-center gap-2 lg:hidden">
              <ThemeToggle />
              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                onClick={() => setMobileOpen((o) => !o)}
                className={cn(
                  "rounded-lg border border-border bg-bg-elevated p-2.5 text-text-muted",
                  "transition-colors hover:text-text hover:bg-neutral-100 dark:hover:bg-neutral-200/10"
                )}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <X className="h-5 w-5" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Menu className="h-5 w-5" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile menu ── */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="overflow-hidden border-t border-border bg-bg/98 backdrop-blur-xl lg:hidden"
              aria-label="Mobile navigation"
            >
              <div className="container divide-y divide-border pb-6 pt-2">
                {/* Nav items */}
                <nav className="py-3" aria-label="Mobile main navigation">
                  {NAV_ITEMS.map((item, i) => (
                    <motion.div
                      key={item.href}
                      custom={i}
                      variants={mobileItemVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      {item.children ? (
                        <>
                          <button
                            type="button"
                            aria-expanded={mobileExpanded === item.href}
                            onClick={() =>
                              setMobileExpanded(
                                mobileExpanded === item.href ? null : item.href
                              )
                            }
                            className={cn(
                              "flex w-full items-center justify-between rounded-lg px-4 py-3 text-left",
                              "text-base font-medium transition-colors",
                              isActive(item.href)
                                ? "text-brand-600"
                                : "text-text-muted hover:text-text hover:bg-neutral-100/60 dark:hover:bg-neutral-200/5"
                            )}
                          >
                            {item.label}
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 text-text-muted transition-transform duration-200",
                                mobileExpanded === item.href && "rotate-180"
                              )}
                              aria-hidden
                            />
                          </button>
                          <AnimatePresence>
                            {mobileExpanded === item.href && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <div className="ml-4 border-l-2 border-brand-200 dark:border-brand-800 pl-4 py-1">
                                  {item.children.map((child) => (
                                    <Link
                                      key={child.href}
                                      href={child.href}
                                      className={cn(
                                        "block rounded-lg px-3 py-2.5 text-sm transition-colors no-underline",
                                        "text-text-muted hover:text-text hover:bg-neutral-100/60 dark:hover:bg-neutral-200/5"
                                      )}
                                    >
                                      {child.label}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          className={cn(
                            "block rounded-lg px-4 py-3 text-base font-medium transition-colors no-underline",
                            isActive(item.href)
                              ? "text-brand-600 bg-brand-50 dark:bg-brand-900/20"
                              : "text-text-muted hover:text-text hover:bg-neutral-100/60 dark:hover:bg-neutral-200/5"
                          )}
                        >
                          {item.label}
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </nav>

                {/* Mobile CTA block */}
                <div className="pt-4">
                  <div className="mb-4 flex items-center gap-3 rounded-xl border border-border bg-bg-elevated px-4 py-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/30">
                      <Phone className="h-4 w-4 text-brand-600" aria-hidden />
                    </div>
                    <div>
                      <p className="text-xs text-text-muted">Call our helpline</p>
                      <a
                        href="tel:+251115504200"
                        className="text-sm font-semibold text-text no-underline hover:text-brand-600"
                      >
                        +251 11 550 4200
                      </a>
                    </div>
                  </div>
                  <Link
                    href="/donate"
                    className={cn(
                      "flex w-full items-center justify-center gap-2 rounded-full",
                      "bg-gradient-brand px-6 py-3.5 text-base font-semibold text-white shadow-md",
                      "transition-all hover:shadow-lg no-underline"
                    )}
                  >
                    <Heart className="h-5 w-5" fill="currentColor" aria-hidden />
                    Donate Now
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}