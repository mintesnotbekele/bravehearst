import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Stethoscope, HandHeart, BookOpen, Home,
  ArrowRight, CheckCircle, Quote, AlertTriangle,
} from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getProgramsData } from "@/data/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Programs",
  description:
    "Explore our four core programs: Early Detection, Patient Support, Community Education, and Palliative Care — all free to participants.",
};

const ICON_MAP: Record<string, React.ElementType> = {
  Stethoscope, HandHeart, BookOpen, Home,
};

const STATUS_STYLES: Record<string, string> = {
  active: "bg-success/10 text-success border-success/20",
  expanding:
    "bg-action-100 text-action-700 border-action-200 dark:bg-action-900/30 dark:text-action-300 dark:border-action-800",
  planned:
    "bg-neutral-100 text-neutral-600 border-neutral-200 dark:bg-neutral-800 dark:text-neutral-400",
};

const STATUS_LABELS: Record<string, string> = {
  active: "Active",
  expanding: "Expanding",
  planned: "Planned",
};

export default function ProgramsPage() {
  const data = getProgramsData();

  return (
    <PageWrapper>
      {/* ── Page header ── */}
      <PageHeader
        eyebrow={data.pageHeader.eyebrow}
        headline={data.pageHeader.headline}
        subheadline={data.pageHeader.subheadline}
        variant="health"
      />

      {/* ── Problem statement ── */}
      <section
        className="section bg-bg"
        aria-labelledby="problem-heading"
      >
        <div className="container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionLabel variant="action">
                The Challenge
              </SectionLabel>
              <h2
                id="problem-heading"
                className="mt-4 text-balance text-3xl font-bold text-text sm:text-4xl"
              >
                {data.problemStatement.headline}
              </h2>
              <p className="mt-4 leading-relaxed text-text-muted">
                {data.problemStatement.body}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {data.problemStatement.statistics.map((stat) => (
                <div
                  key={stat.id}
                  className={cn(
                    "relative overflow-hidden rounded-2xl border p-5",
                    "border-error/20 bg-error/5 dark:bg-error/10"
                  )}
                >
                  <AlertTriangle
                    className="mb-2 h-4 w-4 text-error/60"
                    aria-hidden
                  />
                  <p className="text-2xl font-bold text-error sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm leading-snug text-text">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-xs text-text-muted">{stat.source}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Programs ── */}
      <section className="bg-bg-subtle" aria-label="Our programs">
        {data.programs.map((program, idx) => {
          const Icon = ICON_MAP[program.icon] ?? Stethoscope;
          const isEven = idx % 2 === 0;

          return (
            <div
              key={program.id}
              id={program.slug}
              className={cn(
                "section border-b border-border last:border-0",
                isEven ? "bg-bg-subtle" : "bg-bg"
              )}
            >
              <div className="container">
                {/* Program header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-600 shadow-md">
                      <Icon className="h-6 w-6 text-white" aria-hidden />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-widest text-brand-500">
                        {program.category}
                      </span>
                      <h2 className="mt-0.5 text-2xl font-bold text-text sm:text-3xl">
                        {program.title}
                      </h2>
                      <p className="mt-1 text-sm italic text-text-muted">
                        {program.tagline}
                      </p>
                    </div>
                  </div>

                  <span
                    className={cn(
                      "self-start inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold",
                      STATUS_STYLES[program.status]
                    )}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
                    {STATUS_LABELS[program.status]}
                  </span>
                </div>

                {/* Two-column content */}
                <div
                  className={cn(
                    "mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16",
                    !isEven && "lg:flex-row-reverse"
                  )}
                >
                  {/* Left: image + stats */}
                  <div className={cn(!isEven && "lg:order-2")}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
                      <Image
                        src={program.image}
                        alt={program.imageAlt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>

                    {/* Stats grid */}
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {program.stats.map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-xl border border-border bg-bg-elevated p-4 text-center"
                        >
                          <p className="text-xl font-bold text-brand-600 dark:text-brand-400">
                            {stat.value}
                          </p>
                          <p className="mt-0.5 text-xs text-text-muted">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: description + how it works */}
                  <div className={cn(!isEven && "lg:order-1")}>
                    <p className="leading-relaxed text-text-muted">
                      {program.longDescription}
                    </p>

                    {/* Impact callout */}
                    <div className="mt-6 rounded-2xl border border-brand-200/60 bg-brand-50/60 p-5 dark:border-brand-800/40 dark:bg-brand-900/20">
                      <p className="font-bold text-brand-700 dark:text-brand-300">
                        {program.impact.headline}
                      </p>
                      <p className="mt-1.5 text-sm text-text-muted">
                        {program.impact.body}
                      </p>
                    </div>

                    {/* Quote */}
                    <div className="mt-5 rounded-2xl border border-border bg-bg-elevated p-5">
                      <Quote
                        className="mb-2 h-5 w-5 text-brand-300 dark:text-brand-700"
                        aria-hidden
                      />
                      <p className="text-sm italic leading-relaxed text-text-muted">
                        &ldquo;{program.impact.quote.text}&rdquo;
                      </p>
                      <p className="mt-2 text-xs font-semibold text-text">
                        — {program.impact.quote.author},{" "}
                        <span className="font-normal text-text-muted">
                          {program.impact.quote.location}
                        </span>
                      </p>
                    </div>

                    {/* How it works */}
                    <div className="mt-8">
                      <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-text-muted">
                        How It Works
                      </h3>
                      <ol className="flex flex-col gap-4" role="list">
                        {program.howItWorks.map((step) => (
                          <li key={step.step} className="flex gap-4">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                              {step.step}
                            </div>
                            <div>
                              <p className="font-semibold text-text">
                                {step.title}
                              </p>
                              <p className="mt-0.5 text-sm leading-relaxed text-text-muted">
                                {step.description}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Services/supplies list */}
                    {"servicesIncluded" in program && (
                      <div className="mt-6">
                        <h4 className="mb-3 text-sm font-semibold text-text">
                          Services Included
                        </h4>
                        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2" role="list">
                          {(program.servicesIncluded as string[]).map((service) => (
                            <li key={service} className="flex items-center gap-2 text-sm text-text-muted">
                              <CheckCircle className="h-3.5 w-3.5 shrink-0 text-brand-500" aria-hidden />
                              {service}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Funding needed */}
                    <div className="mt-6 flex items-start gap-2 rounded-xl border border-action-200/60 bg-action-50/60 p-4 dark:border-action-800/40 dark:bg-action-900/20">
                      <span className="text-sm text-action-700 dark:text-action-300">
                        <span className="font-semibold">Funding needed: </span>
                        {program.fundingNeeded}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* ── CTA ── */}
      <section className="section bg-bg" aria-label="Support our programs">
        <div className="container">
          <div className="mx-auto max-w-2xl rounded-3xl bg-gradient-brand p-8 text-center sm:p-12">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              {data.callToAction.headline}
            </h2>
            <p className="mt-3 text-white/80">{data.callToAction.body}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href={data.callToAction.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-white px-7 py-3.5 text-sm font-bold text-brand-700 shadow-lg transition-all hover:scale-105 hover:shadow-xl no-underline"
              >
                {data.callToAction.primaryCta.label}
              </Link>
              <Link
                href={data.callToAction.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 no-underline"
              >
                {data.callToAction.secondaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}