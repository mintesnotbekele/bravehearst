import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart, Target, Eye, Award, Mail,
   ArrowRight, CheckCircle, Users,
} from "lucide-react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getTeamData } from "@/data/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about the Bravehearts of Ethiopia Cancer Foundation — our story, mission, leadership team, and the partners who make our work possible.",
};

// ─── Animated section wrapper ─────────────────────────────
function FadeSection({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}

// ─── Team card ────────────────────────────────────────────
function TeamCard({
  member,
  variant = "default",
}: {
  member: {
    id: string;
    name: string;
    role: string;
    bio?: string;
    shortBio: string;
    image: string;
    imageAlt: string;
    credentials?: string[];
    social?: { linkedin?: string; email?: string; twitter?: string };
  };
  variant?: "default" | "compact";
}) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-bg-elevated shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-56 overflow-hidden sm:h-64">
        <Image
          src={member.image}
          alt={member.imageAlt}
          fill
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-neutral-900/20 to-transparent" />

        {/* Social links */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          {member.social?.linkedin && (
            <a
              href={member.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on LinkedIn`}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-white transition-all hover:bg-white/40 no-underline"
            >
              {/* <Linkedin className="h-3.5 w-3.5" /> */}
            </a>
          )}
          {member.social?.email && (
            <a
              href={`mailto:${member.social.email}`}
              aria-label={`Email ${member.name}`}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-white transition-all hover:bg-white/40 no-underline"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-bold text-text">{member.name}</h3>
        <p className="mt-0.5 text-sm font-semibold text-brand-600 dark:text-brand-400">
          {member.role}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-text-muted line-clamp-3">
          {member.shortBio}
        </p>

        {member.credentials && member.credentials.length > 0 && (
          <ul className="mt-4 flex flex-col gap-1.5" role="list">
            {member.credentials.slice(0, 2).map((cred) => (
              <li key={cred} className="flex items-start gap-2">
                <CheckCircle
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500"
                  aria-hidden
                />
                <span className="text-xs text-text-muted">{cred}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function AboutPage() {
  const teamData = getTeamData();

  const VALUES = [
    {
      icon: Heart,
      title: "Compassion",
      description:
        "We see every patient as a whole person — not a diagnosis. Dignity and empathy guide every interaction.",
    },
    {
      icon: CheckCircle,
      title: "Integrity",
      description:
        "We are transparent with our finances, honest about our limitations, and accountable to the communities we serve.",
    },
    {
      icon: Users,
      title: "Community",
      description:
        "We work alongside communities, not above them. Local voices and lived experience shape everything we do.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "We hold ourselves to the highest clinical and operational standards — because our patients deserve nothing less.",
    },
  ];

  return (
    <PageWrapper>
      {/* ── Page header ── */}
      <PageHeader
        eyebrow={teamData.pageHeader.eyebrow}
        headline={teamData.pageHeader.headline}
        subheadline={teamData.pageHeader.subheadline}
        variant="brand"
      />

      {/* ── Our Story ── */}
      <section id="story" className="section bg-bg" aria-labelledby="story-heading">
        <div className="container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* Image */}
            <div className="relative order-2 lg:order-1">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=85"
                  alt="Dr. Yonas Tesfaye and Dr. Hirut Bekele at the founding of Bravehearts in 2019"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-900/40 to-transparent" />
              </div>

              {/* Founding year badge */}
              <div className="absolute -right-4 -top-4 flex flex-col items-center justify-center rounded-2xl border border-border bg-bg-elevated p-4 shadow-xl sm:-right-6 sm:-top-6">
                <span className="text-3xl font-bold text-brand-600">2019</span>
                <span className="text-xs text-text-muted">Founded</span>
              </div>

              {/* Stat badge */}
              <div className="absolute -bottom-4 -left-4 rounded-2xl border border-border bg-bg-elevated p-4 shadow-xl sm:-bottom-6 sm:-left-6">
                <span className="text-2xl font-bold text-text">85+</span>
                <p className="text-xs text-text-muted">Staff & volunteers</p>
              </div>
            </div>

            {/* Text */}
            <div className="order-1 lg:order-2">
              <SectionLabel>Our Story</SectionLabel>
              <h2
                id="story-heading"
                className="mt-4 text-balance text-3xl font-bold text-text sm:text-4xl"
              >
                Born from a Clinic. Built for a Nation.
              </h2>
              <div className="mt-6 space-y-4 text-text-muted">
                <p>
                  Bravehearts of Ethiopia Cancer Foundation was born in 2019 from a
                  single, painful observation made by Dr. Yonas Tesfaye, a practicing
                  oncologist at Tikur Anbessa Specialized Hospital in Addis Ababa:
                  patient after patient was arriving at his clinic with late-stage
                  cancer that could have been caught — and cured — months or years
                  earlier.
                </p>
                <p>
                  Together with Dr. Hirut Bekele, a gynecologic oncologist who had
                  witnessed the same tragedy in women's health wards, Dr. Tesfaye
                  established Bravehearts with a simple mandate: bring cancer
                  awareness, early detection, and dignified care to every Ethiopian
                  who needs it — regardless of income, location, or circumstance.
                </p>
                <p>
                  What began as a two-person operation running weekend screening
                  camps has grown into a nationwide organization with 85 staff and
                  volunteers, four core programs, and partnerships with Ethiopia's
                  leading healthcare institutions and international NGOs. Since 2019,
                  we have screened over 12,400 people, supported more than 4,800
                  patients, and educated over 2 million community members.
                </p>
                <p>
                  We are not done. Not even close.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section
        id="mission"
        className="section bg-bg-subtle"
        aria-labelledby="mission-heading"
      >
        <div className="container">
          <div className="mx-auto max-w-xl text-center">
            <SectionLabel variant="health">Mission & Vision</SectionLabel>
            <h2
              id="mission-heading"
              className="mt-4 text-3xl font-bold text-text sm:text-4xl"
            >
              What We Stand For
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Mission */}
            <div className="group relative overflow-hidden rounded-3xl border border-brand-200/60 bg-gradient-to-br from-brand-50 to-brand-100/30 p-8 dark:border-brand-800/40 dark:from-brand-900/30 dark:to-brand-900/10">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand-200/40 dark:bg-brand-800/20" aria-hidden />
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600">
                  <Target className="h-6 w-6 text-white" aria-hidden />
                </div>
                <h3 className="text-xl font-bold text-text">Our Mission</h3>
                <p className="mt-3 leading-relaxed text-text-muted">
                  To reduce cancer-related suffering and death in Ethiopia by
                  delivering free, high-quality screening, patient support,
                  community education, and palliative care to those who need it
                  most — with compassion, dignity, and respect.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="group relative overflow-hidden rounded-3xl border border-health-200/60 bg-gradient-to-br from-health-50 to-health-100/30 p-8 dark:border-health-800/40 dark:from-health-900/30 dark:to-health-900/10">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-health-200/40 dark:bg-health-800/20" aria-hidden />
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-health-600">
                  <Eye className="h-6 w-6 text-white" aria-hidden />
                </div>
                <h3 className="text-xl font-bold text-text">Our Vision</h3>
                <p className="mt-3 leading-relaxed text-text-muted">
                  An Ethiopia where every person — regardless of income, geography,
                  or background — has access to early cancer detection and
                  compassionate care; where cancer is no longer a death sentence,
                  but a survivable diagnosis.
                </p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-border bg-bg-elevated p-6 transition-shadow hover:shadow-md"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                    <Icon className="h-5 w-5 text-brand-600 dark:text-brand-400" aria-hidden />
                  </div>
                  <h4 className="font-bold text-text">{value.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Leadership Team ── */}
      <section id="team" className="section bg-bg" aria-labelledby="team-heading">
        <div className="container">
          <div className="mx-auto max-w-xl text-center">
            <SectionLabel variant="action">Leadership</SectionLabel>
            <h2
              id="team-heading"
              className="mt-4 text-3xl font-bold text-text sm:text-4xl"
            >
              The People Behind the Mission
            </h2>
            <p className="mt-3 text-text-muted">
              Our leadership team brings together clinical expertise, public health
              experience, and deep commitment to Ethiopia's communities.
            </p>
          </div>

          {/* Leadership grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamData.leadership.slice(0, 3).map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {teamData.leadership.slice(3).map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>

          {/* Staff */}
          <div className="mt-16">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <SectionLabel variant="neutral">Our Team</SectionLabel>
                <h3 className="mt-3 text-2xl font-bold text-text sm:text-3xl">
                  Program & Operations Staff
                </h3>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {teamData.staff.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          </div>

          {/* Board */}
          <div className="mt-16">
            <div className="mb-8">
              <SectionLabel variant="neutral">Governance</SectionLabel>
              <h3 className="mt-3 text-2xl font-bold text-text sm:text-3xl">
                {teamData.boardOfDirectors.headline}
              </h3>
              <p className="mt-2 text-text-muted">
                {teamData.boardOfDirectors.subheadline}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {teamData.boardOfDirectors.members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-bg-elevated p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-800">
                    <Users className="h-5 w-5 text-text-muted" aria-hidden />
                  </div>
                  <div>
                    <p className="font-semibold text-text">{member.name}</p>
                    <p className="text-xs font-medium text-brand-600 dark:text-brand-400">
                      {member.role}
                    </p>
                    <p className="mt-0.5 text-xs text-text-muted">
                      {member.affiliation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Join the Team CTA ── */}
      <section className="section bg-bg-subtle" aria-label="Join our team">
        <div className="container">
          <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-bg-elevated p-8 text-center shadow-sm sm:p-12">
            <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 dark:bg-brand-900/30">
              <Heart className="h-7 w-7 text-brand-600 dark:text-brand-400" aria-hidden />
            </div>
            <h2 className="text-2xl font-bold text-text sm:text-3xl">
              {teamData.joinTeam.headline}
            </h2>
            <p className="mt-3 text-text-muted">{teamData.joinTeam.body}</p>

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {teamData.joinTeam.openRoles.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-300"
                >
                  {role}
                </span>
              ))}
            </div>

            <Link
              href={teamData.joinTeam.ctaHref}
              className={cn(
                "mt-8 inline-flex items-center gap-2 rounded-full",
                "bg-gradient-brand px-7 py-3.5 text-sm font-semibold text-white",
                "shadow-md transition-all hover:shadow-lg hover:scale-105 no-underline"
              )}
            >
              {teamData.joinTeam.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}