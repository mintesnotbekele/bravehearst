import type { NavItem } from "@/types";

// ─── Site Config ─────────────────────────────────────────
export const SITE_CONFIG = {
  name: "Bravehearts of Ethiopia",
  fullName: "Bravehearts of Ethiopia Cancer Foundation",
  tagline: "Fighting Cancer. Restoring Hope. Saving Lives.",
  description:
    "A nonprofit foundation providing compassionate cancer care, awareness, early detection, and psychosocial support to patients and families across Ethiopia.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://braveheartsethiopia.org",
  email: "info@braveheartsethiopia.org",
  phone: "+251 11 550 4200",
  address: {
    street: "Bole Sub-City, Woreda 03",
    city: "Addis Ababa",
    country: "Ethiopia",
    postalCode: "1000",
  },
  social: {
    twitter: "https://twitter.com/braveheartseth",
    facebook: "https://facebook.com/braveheartsethiopia",
    instagram: "https://instagram.com/braveheartsethiopia",
    linkedin: "https://linkedin.com/company/bravehearts-ethiopia",
    youtube: "https://youtube.com/@braveheartsethiopia",
  },
  registration: "Registered NGO — Ministry of Justice Ethiopia No. 4521/2019",
} as const;

// ─── Navigation Structure ─────────────────────────────────
export const NAV_ITEMS: NavItem[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about#story" },
      { label: "Mission & Vision", href: "/about#mission" },
      { label: "Our Team", href: "/about#team" },
      { label: "Partners", href: "/about#partners" },
    ],
  },
  {
    label: "Programs",
    href: "/programs",
    children: [
      { label: "Early Detection", href: "/programs#early-detection" },
      { label: "Patient Support", href: "/programs#patient-support" },
      { label: "Awareness & Education", href: "/programs#awareness" },
      { label: "Caregiver Training", href: "/programs#caregiver" },
    ],
  },
  {
    label: "Impact",
    href: "/stories",
    children: [
      { label: "Survivor Stories", href: "/stories#survivors" },
      { label: "Our Impact", href: "/stories#impact" },
      { label: "Annual Reports", href: "/stories#reports" },
    ],
  },
  {
    label: "Get Help",
    href: "/get-help",
  },
  {
    label: "Get Involved",
    href: "/contact",
    children: [
      { label: "Volunteer", href: "/contact#volunteer" },
      { label: "Partner With Us", href: "/contact#partner" },
      { label: "Contact Us", href: "/contact#contact" },
    ],
  },
];

// ─── Footer Links ─────────────────────────────────────────
export const FOOTER_LINKS = {
  foundation: [
    { label: "Our Story", href: "/about" },
    { label: "Mission & Vision", href: "/about#mission" },
    { label: "Leadership Team", href: "/about#team" },
    { label: "Partners & Funders", href: "/about#partners" },
    { label: "Annual Reports", href: "/stories#reports" },
  ],
  programs: [
    { label: "Early Detection", href: "/programs#early-detection" },
    { label: "Patient Support", href: "/programs#patient-support" },
    { label: "Awareness & Education", href: "/programs#awareness" },
    { label: "Caregiver Training", href: "/programs#caregiver" },
    { label: "View All Programs", href: "/programs" },
  ],
  support: [
    { label: "Get Help Now", href: "/get-help" },
    { label: "Find a Clinic", href: "/get-help#clinics" },
    { label: "Financial Assistance", href: "/get-help#financial" },
    { label: "Counseling Services", href: "/get-help#counseling" },
    { label: "Resource Library", href: "/get-help#resources" },
  ],
  getInvolved: [
    { label: "Donate", href: "/donate" },
    { label: "Volunteer", href: "/contact#volunteer" },
    { label: "Fundraise", href: "/contact#fundraise" },
    { label: "Corporate Partnership", href: "/contact#partner" },
    { label: "Contact Us", href: "/contact" },
  ],
} as const;

// ─── Donation Quick Amounts ───────────────────────────────
export const DONATION_QUICK_AMOUNTS = [25, 50, 100, 250, 500, 1000] as const;