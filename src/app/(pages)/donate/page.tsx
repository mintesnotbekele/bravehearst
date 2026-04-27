"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Heart, Shield, Lock, PieChart, CheckCircle,
  Stethoscope, Users, BookOpen, Home, Activity,
  TrendingUp, Building2, Package, CreditCard,
  ChevronDown, ArrowRight,
} from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getDonationsData } from "@/data/data";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ElementType> = {
  Stethoscope, Users, Heart, BookOpen, Home, Activity,
  TrendingUp, Building2, Package, CreditCard, Shield, Lock,
  PieChart, CheckCircle,
};

export default function DonatePage() {
  const data = getDonationsData();
  const [selectedTier, setSelectedTier] = useState<string>("tier-3");
  const [frequency, setFrequency] = useState("one-time");
  const [customAmount, setCustomAmount] = useState("");
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const activeTier = data.tiers.find((t) => t.id === selectedTier);

  return (
    <PageWrapper>
      <PageHeader
        eyebrow={data.pageHeader.eyebrow}
        headline={data.pageHeader.headline}
        subheadline={data.pageHeader.subheadline}
        variant="brand"
      />

      {/* ── Trust indicators ── */}
      <div className="border-b border-border bg-bg-subtle">
        <div className="container py-5">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {data.trustIndicators.map((indicator) => {
              const Icon = ICON_MAP[indicator.icon] ?? Shield;
              return (
                <div
                  key={indicator.id}
                  className="flex items-center gap-2.5"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 dark:bg-brand-900/30">
                    <Icon className="h-4 w-4 text-brand-600 dark:text-brand-400" aria-hidden />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-text">
                      {indicator.label}
                    </p>
                    <p className="text-[11px] text-text-muted">
                      {indicator.sublabel}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Main donation section ── */}
      <section className="section bg-bg" aria-labelledby="donate-section-heading">
        <div className="container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">

            {/* Left: Tier selector */}
            <div>
              <h2
                id="donate-section-heading"
                className="text-2xl font-bold text-text sm:text-3xl"
              >
                Choose Your Impact
              </h2>

              {/* Frequency selector */}
              <div className="mt-6 flex rounded-xl border border-border bg-bg-subtle p-1">
                {data.frequencyOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFrequency(opt.value)}
                    className={cn(
                      "relative flex-1 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                      frequency === opt.value
                        ? "bg-bg-elevated text-text shadow-sm"
                        : "text-text-muted hover:text-text"
                    )}
                    aria-pressed={frequency === opt.value}
                  >
                    {opt.label}
                    {opt.badge && (
                      <span className="absolute -top-2 right-1 rounded-full bg-action-400 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {opt.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Tier cards */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {data.tiers.map((tier) => {
                  const Icon = ICON_MAP[tier.impactIcon] ?? Heart;
                  const isSelected = selectedTier === tier.id;

                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier.id)}
                      aria-pressed={isSelected}
                      className={cn(
                        "group relative flex flex-col items-start rounded-2xl border p-4 text-left",
                        "transition-all duration-200",
                        isSelected
                          ? "border-brand-500 bg-brand-50 shadow-md dark:bg-brand-900/20"
                          : "border-border bg-bg-elevated hover:border-brand-300 hover:shadow-sm",
                        tier.featured && !isSelected && "border-brand-200 dark:border-brand-800"
                      )}
                    >
                      {tier.badge && (
                        <span className="absolute -top-2.5 right-3 rounded-full bg-gradient-brand px-2.5 py-0.5 text-[11px] font-bold text-white">
                          {tier.badge}
                        </span>
                      )}

                      <div className="flex w-full items-center justify-between">
                        <div className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-xl",
                          isSelected
                            ? "bg-brand-600"
                            : "bg-neutral-100 dark:bg-neutral-800"
                        )}>
                          <Icon
                            className={cn(
                              "h-4 w-4",
                              isSelected ? "text-white" : "text-text-muted"
                            )}
                            aria-hidden
                          />
                        </div>
                        <div
                          className={cn(
                            "flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all",
                            isSelected
                              ? "border-brand-500 bg-brand-500"
                              : "border-border"
                          )}
                        >
                          {isSelected && (
                            <div className="h-2 w-2 rounded-full bg-white" />
                          )}
                        </div>
                      </div>

                      <div className="mt-3">
                        <span className="text-2xl font-bold text-text">
                          ${tier.amount}
                        </span>
                        <span className="ml-1 text-sm text-text-muted">
                          {frequency === "monthly" ? "/mo" : frequency === "annually" ? "/yr" : ""}
                        </span>
                      </div>

                      <p className="mt-0.5 text-xs font-semibold text-brand-600 dark:text-brand-400">
                        {tier.label}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-text-muted line-clamp-2">
                        {tier.impact}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Custom amount */}
              <div className="mt-4">
                <label
                  htmlFor="custom-amount"
                  className="mb-1.5 block text-sm font-medium text-text"
                >
                  Or enter a custom amount (USD)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-text-muted">
                    $
                  </span>
                  <input
                    id="custom-amount"
                    type="number"
                    min="1"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedTier("");
                    }}
                    placeholder="Enter amount"
                    className={cn(
                      "w-full rounded-xl border border-border bg-bg py-3 pl-8 pr-4 text-sm text-text",
                      "placeholder:text-text-muted/50",
                      "transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    )}
                  />
                </div>
              </div>

              {/* Selected impact display */}
              {activeTier && (
                <div className="mt-5 rounded-2xl border border-brand-200/60 bg-brand-50/60 p-4 dark:border-brand-800/40 dark:bg-brand-900/20">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                    Your impact
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-text">
                    {activeTier.impact}
                  </p>
                </div>
              )}
            </div>

            {/* Right: Checkout form */}
            <div>
              <div className="rounded-3xl border border-border bg-bg-elevated p-6 shadow-lg sm:p-8">
                <h3 className="text-lg font-bold text-text">
                  Complete Your Donation
                </h3>
                <p className="mt-1 text-sm text-text-muted">
                  Secure, encrypted, and tax-receiptable.
                </p>

                <form
                  className="mt-6 flex flex-col gap-4"
                  aria-label="Donation form"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div className="grid grid-cols-2 gap-4">
                    {["First Name", "Last Name"].map((field) => (
                      <div key={field}>
                        <label
                          htmlFor={field.toLowerCase().replace(" ", "-")}
                          className="mb-1.5 block text-sm font-medium text-text"
                        >
                          {field}
                        </label>
                        <input
                          id={field.toLowerCase().replace(" ", "-")}
                          type="text"
                          required
                          className={cn(
                            "w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-text",
                            "placeholder:text-text-muted/50",
                            "transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                          )}
                          placeholder={field}
                        />
                      </div>
                    ))}
                  </div>

                  {[
                    { id: "email", label: "Email Address", type: "email", placeholder: "your@email.com" },
                    { id: "phone", label: "Phone (optional)", type: "tel", placeholder: "+251 9XX XXX XXX" },
                  ].map((field) => (
                    <div key={field.id}>
                      <label
                        htmlFor={field.id}
                        className="mb-1.5 block text-sm font-medium text-text"
                      >
                        {field.label}
                      </label>
                      <input
                        id={field.id}
                        type={field.type}
                        className={cn(
                          "w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-text",
                          "placeholder:text-text-muted/50",
                          "transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                        )}
                        placeholder={field.placeholder}
                      />
                    </div>
                  ))}

                  {/* Payment methods */}
                  <div>
                    <p className="mb-2 text-sm font-medium text-text">
                      Payment Method
                    </p>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {data.paymentMethods
                        .filter((pm) => pm.available)
                        .map((pm) => {
                          const Icon = ICON_MAP[pm.icon] ?? CreditCard;
                          return (
                            <button
                              key={pm.id}
                              type="button"
                              className={cn(
                                "flex flex-col items-center gap-1 rounded-xl border border-border",
                                "bg-bg p-3 text-center transition-all hover:border-brand-300 hover:shadow-sm"
                              )}
                            >
                              <Icon className="h-5 w-5 text-text-muted" aria-hidden />
                              <span className="text-[11px] font-medium text-text-muted">
                                {pm.name}
                              </span>
                            </button>
                          );
                        })}
                    </div>
                  </div>

                  {/* Dedication note */}
                                   {/* Dedication note */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-medium text-text"
                    >
                      Dedication (optional)
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="In honor or memory of someone..."
                      className={cn(
                        "w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-text",
                        "placeholder:text-text-muted/50",
                        "transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                      )}
                    />
                  </div>

                  {/* Summary */}
                  <div className="mt-2 rounded-xl border border-border bg-bg-subtle p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-muted">Donation</span>
                      <span className="font-semibold text-text">
                        $
                        {customAmount
                          ? customAmount
                          : activeTier?.amount ?? 0}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-sm">
                      <span className="text-text-muted">Frequency</span>
                      <span className="font-medium text-text capitalize">
                        {frequency.replace("-", " ")}
                      </span>
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
                  >
                    Donate Now
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <p className="text-xs text-text-muted text-center">
                    You’ll receive a receipt within 24 hours.
                  </p>
                </form>
              </div>

              {/* Bank transfer info */}
              <div className="mt-6 rounded-2xl border border-border bg-bg p-5">
                <h4 className="text-sm font-semibold text-text">
                  Prefer Bank Transfer?
                </h4>
                <div className="mt-3 space-y-1 text-sm text-text-muted">
                  <p><span className="font-medium text-text">Bank:</span> {data.bankDetails.bankName}</p>
                  <p><span className="font-medium text-text">Account Name:</span> {data.bankDetails.accountName}</p>
                  <p><span className="font-medium text-text">Account Number:</span> {data.bankDetails.accountNumber}</p>
                  <p><span className="font-medium text-text">Branch:</span> {data.bankDetails.branch}</p>
                  <p><span className="font-medium text-text">SWIFT:</span> {data.bankDetails.swiftCode}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section className="section bg-bg-subtle">
        <div className="container max-w-3xl">
          <SectionLabel>Frequently Asked Questions</SectionLabel>

          <div className="mt-6 divide-y divide-border rounded-2xl border border-border bg-bg">
            {data.faq.map((item) => {
              const isOpen = openFaq === item.id;

              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaq(isOpen ? null : item.id)
                    }
                    className="flex w-full items-center justify-between px-5 py-4 text-left"
                  >
                    <span className="text-sm font-medium text-text">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-text-muted transition-transform",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-text-muted">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Other ways to give ── */}
      <section className="section bg-bg">
        <div className="container">
          <SectionLabel>Other Ways to Give</SectionLabel>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.otherWaysToGive.map((item) => {
              const Icon = ICON_MAP[item.icon] ?? Heart;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group rounded-2xl border border-border bg-bg-elevated p-4 transition-all hover:border-brand-300 hover:shadow-sm"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                    <Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                  </div>

                  <h4 className="mt-3 text-sm font-semibold text-text group-hover:text-brand-600">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs text-text-muted">
                    {item.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
                      