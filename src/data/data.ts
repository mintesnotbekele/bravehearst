// ─────────────────────────────────────────────────────────
// Centralized data access layer
// In production, replace these imports with API/CMS calls
// ─────────────────────────────────────────────────────────

import homepageData from "@/data/homepage.json";
import programsData from "@/data/programs.json";
import storiesData from "@/data/stories.json";
import teamData from "@/data/team.json";
import donationsData from "@/data/donations.json";
import contactData from "@/data/contact.json";
// ─── Homepage ─────────────────────────────────────────────
export function getHomepageData() {
  return homepageData;
}

export function getHeroData() {
  return homepageData.hero;
}

export function getImpactMetrics() {
  return homepageData.impactMetrics;
}

export function getTestimonials() {
  return homepageData.testimonials;
}

export function getPartners() {
  return homepageData.partners;
}

// ─── Programs ─────────────────────────────────────────────
export function getProgramsData() {
  return programsData;
}

export function getAllPrograms() {
  return programsData.programs;
}

export function getProgramById(id: string) {
  return programsData.programs.find((p) => p.id === id) ?? null;
}

export function getProgramBySlug(slug: string) {
  return programsData.programs.find((p) => p.slug === slug) ?? null;
}

export function getFeaturedPrograms() {
  const featuredPrograms = homepageData.programs.featured;
  return programsData.programs.filter((p) =>
    featuredPrograms.some((featured) => featured.id === p.id)
  );
}

// ─── Stories ──────────────────────────────────────────────
export function getStoriesData() {
  return storiesData;
}

export function getAllStories() {
  return storiesData.stories;
}

export function getStoryById(id: string) {
  return storiesData.stories.find((s) => s.id === id) ?? null;
}

export function getFeaturedStories() {
  const featuredIds = homepageData.featuredStories.featuredIds;
  return storiesData.stories.filter((s) => featuredIds.includes(s.id));
}

export function getStoriesByOutcome(outcome: string) {
  return storiesData.stories.filter((s) => s.outcome === outcome);
}

// ─── Team ─────────────────────────────────────────────────
export function getTeamData() {
  return teamData;
}

export function getLeadership() {
  return teamData.leadership;
}

export function getStaff() {
  return teamData.staff;
}

export function getBoard() {
  return teamData.boardOfDirectors;
}

// ─── Donations ────────────────────────────────────────────
export function getDonationsData() {
  return donationsData;
}

export function getDonationTiers() {
  return donationsData.tiers;
}

export function getFeaturedTier() {
  return donationsData.tiers.find((t) => t.featured) ?? donationsData.tiers[2];
}

export function getDonationFAQ() {
  return donationsData.faq;
}

export function getPaymentMethods() {
  return donationsData.paymentMethods;
}

// ─── Contacts ────────────────────────────────────────────
export function getContactsData() {
  return contactData;
}