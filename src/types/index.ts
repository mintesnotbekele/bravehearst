// ─── Navigation ─────────────────────────────────────────
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

// ─── Team ───────────────────────────────────────────────
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  social?: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

// ─── Programs ───────────────────────────────────────────
export interface Program {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  longDescription: string;
  icon: string;
  image: string;
  stats: ProgramStat[];
  beneficiaries: string;
  status: "active" | "expanding" | "planned";
}

export interface ProgramStat {
  label: string;
  value: string;
}

// ─── Stories ────────────────────────────────────────────
export interface Story {
  id: string;
  name: string;
  age: number;
  location: string;
  diagnosis: string;
  headline: string;
  excerpt: string;
  fullStory: string;
  image: string;
  year: number;
  outcome: "survivor" | "ongoing" | "in-memory";
  featured: boolean;
}

// ─── Impact Metrics ─────────────────────────────────────
export interface ImpactMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
  icon: string;
}

// ─── Partners ───────────────────────────────────────────
export interface Partner {
  id: string;
  name: string;
  logo: string;
  website: string;
  type: "healthcare" | "government" | "ngo" | "corporate" | "academic";
}

// ─── Donation Tiers ─────────────────────────────────────
export interface DonationTier {
  id: string;
  amount: number;
  currency: string;
  label: string;
  description: string;
  impact: string;
  featured: boolean;
}

// ─── Forms ──────────────────────────────────────────────
export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface VolunteerFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  skills: string[];
  availability: string;
  motivation: string;
}

export interface DonationFormData {
  amount: number | string;
  customAmount?: number;
  frequency: "one-time" | "monthly" | "annually";
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  message?: string;
  anonymous: boolean;
}