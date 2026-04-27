import Link from "next/link";
import {
  Heart,
  Mail,
  Phone,
  MapPin,
  // Facebook,
  // Twitter,
  // Instagram,
  // Linkedin,
  // Youtube,
  ArrowRight,
  Shield,
  ExternalLink,
} from "lucide-react";
import { SITE_CONFIG, FOOTER_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

// ─── Social icon map ──────────────────────────────────────
const SOCIAL_ICONS = {
  // facebook: Facebook,
  // twitter: Twitter,
  // instagram: Instagram,
  // linkedin: Linkedin,
  // youtube: Youtube,
} as const;

// ─── Footer column ────────────────────────────────────────
function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-text">
        {title}
      </h3>
      <ul className="space-y-2.5" role="list">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={cn(
                "group inline-flex items-center gap-1.5 text-sm text-text-muted",
                "transition-colors hover:text-brand-500 no-underline"
              )}
            >
              <ArrowRight
                className="h-3 w-3 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0"
                aria-hidden
              />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ─── Main Footer ──────────────────────────────────────────
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="mt-auto border-t border-border bg-bg-subtle"
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* ── Newsletter / CTA strip ── */}
      <div className="border-b border-border">
        <div className="container py-10 md:py-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-md">
              <h2 className="text-xl font-bold text-text md:text-2xl">
                Join our fight against cancer
              </h2>
              <p className="mt-1 text-sm text-text-muted">
                Monthly updates on our programs, patient stories, and ways you
                can help. No spam, ever.
              </p>
            </div>
            <form
              className="flex w-full max-w-sm items-center gap-2"
              aria-label="Newsletter signup"
              // onSubmit={(e) => e.preventDefault()}
            >
              <div className="relative flex-1">
                <Mail
                  className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                  aria-hidden
                />
                <input
                  type="email"
                  placeholder="Your email address"
                  required
                  aria-label="Email address for newsletter"
                  className={cn(
                    "w-full rounded-full border border-border bg-bg py-2.5 pl-9 pr-4 text-sm text-text",
                    "placeholder:text-text-muted/60",
                    "transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  )}
                />
              </div>
              <button
                type="submit"
                className={cn(
                  "shrink-0 rounded-full bg-gradient-brand px-5 py-2.5 text-sm font-semibold text-white",
                  "transition-all hover:shadow-md hover:scale-105",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                )}
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ── Main footer grid ── */}
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-6">

          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <Link
              href="/"
              className="group mb-4 inline-flex items-center gap-3 no-underline"
              aria-label="Bravehearts of Ethiopia — Home"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand shadow-md transition-transform duration-200 group-hover:scale-105">
                <Heart className="h-5 w-5 text-white" fill="currentColor" aria-hidden />
              </div>
              <div className="leading-none">
                <span className="block text-sm font-bold text-text">
                  Bravehearts of Ethiopia
                </span>
                <span className="block text-[10px] font-medium uppercase tracking-widest text-text-muted">
                  Cancer Foundation
                </span>
              </div>
            </Link>

            <p className="mt-1 max-w-xs text-sm leading-relaxed text-text-muted">
              Fighting cancer with compassion, dignity, and hope. We are
              dedicated to ensuring no Ethiopian faces cancer alone.
            </p>

            {/* Contact info */}
            <ul className="mt-5 space-y-2.5" role="list">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-brand-500 no-underline"
                >
                  <Mail className="h-4 w-4 text-brand-500" aria-hidden />
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-brand-500 no-underline"
                >
                  <Phone className="h-4 w-4 text-brand-500" aria-hidden />
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li>
                <span className="inline-flex items-start gap-2 text-sm text-text-muted">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                  {SITE_CONFIG.address.street},{" "}
                  {SITE_CONFIG.address.city},{" "}
                  {SITE_CONFIG.address.country}
                </span>
              </li>
            </ul>

            {/* Social icons */}
            <div className="mt-5 flex items-center gap-2">
              {Object.entries(SITE_CONFIG.social).map(([platform, url]) => {
                const Icon = SOCIAL_ICONS[platform as keyof typeof SOCIAL_ICONS];
                if (!Icon) return null;
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow us on ${platform}`}
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full border border-border bg-bg",
                      "text-text-muted transition-all hover:border-brand-300 hover:bg-brand-50",
                      "hover:text-brand-600 dark:hover:bg-brand-900/30 dark:hover:text-brand-400",
                      "no-underline"
                    )}
                  >
                    {/* <Icon className="h-3.5 w-3.5" /> */}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          <FooterColumn title="Foundation" links={FOOTER_LINKS.foundation} />
          <FooterColumn title="Programs" links={FOOTER_LINKS.programs} />
          <FooterColumn title="Get Support" links={FOOTER_LINKS.support} />
          <FooterColumn title="Get Involved" links={FOOTER_LINKS.getInvolved} />
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="divider" aria-hidden />

      {/* ── Bottom bar ── */}
      <div className="container py-5">
        <div className="flex flex-col gap-3 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
            <span>
              &copy; {year}{" "}
              <span className="font-medium text-text">
                {SITE_CONFIG.fullName}
              </span>
              . All rights reserved.
            </span>
            <span className="hidden sm:inline text-border-strong" aria-hidden>
              ·
            </span>
            <span className="inline-flex items-center gap-1">
              <Shield className="h-3 w-3 text-brand-500" aria-hidden />
              {SITE_CONFIG.registration}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="transition-colors hover:text-brand-500 no-underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-brand-500 no-underline"
            >
              Terms of Use
            </Link>
            <Link
              href="/accessibility"
              className="transition-colors hover:text-brand-500 no-underline"
            >
              Accessibility
            </Link>
            <a
              href="https://www.charitynavigator.org"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-brand-500 no-underline"
            >
              Charity Navigator
              <ExternalLink className="h-3 w-3" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}