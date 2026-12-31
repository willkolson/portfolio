import { sanityClient } from 'sanity:client';
import type { PortableTextBlock } from '@portabletext/types';

// ---------- Types ----------
export interface SeoFields {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: string;
  noIndex?: boolean;
}

export interface SiteSettings {
  name?: string;
  headline?: string;
  bio?: string;
  location?: string;
  email?: string;
  linkedin?: string;
  github?: string;
  headshot?: { url?: string; alt?: string };
  resumeUrl?: string;
  seo?: SeoFields;
}

export interface SanityImage {
  url: string;
  width: number;
  height: number;
  alt?: string;
}

export interface Metric {
  value: string;
  label: string;
  context?: string;
}

export interface CaseStudyCard {
  title: string;
  slug: string;
  summary?: string;
  company?: string;
  date?: string;
  featured?: boolean;
  coverImage?: SanityImage | null;
  topResult?: Metric | null;
}

export interface CaseStudy extends CaseStudyCard {
  updatedAt?: string;
  role?: string;
  problem?: string;
  hypothesis?: string;
  results?: Metric[] | null;
  skills?: string[] | null;
  body?: PortableTextBlock[] | null;
  seo?: SeoFields | null;
}

// ---------- Shared projections ----------
const seoProjection = `seo{ metaTitle, metaDescription, noIndex, "ogImage": ogImage.asset->url }`;

// ---------- Queries ----------
export const siteSettingsQuery = `*[_id == "siteSettings"][0]{
  name, headline, bio, location, email, linkedin, github,
  "headshot": { "url": headshot.asset->url, "alt": headshot.alt },
  "resumeUrl": resume.asset->url,
  ${seoProjection}
}`;

export async function getSiteSettings(): Promise<SiteSettings> {
  const data = await sanityClient.fetch<SiteSettings | null>(siteSettingsQuery);
  return data ?? {};
}

const imageProjection = `"url": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height, alt`;

const cardProjection = `
  title, "slug": slug.current, summary, company, date, featured,
  "coverImage": select(defined(coverImage.asset) => coverImage{ ${imageProjection} }),
  "topResult": results[0]{ value, label, context }`;

// Newest first; undated studies go last
const caseStudyFilter = `*[_type == "caseStudy" && defined(slug.current)] | order(coalesce(date, "0000") desc, title asc)`;

export const caseStudyCardsQuery = `${caseStudyFilter}{ ${cardProjection} }`;

export const caseStudiesQuery = `${caseStudyFilter}{
  ${cardProjection},
  "updatedAt": _updatedAt, role, problem, hypothesis,
  results[]{ value, label, context },
  "skills": skills[]->name,
  body[]{ ..., _type == "image" => { ${imageProjection}, caption } },
  ${seoProjection}
}`;

export async function getCaseStudyCards(): Promise<CaseStudyCard[]> {
  return sanityClient.fetch<CaseStudyCard[]>(caseStudyCardsQuery);
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  return sanityClient.fetch<CaseStudy[]>(caseStudiesQuery);
}
