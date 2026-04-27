import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone, Mail, MapPin, Clock, Heart,
  Stethoscope, HandHeart, BookOpen, Home,
  ArrowRight, CheckCircle, Shield, MessageCircle,
} from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Get Help",
  description:
    "Free cancer screening, patient support, and guidance for patients and families across Ethiopia. Call our helpline or apply online.",
};

const SERVICES = [
  {
    icon: Stethoscope,
    title: "Free Cancer Screening",
    description:
      "Clinical breast examination, cervical cancer screening, PSA testing, and colorectal screening — all at no cost.",
    action: "Find a Screening Camp",
    href: "#screening",
    color: "brand",
  },
  {
    icon: HandHeart,
    title: "Patient Navigation",
    description:
      "A dedicated navigator will help you understand your diagnosis, access treatment, and apply for financial assistance.",
    action: "Apply for Support",
    href: "#apply",
    color: "health",
  },
  {
    icon: Heart,
    title: "Financial Assistance",
    description:
      "Grants covering treatment costs, medication, transport to hospital, and nutritional support for qualifying patients.",
    action: "Check Eligibility",
    href: "#eligibility",
    color: "action",
  },
  {
    icon: MessageCircle,
    title: "Counseling & Psychosocial Support",
    description:
      "Individual and group counseling for patients and family members. Available in Amharic, Oromo, and English.",
    action: "Book a Session",
    href: "#counseling",
    color: "brand",
  },
  {
    icon: Home,
    title: "Home-Based Palliative Care",
    description:
      "For patients in advanced stages, we train and equip family caregivers to provide dignified home-based care.",
    action: "Learn More",
    href: "#palliative",
    color: "health",
  },
  {
    icon: BookOpen,
    title: "Patient Resource Library",
    description:
      "Plain-language guides on cancer types, treatment options, rights, and navigating Ethiopia's healthcare system.",
    action: "Browse Resources",
    href: "#resources",
    color: "neutral",
  },
];

const ELIGIBILITY = [
  "Any person living in Ethiopia who has been diagnosed with cancer",
  "Individuals with suspected cancer symptoms seeking diagnostic support",
  "Family members and primary caregivers of cancer patients",
  "There is no income test — services are free to all who need them",
  "Both new patients and those already in treatment are welcome",
];

const CLINICS = [
  {
    name: "Addis Ababa Main Office",
    address: "Bole Sub-City, Woreda 03, Addis Ababa",
    phone: "+251 11 550 4200",
    hours: "Mon–Fri: 8:00 AM – 5:30 PM",
    services: ["Patient Navigation", "Counseling", "Financial Aid"],
  },
  {
    name: "Dire Dawa Service Centre",
    address: "Sabian District, Dire Dawa",
    phone: "+251 25 111 3200",
    hours: "Mon–Fri: 8:00 AM – 5:00 PM",
    services: ["Patient Navigation", "Screening Referrals"],
  },
  {
    name: "Hawassa Regional Office",
    address: "Tabor Sub-City, Hawassa",
    phone: "+251 46 220 1800",
    hours: "Mon–Fri: 8:00 AM – 5:00 PM",
    services: ["Patient Navigation", "Counseling", "Caregiver Training"],
  },
  {
    name: "Adama Field Office",
    address: "Kebele 06, Adama (Nazret)",
    phone: "+251 22 111 4500",
    hours: "Mon–Thu: 8:30 AM – 4:30 PM",
    services: ["Screening Referrals", "Patient Support"],
  },
];

const COLOR_MAP: Record<string, { bg: string; icon: string }> = {
  brand: {
    bg: "bg-brand-50 dark:bg-brand-900/20 border-brand-200/60 dark:border-brand-800/40",
    icon: "bg-brand-600",
  },
  health: {
    bg: "bg-health-50 dark:bg-health-900/20 border-health-200/60 dark:border-health-800/40",
    icon: "bg-health-600",
  },
  action: {
    bg: "bg-action-50 dark:bg-action-900/20 border-action-200/60 dark:border-action-800/40",
    icon: "bg-action-500",
  },
  neutral: {
    bg: "bg-neutral-50 dark:bg-neutral-900/20 border-neutral-200/60 dark:border-neutral-700/40",
    icon: "bg-neutral-600",
  },
};

export default function GetHelpPage() {
  return (
    <PageWrapper>
      <PageHeader
        eyebrow="We Are Here for You"
        headline="Get Help — Free, Confidential, Compassionate"
        subheadline="Whether you have just received a diagnosis, are caring for a loved one, or simply need information — reach out. Our team responds within 24 hours."
        variant="brand"
      />

      {/* ── Emergency call strip ── */}
      <div className="border-b border-border bg-brand-600">
        <div className="container py-4">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-white" aria-hidden />
              <span className="text-sm font-medium text-white">
                24/7 Support Helpline
              </span>
            </div>
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
              className="text-xl font-bold text-white no-underline hover:text-brand-100 transition-colors"
              aria-label={`Call our helpline: ${SITE_CONFIG.phone}`}
            >
              {SITE_CONFIG.phone}
            </a>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-white/80" aria-hidden />
              <span className="text-sm text-white/80">Free & Confidential</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Services ── */}
      <section
        id="services"
        className="section bg-bg"
        aria-labelledby="services-heading"
      >
        <div className="container">
          <div className="mx-auto max-w-xl text-center">
            <SectionLabel>Our Services</SectionLabel>
            <h2
              id="services-heading"
              className="mt-4 text-3xl font-bold text-text sm:text-4xl"
            >
              Everything We Offer — At No Cost
            </h2>
            <p className="mt-3 text-text-muted">
              All Bravehearts services are completely free to patients and families.
              There is no means test and no referral required.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              const colors = COLOR_MAP[service.color] ?? COLOR_MAP.brand;

              return (
                <div
                  key={service.title}
                  className={cn(
                    "group flex flex-col rounded-2xl border p-6",
                    "transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
                    colors.bg
                  )}
                >
                  <div
                    className={cn(
                      "mb-4 flex h-11 w-11 items-center justify-center rounded-xl",
                      colors.icon
                    )}
                  >
                    <Icon className="h-5 w-5 text-white" aria-hidden />
                  </div>
                  <h3 className="text-base font-bold text-text">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className={cn(
                      "mt-4 inline-flex items-center gap-1.5 text-sm font-semibold",
                      "text-brand-600 hover:text-brand-700 no-underline",
                      "group-hover:gap-2 transition-all"
                    )}
                  >
                    {service.action}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Eligibility ── */}
      <section
        id="eligibility"
        className="section bg-bg-subtle"
        aria-labelledby="eligibility-heading"
      >
        <div className="container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionLabel variant="health">Who Can Apply</SectionLabel>
              <h2
                id="eligibility-heading"
                className="mt-4 text-3xl font-bold text-text sm:text-4xl"
              >
                Our Help Is For Everyone
              </h2>
              <p className="mt-4 text-text-muted">
                We do not turn anyone away. If you or someone you love is affected
                by cancer in Ethiopia, you qualify for our services.
              </p>
              <ul className="mt-6 flex flex-col gap-3" role="list">
                {ELIGIBILITY.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-500"
                      aria-hidden
                    />
                    <span className="text-text-muted">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="#apply"
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full",
                    "bg-gradient-brand px-7 py-3.5 text-sm font-semibold text-white",
                    "shadow-md transition-all hover:shadow-lg hover:scale-105 no-underline"
                  )}
                >
                  Apply for Support
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full",
                    "border border-border bg-bg-elevated px-7 py-3.5 text-sm font-semibold text-text",
                    "transition-all hover:shadow-md hover:border-brand-300 no-underline"
                  )}
                >
                  <Phone className="h-4 w-4 text-brand-500" aria-hidden />
                  Call Us Now
                </a>
              </div>
            </div>

            {/* Apply card */}
            <div
              id="apply"
              className="rounded-3xl border border-border bg-bg-elevated p-8 shadow-lg"
            >
              <h3 className="text-xl font-bold text-text">
                Apply for Patient Support
              </h3>
              <p className="mt-2 text-sm text-text-muted">
                Fill out this quick form and our team will contact you within 24
                hours. All information is kept strictly confidential.
              </p>

              <form
                className="mt-6 flex flex-col gap-4"
                aria-label="Patient support application"
                // onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    { id: "first-name", label: "First Name", type: "text" },
                    { id: "last-name", label: "Last Name", type: "text" },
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
                        required
                        className={cn(
                          "w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-text",
                          "placeholder:text-text-muted/50",
                          "transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                        )}
                        placeholder={field.label}
                      />
                    </div>
                  ))}
                </div>

                {[
                  { id: "phone", label: "Phone Number", type: "tel", placeholder: "+251 9XX XXX XXX" },
                  { id: "email", label: "Email (optional)", type: "email", placeholder: "your@email.com" },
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

                <div>
                  <label
                    htmlFor="situation"
                    className="mb-1.5 block text-sm font-medium text-text"
                  >
                    Briefly describe your situation
                  </label>
                  <textarea
                    id="situation"
                    rows={4}
                    required
                    className={cn(
                      "w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-text",
                      "placeholder:text-text-muted/50 resize-none",
                      "transition-all focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    )}
                    placeholder="e.g. I was recently diagnosed with breast cancer and need help accessing treatment..."
                  />
                </div>

                <button
                  type="submit"
                  className={cn(
                    "w-full rounded-full bg-gradient-brand py-3.5 text-sm font-semibold text-white",
                    "shadow-md transition-all hover:shadow-lg hover:scale-[1.02]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                  )}
                >
                  Submit Application
                </button>

                <p className="text-center text-xs text-text-muted">
                  <Shield className="inline h-3 w-3 mr-1 text-brand-500" aria-hidden />
                  Your information is kept strictly confidential and never shared.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── Find a Clinic ── */}
      <section
        id="clinics"
        className="section bg-bg"
        aria-labelledby="clinics-heading"
      >
        <div className="container">
          <div className="mb-10">
            <SectionLabel variant="action">Find Us</SectionLabel>
            <h2
              id="clinics-heading"
              className="mt-4 text-3xl font-bold text-text sm:text-4xl"
            >
              Our Offices & Service Centres
            </h2>
            <p className="mt-3 text-text-muted">
              Visit any of our offices for in-person support. No appointment
              needed — walk-ins always welcome.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {CLINICS.map((clinic, idx) => (
              <div
                key={clinic.name}
                className={cn(
                  "rounded-2xl border border-border bg-bg-elevated p-6 shadow-sm",
                  "transition-shadow hover:shadow-md",
                  idx === 0 &&
                    "border-brand-200/60 bg-brand-50/30 dark:border-brand-800/40 dark:bg-brand-900/10"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-text">{clinic.name}</h3>
                  {idx === 0 && (
                    <span className="shrink-0 rounded-full bg-brand-100 px-2.5 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                      Main Office
                    </span>
                  )}
                </div>

                <ul className="mt-4 flex flex-col gap-2.5" role="list">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                    <span className="text-sm text-text-muted">{clinic.address}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                    <a
                      href={`tel:${clinic.phone.replace(/\s+/g, "")}`}
                      className="text-sm text-text-muted hover:text-brand-500 no-underline"
                    >
                      {clinic.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                    <span className="text-sm text-text-muted">{clinic.hours}</span>
                  </li>
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {clinic.services.map((service) => (
                    <span
                      key={service}
                      className="rounded-full border border-border bg-bg px-2.5 py-1 text-xs text-text-muted"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-border bg-bg-elevated p-6 text-center">
            <p className="font-semibold text-text">
              Not near one of our offices?
            </p>
            <p className="mt-1 text-sm text-text-muted">
              Call our national helpline — we can connect you with a community
              health advocate in your region and arrange remote support.
            </p>
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
              className={cn(
                "mt-4 inline-flex items-center gap-2 rounded-full",
                "bg-gradient-brand px-7 py-3 text-sm font-semibold text-white",
                "shadow-md transition-all hover:shadow-lg hover:scale-105 no-underline"
              )}
            >
              <Phone className="h-4 w-4" aria-hidden />
              {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}